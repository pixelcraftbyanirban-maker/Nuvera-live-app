"use client";

import React, { useEffect, useRef, useState } from "react";
import { ASSETS } from "@/lib/assets";

interface PoseCameraStageProps {
  category: string;
  stepIndex: number;
  timerText: string;
  defaultCameraOn?: boolean;
  onCameraToggle?: (enabled: boolean) => void;
}

type Landmark = { x: number; y: number; z?: number; visibility?: number };

// Upper-body + torso connections matching the Figma cyan skeleton overlay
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
  timerText,
  defaultCameraOn = false,
  onCameraToggle,
}: PoseCameraStageProps) {
  const [liveCamera, setLiveCamera] = useState(defaultCameraOn);
  const [statusText, setStatusText] = useState<string>("Demonstration");
  const [postureTip, setPostureTip] = useState<string>("");
  const [cameraError, setCameraError] = useState<string>("");

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
        setStatusText("Starting camera…");

        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Camera API is not supported in this browser.");
        }

        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 960 } },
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

        setStatusText("Loading AI pose…");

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
                  drawCyanPose(ctx, lm, c.width, c.height);
                  const leftShoulder = lm[11];
                  const rightShoulder = lm[12];
                  const tilt = leftShoulder.y - rightShoulder.y;
                  if (Math.abs(tilt) < 0.03) {
                    setPostureTip("Shoulders level & relaxed ✓");
                  } else if (tilt > 0.03) {
                    setPostureTip("Gently relax your right shoulder");
                  } else {
                    setPostureTip("Gently relax your left shoulder");
                  }
                } else {
                  setPostureTip("Position your shoulders in frame");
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
          err instanceof Error ? err.message : "Could not access camera.";
        setCameraError(msg);
        setStatusText("Demonstration");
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
  }, [liveCamera, onCameraToggle]);

  const toggleMode = () => {
    const next = !liveCamera;
    setLiveCamera(next);
    if (!next) {
      setStatusText("Demonstration");
      setPostureTip("");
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
            {/* Figma-faithful cyan AI posture skeleton overlay */}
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
                {/* Neck -> Shoulders */}
                <line x1="180" y1="158" x2="106" y2="195" />
                <line x1="180" y1="158" x2="254" y2="195" />
                {/* Collarbone */}
                <line x1="106" y1="195" x2="254" y2="195" />
                {/* Spine */}
                <line x1="180" y1="195" x2="180" y2="352" />
                {/* Arms */}
                <line x1="106" y1="195" x2="74" y2="296" />
                <line x1="74" y1="296" x2="108" y2="365" />
                <line x1="254" y1="195" x2="286" y2="296" />
                <line x1="286" y1="296" x2="252" y2="365" />
                {/* Hips */}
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

        {/* Top-left AI Camera Mode Switch */}
        <button
          type="button"
          onClick={toggleMode}
          className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md text-white text-[12px] font-semibold border border-white/20 cursor-pointer transition"
        >
          <span>{liveCamera ? "Exit AI Camera" : "Live AI Camera"}</span>
        </button>

        {/* Top-right Frosted Timer Pill */}
        <div
          aria-live="polite"
          className="absolute top-4 right-4 z-10 px-4 py-1.5 rounded-full bg-[#F6ECE3]/45 backdrop-blur-md border border-white/30 font-display text-[18px] font-semibold text-[#1F1B16]"
        >
          {timerText}
        </div>

        {/* Live AI Posture Feedback Pill */}
        {liveCamera && postureTip && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 px-3.5 py-1.5 rounded-full bg-[#15422E]/90 text-[#D0E9D5] text-[12px] font-semibold whitespace-nowrap shadow-md">
            {postureTip}
          </div>
        )}

        {/* Bottom-center Status Pill (matching Figma) */}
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
        <div className="rounded-xl bg-[#FEF3F2] border border-[#D92D20]/25 px-3.5 py-2 text-[12px] text-[#D92D20]">
          {cameraError} Showing guided demonstration instead.
        </div>
      )}
    </div>
  );
}

function drawCyanPose(
  ctx: CanvasRenderingContext2D,
  lm: Landmark[],
  w: number,
  h: number
) {
  ctx.save();
  ctx.shadowColor = "#34D399";
  ctx.shadowBlur = 12;
  ctx.strokeStyle = "#5CF2DB";
  ctx.lineWidth = 3;

  // Neck midpoint between shoulders + nose/chin cue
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

  // Spine center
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

  ctx.fillStyle = "#A7FBF0";
  const points = [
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
