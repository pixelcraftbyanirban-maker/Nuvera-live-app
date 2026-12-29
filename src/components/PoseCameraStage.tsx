"use client";

import React, { useEffect, useRef, useState } from "react";
import { ASSETS } from "@/lib/assets";

interface PoseCameraStageProps {
  category: string;
  stepIndex: number;
  stepTitle: string;
  stepInstruction: string;
  timerText: string;
  voiceActive?: boolean;
  defaultCameraOn?: boolean;
  onCameraToggle?: (enabled: boolean) => void;
}

type Landmark = { x: number; y: number; z?: number; visibility?: number };

const UPPER_BODY_CONNECTIONS: [number, number][] = [
  [11, 12], // shoulders
  [11, 13], // left upper arm
  [13, 15], // left forearm
  [12, 14], // right upper arm
  [14, 16], // right forearm
  [11, 23], // left torso
  [12, 24], // right torso
  [23, 24], // hips
];

const KEY_JOINTS = [11, 12, 13, 14, 15, 16, 23, 24];

export function PoseCameraStage({
  category,
  stepIndex,
  stepTitle,
  stepInstruction,
  timerText,
  voiceActive = true,
  defaultCameraOn = true,
  onCameraToggle,
}: PoseCameraStageProps) {
  const [liveCamera, setLiveCamera] = useState(defaultCameraOn);
  const [statusText, setStatusText] = useState<string>(
    defaultCameraOn ? "Starting AI Camera…" : "Demonstration"
  );
  const [postureTip, setPostureTip] = useState<string>("");
  const [isAligned, setIsAligned] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string>("");

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const baselineShoulderY = useRef<number | null>(null);
  const lastSpokenRef = useRef<string>("");

  // Optional gentle voice guidance when step changes
  useEffect(() => {
    if (!voiceActive || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    const cue = `${stepTitle}. ${stepInstruction}`;
    if (lastSpokenRef.current === cue) return;
    lastSpokenRef.current = cue;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(cue);
      utter.rate = 0.92;
      utter.pitch = 1.0;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech synthesis errors on restricted browsers
    }
  }, [stepTitle, stepInstruction, voiceActive]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  useEffect(() => {
    if (!liveCamera) return;

    let cancelled = false;
    let stream: MediaStream | null = null;
    let rafId = 0;
    let poseLandmarker: {
      detectForVideo: (
        video: HTMLVideoElement,
        timestampMs: number
      ) => { landmarks?: Landmark[][] };
      close: () => void;
    } | null = null;

    async function startLivePose() {
      try {
        if (cancelled) return;
        setCameraError("");
        setStatusText("Starting AI Camera…");

        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Camera API is not available on this browser.");
        }

        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
            width: { ideal: 640 },
            height: { ideal: 960 },
          },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        const video = videoRef.current;
        if (!video) return;
        video.srcObject = stream;
        await video.play();

        setStatusText("Loading AI Pose Model…");

        const vision = await import("@mediapipe/tasks-vision");
        const fileset = await vision.FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/wasm"
        );
        if (cancelled) return;

        poseLandmarker = await vision.PoseLandmarker.createFromOptions(fileset, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numPoses: 1,
        });

        if (cancelled) {
          poseLandmarker.close();
          return;
        }

        setStatusText("Live AI Tracking");
        let lastTime = -1;

        const renderFrame = () => {
          if (cancelled) return;
          const v = videoRef.current;
          const c = canvasRef.current;
          if (v && c && v.readyState >= 2) {
            if (c.width !== v.videoWidth || c.height !== v.videoHeight) {
              c.width = v.videoWidth || 480;
              c.height = v.videoHeight || 640;
            }
            const ctx = c.getContext("2d");
            if (ctx) {
              ctx.clearRect(0, 0, c.width, c.height);
              const now = performance.now();
              if (now !== lastTime && poseLandmarker) {
                lastTime = now;
                const result = poseLandmarker.detectForVideo(v, now);
                const lm = result.landmarks?.[0];
                if (lm && lm.length > 24) {
                  const guidance = evaluateMovement(
                    category,
                    stepIndex,
                    lm,
                    baselineShoulderY
                  );
                  setPostureTip(guidance.message);
                  setIsAligned(guidance.aligned);
                  drawCyanPose(ctx, lm, c.width, c.height, guidance.aligned);
                } else {
                  setIsAligned(false);
                  setPostureTip("Step slightly back so your shoulders fit in frame");
                }
              }
            }
          }
          rafId = requestAnimationFrame(renderFrame);
        };

        rafId = requestAnimationFrame(renderFrame);
      } catch (err) {
        if (cancelled) return;
        const msg =
          err instanceof Error ? err.message : "Camera permission was denied.";
        setCameraError(msg);
        setStatusText("Demonstration");
        setPostureTip("");
        setIsAligned(false);
        setLiveCamera(false);
        onCameraToggle?.(false);
      }
    }

    startLivePose();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (stream) stream.getTracks().forEach((t) => t.stop());
      if (poseLandmarker) {
        try {
          poseLandmarker.close();
        } catch {
          // ignore
        }
      }
    };
  }, [liveCamera, category, stepIndex, onCameraToggle]);

  const toggleMode = () => {
    const next = !liveCamera;
    setLiveCamera(next);
    if (!next) {
      setStatusText("Demonstration");
      setPostureTip("");
      setIsAligned(false);
      setCameraError("");
    }
    onCameraToggle?.(next);
  };

  const fallbackImg =
    category === "Mind"
      ? ASSETS.breathingScene
      : category === "Eyes"
      ? ASSETS.pillarEyesImg
      : ASSETS.deskStretchScene;

  return (
    <div className="space-y-2">
      <div className="relative w-full h-[460px] rounded-[24px] overflow-hidden bg-[#242824] border border-[#E5E4DE] shadow-md">
        {liveCamera ? (
          <>
            <video
              ref={videoRef}
              playsInline
              muted
              className="absolute inset-0 w-full h-full object-cover -scale-x-100"
            />
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full object-cover -scale-x-100 pointer-events-none"
            />
          </>
        ) : (
          <>
            <img
              src={fallbackImg}
              alt="Guided posture demonstration with AI skeleton overlay"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <svg
              viewBox="0 0 360 460"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <filter id="cyanGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <g
                filter="url(#cyanGlow)"
                stroke="#5CF2DB"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity={stepIndex === 1 ? "0.9" : "0.95"}
              >
                <line x1="180" y1="158" x2="106" y2="195" />
                <line x1="180" y1="158" x2="254" y2="195" />
                <line x1="106" y1="195" x2="254" y2="195" />
                <line x1="180" y1="195" x2="180" y2="352" />
                <line x1="106" y1="195" x2="74" y2="296" />
                <line x1="74" y1="296" x2="108" y2="365" />
                <line x1="254" y1="195" x2="286" y2="296" />
                <line x1="286" y1="296" x2="252" y2="365" />
                <line x1="125" y1="352" x2="235" y2="352" />
                <line x1="108" y1="365" x2="180" y2="352" />
                <line x1="252" y1="365" x2="180" y2="352" />
              </g>
              <g filter="url(#cyanGlow)" fill="#9BFDF0">
                {[
                  [180, 158],
                  [106, 195],
                  [180, 195],
                  [254, 195],
                  [180, 272],
                  [74, 296],
                  [286, 296],
                  [108, 365],
                  [125, 352],
                  [180, 352],
                  [235, 352],
                  [252, 365],
                ].map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="6.5"
                    className="animate-pulse"
                  />
                ))}
              </g>
            </svg>
          </>
        )}

        {/* Top-left AI Camera Toggle */}
        <button
          type="button"
          onClick={toggleMode}
          className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md text-white text-[12px] font-semibold border border-white/25 cursor-pointer transition"
        >
          <span>{liveCamera ? "Switch to Demo" : "Enable AI Camera"}</span>
        </button>

        {/* Top-right Frosted Timer Pill */}
        <div
          aria-live="polite"
          className="absolute top-4 right-4 z-10 px-4 py-1.5 rounded-full bg-[#F6ECE3]/45 backdrop-blur-md border border-white/30 font-display text-[18px] font-semibold text-[#1F1B16]"
        >
          {timerText}
        </div>

        {/* Live AI Movement Guidance Coach Pill */}
        {liveCamera && postureTip && (
          <div
            aria-live="polite"
            className={`absolute bottom-16 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap shadow-lg border transition ${
              isAligned
                ? "bg-[#15422E]/92 text-[#D0E9D5] border-[#34D399]/50"
                : "bg-[#242824]/90 text-[#F7F5F0] border-white/20"
            }`}
          >
            {postureTip}
          </div>
        )}

        {/* Bottom-center Status Pill */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-md">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              liveCamera ? "bg-[#10B981] animate-pulse" : "bg-[#34D399]"
            }`}
          />
          <span className="text-[13.5px] font-semibold text-[#1F4E46] whitespace-nowrap">
            {statusText}
          </span>
        </div>
      </div>

      {cameraError && (
        <div className="rounded-xl bg-[#EFEEEB] border border-[#E5E4DE] px-3.5 py-2.5 flex items-center justify-between gap-2 text-[12px] text-[#414943]">
          <span>Camera unavailable ({cameraError}). Using guided demo.</span>
          <button
            type="button"
            onClick={() => setLiveCamera(true)}
            className="font-semibold text-[#1F4E46] underline shrink-0 cursor-pointer"
          >
            Retry Camera
          </button>
        </div>
      )}
    </div>
  );
}

function evaluateMovement(
  category: string,
  stepIndex: number,
  lm: Landmark[],
  baselineRef: React.MutableRefObject<number | null>
): { aligned: boolean; message: string } {
  const nose = lm[0];
  const lEar = lm[7];
  const rEar = lm[8];
  const lSh = lm[11];
  const rSh = lm[12];

  const shoulderMidX = (lSh.x + rSh.x) / 2;
  const shoulderMidY = (lSh.y + rSh.y) / 2;
  const shoulderTilt = lSh.y - rSh.y;
  const headOffset = nose.x - shoulderMidX;

  if (baselineRef.current === null) {
    baselineRef.current = shoulderMidY;
  }

  if (category === "Eyes") {
    const earMidX = (lEar.x + rEar.x) / 2;
    const earSpan = Math.max(0.05, Math.abs(lEar.x - rEar.x));
    const headTurnRatio = Math.abs(nose.x - earMidX) / earSpan;
    if (headTurnRatio > 0.28) {
      return {
        aligned: true,
        message: "Great — eyes resting away from screen ✓",
      };
    }
    return {
      aligned: false,
      message: "Gently look away from your screen toward a distant point",
    };
  }

  if (category === "Mind") {
    const breathDelta = shoulderMidY - baselineRef.current;
    if (Math.abs(shoulderTilt) > 0.04) {
      return {
        aligned: false,
        message: "Level your shoulders and settle comfortably",
      };
    }
    if (breathDelta > 0.012) {
      return {
        aligned: true,
        message: "Slow exhale — shoulders softening nicely ✓",
      };
    }
    return {
      aligned: true,
      message: "Steady posture — breathe slowly in & out ✓",
    };
  }

  // Body practices (step-aware coaching)
  if (Math.abs(shoulderTilt) > 0.032) {
    return {
      aligned: false,
      message:
        shoulderTilt > 0
          ? "Gently lower your right shoulder to level up"
          : "Gently lower your left shoulder to level up",
    };
  }

  if (stepIndex === 0) {
    if (Math.abs(headOffset) > 0.06) {
      return {
        aligned: false,
        message: "Center your head calmly above your shoulders",
      };
    }
    return {
      aligned: true,
      message: "Great seated posture — shoulders balanced ✓",
    };
  }

  if (stepIndex === 1) {
    const drop = shoulderMidY - baselineRef.current;
    if (drop > 0.008) {
      return {
        aligned: true,
        message: "Nice shoulder drop — hold and breathe slowly ✓",
      };
    }
    return {
      aligned: true,
      message: "Soften your shoulders downward as you exhale",
    };
  }

  if (Math.abs(headOffset) <= 0.05) {
    return {
      aligned: true,
      message: "Returned to neutral alignment ✓",
    };
  }
  return {
    aligned: false,
    message: "Bring your head gently back to center",
  };
}

function drawCyanPose(
  ctx: CanvasRenderingContext2D,
  lm: Landmark[],
  w: number,
  h: number,
  aligned: boolean
) {
  ctx.save();
  ctx.shadowColor = aligned ? "#34D399" : "#F59E0B";
  ctx.shadowBlur = 12;
  ctx.strokeStyle = aligned ? "#5CF2DB" : "#FCD34D";
  ctx.lineWidth = 3;

  const lSh = lm[11];
  const rSh = lm[12];
  const neckX = ((lSh.x + rSh.x) / 2) * w;
  const neckY = ((lSh.y + rSh.y) / 2 - 0.06) * h;

  ctx.beginPath();
  ctx.moveTo(neckX, neckY);
  ctx.lineTo(lSh.x * w, lSh.y * h);
  ctx.moveTo(neckX, neckY);
  ctx.lineTo(rSh.x * w, rSh.y * h);
  ctx.stroke();

  const lHip = lm[23];
  const rHip = lm[24];
  const hipMidX = ((lHip.x + rHip.x) / 2) * w;
  const hipMidY = ((lHip.y + rHip.y) / 2) * h;
  const shMidX = ((lSh.x + rSh.x) / 2) * w;
  const shMidY = ((lSh.y + rSh.y) / 2) * h;

  ctx.beginPath();
  ctx.moveTo(shMidX, shMidY);
  ctx.lineTo(hipMidX, hipMidY);
  ctx.stroke();

  for (const [a, b] of UPPER_BODY_CONNECTIONS) {
    const p1 = lm[a];
    const p2 = lm[b];
    if (!p1 || !p2) continue;
    ctx.beginPath();
    ctx.moveTo(p1.x * w, p1.y * h);
    ctx.lineTo(p2.x * w, p2.y * h);
    ctx.stroke();
  }

  // Draw head/eye tracking dot too
  const nose = lm[0];
  ctx.fillStyle = aligned ? "#A7FBF0" : "#FDE68A";
  const points = [
    [nose.x * w, nose.y * h],
    [neckX, neckY],
    [shMidX, shMidY],
    [hipMidX, hipMidY],
    ...KEY_JOINTS.map((i) => [lm[i].x * w, lm[i].y * h]),
  ];

  for (const [px, py] of points) {
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
