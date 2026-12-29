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

type PoseLandmarkerInstance = {
  detectForVideo: (
    video: HTMLVideoElement,
    timestampMs: number
  ) => { landmarks?: Landmark[][] };
  close: () => void;
};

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

const WASM_BASE_URL =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/wasm";
const MODEL_ASSET_URL =
  "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task";

// Cache the initialized PoseLandmarker across step transitions & sessions
// so camera tracking never tears down or re-downloads mid-practice.
let cachedLandmarkerPromise: Promise<PoseLandmarkerInstance> | null = null;
let cachedDelegate: "GPU" | "CPU" = "GPU";
let globalLastTimestampMs = 0;

async function getSharedPoseLandmarker(
  forceCpu = false
): Promise<PoseLandmarkerInstance> {
  if (forceCpu && cachedDelegate === "GPU" && cachedLandmarkerPromise) {
    try {
      const prev = await cachedLandmarkerPromise;
      prev.close();
    } catch {
      // ignore close errors on fallback
    }
    cachedLandmarkerPromise = null;
    cachedDelegate = "CPU";
  }

  if (!cachedLandmarkerPromise) {
    cachedLandmarkerPromise = (async () => {
      const vision = await import("@mediapipe/tasks-vision");
      const fileset = await vision.FilesetResolver.forVisionTasks(WASM_BASE_URL);

      const createWithDelegate = async (delegate: "GPU" | "CPU") => {
        return vision.PoseLandmarker.createFromOptions(fileset, {
          baseOptions: {
            modelAssetPath: MODEL_ASSET_URL,
            delegate,
          },
          runningMode: "VIDEO",
          numPoses: 1,
          minPoseDetectionConfidence: 0.45,
          minPosePresenceConfidence: 0.45,
          minTrackingConfidence: 0.45,
        });
      };

      if (forceCpu || cachedDelegate === "CPU") {
        cachedDelegate = "CPU";
        return createWithDelegate("CPU");
      }

      try {
        cachedDelegate = "GPU";
        return await createWithDelegate("GPU");
      } catch {
        cachedDelegate = "CPU";
        return createWithDelegate("CPU");
      }
    })().catch((err) => {
      cachedLandmarkerPromise = null;
      throw err;
    });
  }

  return cachedLandmarkerPromise;
}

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

  // Keep dynamic props in refs so the camera/RAF pipeline NEVER restarts
  // on timer ticks (1s) or step transitions!
  const categoryRef = useRef(category);
  const stepIndexRef = useRef(stepIndex);
  const onCameraToggleRef = useRef(onCameraToggle);

  useEffect(() => {
    categoryRef.current = category;
    stepIndexRef.current = stepIndex;
    onCameraToggleRef.current = onCameraToggle;
  }, [category, stepIndex, onCameraToggle]);

  // Reset posture baseline smoothly whenever moving to a new step
  useEffect(() => {
    baselineShoulderY.current = null;
  }, [stepIndex, category]);

  // Optional gentle voice guidance when step changes
  useEffect(() => {
    if (
      !voiceActive ||
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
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

    async function openCameraStream(): Promise<MediaStream> {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera API is not available on this browser.");
      }
      try {
        return await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
            width: { ideal: 640 },
            height: { ideal: 480 },
            frameRate: { ideal: 30, max: 30 },
          },
          audio: false,
        });
      } catch (firstErr) {
        // Retry with generic constraints on devices that reject facingMode/resolution hints
        if (
          firstErr instanceof DOMException &&
          (firstErr.name === "NotAllowedError" ||
            firstErr.name === "PermissionDeniedError")
        ) {
          throw firstErr;
        }
        return navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }
    }

    async function startLivePose() {
      try {
        if (cancelled) return;
        setCameraError("");
        setStatusText("Starting AI Camera…");

        stream = await openCameraStream();

        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        const video = videoRef.current;
        if (!video) return;
        video.srcObject = stream;
        await video.play();

        if (cancelled) return;
        setStatusText("Loading AI Pose Model…");

        let landmarker = await getSharedPoseLandmarker(false);
        if (cancelled) return;

        setStatusText("Live AI Tracking");

        let lastVideoTime = -1;
        let lastInferenceAt = 0;
        let lastDetectedAt = 0;
        let lastTipUpdateAt = 0;
        let lastRenderedTip = "";
        let lastRenderedAligned = false;
        let consecutiveDetectErrors = 0;
        let switchingDelegate = false;

        let smoothedLandmarks: Landmark[] | null = null;
        let latestAligned = true;

        const updateGuidancePill = (msg: string, aligned: boolean) => {
          const now = performance.now();
          if (
            msg === lastRenderedTip &&
            aligned === lastRenderedAligned
          ) {
            return;
          }
          if (now - lastTipUpdateAt < 240 && lastRenderedTip !== "") {
            return;
          }
          lastTipUpdateAt = now;
          lastRenderedTip = msg;
          lastRenderedAligned = aligned;
          setPostureTip(msg);
          setIsAligned(aligned);
        };

        const renderFrame = () => {
          if (cancelled) return;

          const v = videoRef.current;
          const c = canvasRef.current;

          if (v && c) {
            // Recover automatically if mobile browser paused video playback briefly
            if (v.paused && !v.ended && v.srcObject) {
              v.play().catch(() => {});
            }

            if (v.readyState >= 2 && v.videoWidth > 0 && v.videoHeight > 0) {
              if (c.width !== v.videoWidth || c.height !== v.videoHeight) {
                c.width = v.videoWidth;
                c.height = v.videoHeight;
              }

              const now = performance.now();

              // Run ML detection only when video delivers a new frame (and throttled >= 28ms)
              if (
                !switchingDelegate &&
                v.currentTime !== lastVideoTime &&
                now - lastInferenceAt >= 28
              ) {
                lastVideoTime = v.currentTime;
                lastInferenceAt = now;

                // Strictly monotonic timestamp required by MediaPipe VIDEO mode
                const ts = Math.max(
                  globalLastTimestampMs + 1,
                  Math.round(now)
                );
                globalLastTimestampMs = ts;

                try {
                  const result = landmarker.detectForVideo(v, ts);
                  consecutiveDetectErrors = 0;
                  const lm = result.landmarks?.[0];

                  if (lm && lm.length > 24) {
                    lastDetectedAt = now;
                    smoothedLandmarks = smoothLandmarks(smoothedLandmarks, lm);

                    const guidance = evaluateMovement(
                      categoryRef.current,
                      stepIndexRef.current,
                      smoothedLandmarks,
                      baselineShoulderY
                    );
                    latestAligned = guidance.aligned;
                    updateGuidancePill(guidance.message, guidance.aligned);
                  } else if (now - lastDetectedAt > 500) {
                    smoothedLandmarks = null;
                    updateGuidancePill(
                      "Step slightly back so your shoulders fit in frame",
                      false
                    );
                  }
                } catch {
                  consecutiveDetectErrors += 1;
                  if (consecutiveDetectErrors >= 3 && cachedDelegate === "GPU") {
                    switchingDelegate = true;
                    getSharedPoseLandmarker(true)
                      .then((cpuModel) => {
                        if (!cancelled) {
                          landmarker = cpuModel;
                          consecutiveDetectErrors = 0;
                        }
                      })
                      .catch(() => {})
                      .finally(() => {
                        switchingDelegate = false;
                      });
                  }
                }
              }

              const ctx = c.getContext("2d");
              if (ctx) {
                ctx.clearRect(0, 0, c.width, c.height);
                if (smoothedLandmarks && now - lastDetectedAt <= 600) {
                  drawCyanPose(
                    ctx,
                    smoothedLandmarks,
                    c.width,
                    c.height,
                    latestAligned
                  );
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
        onCameraToggleRef.current?.(false);
      }
    }

    startLivePose();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [liveCamera]);

  const toggleMode = () => {
    const next = !liveCamera;
    setLiveCamera(next);
    if (!next) {
      setStatusText("Demonstration");
      setPostureTip("");
      setIsAligned(false);
      setCameraError("");
    }
    onCameraToggleRef.current?.(next);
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
              autoPlay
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

/** Smooths raw webcam landmarks with exponential moving average to remove jitter. */
function smoothLandmarks(
  prev: Landmark[] | null,
  next: Landmark[],
  alpha = 0.42
): Landmark[] {
  if (!prev || prev.length !== next.length) {
    return next.map((p) => ({ ...p }));
  }
  return next.map((p, idx) => {
    const old = prev[idx];
    const vis = p.visibility ?? 1;
    // Slightly heavier smoothing when visibility dips to avoid sudden jumps
    const a = vis < 0.4 ? alpha * 0.45 : alpha;
    return {
      x: old.x * (1 - a) + p.x * a,
      y: old.y * (1 - a) + p.y * a,
      z: p.z !== undefined && old.z !== undefined ? old.z * (1 - a) + p.z * a : p.z,
      visibility: vis,
    };
  });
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
  const lSh = lm[11];
  const rSh = lm[12];
  const lHip = lm[23];
  const rHip = lm[24];
  const nose = lm[0];

  const shMidX = ((lSh.x + rSh.x) / 2) * w;
  const shMidY = ((lSh.y + rSh.y) / 2) * h;
  const neckX = shMidX;
  const neckY = ((lSh.y + rSh.y) / 2 - 0.06) * h;
  const hipMidX = ((lHip.x + rHip.x) / 2) * w;
  const hipMidY = ((lHip.y + rHip.y) / 2) * h;

  const traceSkeletonPath = () => {
    ctx.beginPath();
    ctx.moveTo(neckX, neckY);
    ctx.lineTo(lSh.x * w, lSh.y * h);
    ctx.moveTo(neckX, neckY);
    ctx.lineTo(rSh.x * w, rSh.y * h);
    ctx.moveTo(shMidX, shMidY);
    ctx.lineTo(hipMidX, hipMidY);

    for (const [a, b] of UPPER_BODY_CONNECTIONS) {
      const p1 = lm[a];
      const p2 = lm[b];
      if (!p1 || !p2) continue;
      ctx.moveTo(p1.x * w, p1.y * h);
      ctx.lineTo(p2.x * w, p2.y * h);
    }
  };

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Pass 1: Fast hardware-friendly soft halo (avoids expensive ctx.shadowBlur per frame)
  traceSkeletonPath();
  ctx.strokeStyle = aligned
    ? "rgba(52, 211, 153, 0.28)"
    : "rgba(245, 158, 11, 0.28)";
  ctx.lineWidth = 9;
  ctx.stroke();

  // Pass 2: Crisp glowing skeleton core
  traceSkeletonPath();
  ctx.strokeStyle = aligned ? "#5CF2DB" : "#FCD34D";
  ctx.lineWidth = 3;
  ctx.stroke();

  const points: [number, number][] = [
    [nose.x * w, nose.y * h],
    [neckX, neckY],
    [shMidX, shMidY],
    [hipMidX, hipMidY],
    ...KEY_JOINTS.map((i): [number, number] => [lm[i].x * w, lm[i].y * h]),
  ];

  // Outer joint glow dots
  ctx.fillStyle = aligned
    ? "rgba(92, 242, 219, 0.32)"
    : "rgba(252, 211, 77, 0.32)";
  ctx.beginPath();
  for (const [px, py] of points) {
    ctx.moveTo(px + 9, py);
    ctx.arc(px, py, 9, 0, Math.PI * 2);
  }
  ctx.fill();

  // Crisp inner joint dots
  ctx.fillStyle = aligned ? "#A7FBF0" : "#FDE68A";
  ctx.beginPath();
  for (const [px, py] of points) {
    ctx.moveTo(px + 5.5, py);
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
  }
  ctx.fill();

  ctx.restore();
}
