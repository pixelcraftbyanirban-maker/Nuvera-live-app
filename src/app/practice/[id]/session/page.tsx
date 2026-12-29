"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { NuveraShell } from "@/components/NuveraShell";
import { PRACTICES } from "@/lib/nuvera-data";
import { ASSETS } from "@/lib/assets";

function SessionInner() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const params = useSearchParams();
  const practice = PRACTICES.find((p) => p.id === id) ?? PRACTICES[0];

  const totalSteps = practice.steps.length;
  const initialStep = Math.min(
    totalSteps,
    Math.max(1, Number(params.get("step") || "1"))
  );
  const [stepIdx, setStepIdx] = useState(initialStep - 1);
  const currentStep = practice.steps[stepIdx] ?? practice.steps[0];

  const remainingTotalAtStep = practice.steps
    .slice(stepIdx)
    .reduce((acc, s) => acc + s.durationSec, 0);

  const [secondsLeft, setSecondsLeft] = useState(remainingTotalAtStep);
  const [paused, setPaused] = useState(false);
  const [voiceActive, setVoiceActive] = useState(true);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) return 0;
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [paused]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const handleNext = () => {
    if (stepIdx + 1 < totalSteps) {
      const nextIdx = stepIdx + 1;
      setStepIdx(nextIdx);
      setSecondsLeft(
        practice.steps
          .slice(nextIdx)
          .reduce((acc, s) => acc + s.durationSec, 0)
      );
    } else {
      router.push(`/practice/${practice.id}/complete`);
    }
  };

  const demoImg =
    practice.category === "Mind"
      ? ASSETS.breathingScene
      : practice.category === "Eyes"
      ? ASSETS.pillarEyesImg
      : ASSETS.deskStretchScene;

  return (
    <NuveraShell showBottomNav={false} showBrandHeader={false}>
      <div className="min-h-dvh px-5 py-5 flex flex-col justify-between bg-[#F7F5F0]">
        {/* Compact Top Navigation */}
        <div className="flex items-center justify-between h-14">
          <button
            type="button"
            onClick={() => router.push(`/practice/${practice.id}`)}
            aria-label="Exit activity"
            className="w-11 h-11 rounded-full bg-white border border-[#E5E4DE] flex items-center justify-center text-[#242824] shadow-xs cursor-pointer"
          >
            ✕
          </button>

          <div className="text-center truncate px-2">
            <span className="text-[13px] font-semibold text-[#255345]">
              {practice.category}
            </span>
            <span className="mx-1.5 text-[#C0C8C3]">·</span>
            <span className="text-[13px] text-[#404945]">{practice.title}</span>
          </div>

          <button
            type="button"
            onClick={() => setVoiceActive((v) => !v)}
            aria-label="Toggle voice guidance"
            className={`w-11 h-11 rounded-full border flex items-center justify-center shadow-xs cursor-pointer text-sm ${
              voiceActive
                ? "bg-[#DCE8DF] border-[#365C4C] text-[#15422E]"
                : "bg-white border-[#E5E4DE] text-[#5E665E]"
            }`}
          >
            {voiceActive ? "🔊" : "🔇"}
          </button>
        </div>

        {/* Center Guided Demonstration & Timer */}
        <div className="my-4 space-y-5 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DCE8DF] text-[#15422E] text-[12px] font-semibold">
            <span>
              Step {stepIdx + 1} of {totalSteps}
            </span>
            <span>•</span>
            <span>~1 min step</span>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[#E5E4DE] bg-white shadow-sm">
            <img
              src={demoImg}
              alt="Demonstration"
              className="w-full h-56 object-cover"
            />
          </div>

          <div className="space-y-1.5">
            <h1 className="font-display text-[26px] font-bold text-[#242824]">
              {currentStep.title}
            </h1>
            <p className="text-[14px] text-[#5E665E] max-w-[320px] mx-auto">
              {currentStep.instruction}
            </p>
          </div>

          <div
            className="font-display text-[44px] font-bold tracking-tight text-[#1F4E46]"
            aria-live="polite"
          >
            {mins}:{secs}
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="grid grid-cols-2 gap-3 pb-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="h-[52px] rounded-full bg-white border border-[#E5E4DE] text-[#242824] font-semibold text-[15px] cursor-pointer hover:bg-[#EFEEEB] transition"
          >
            {paused ? "Resume" : "Pause"}
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="h-[52px] rounded-full bg-[#1F4E46] hover:bg-[#15422E] text-white font-semibold text-[15px] cursor-pointer transition shadow-sm"
          >
            {stepIdx + 1 < totalSteps ? "Next →" : "Finish →"}
          </button>
        </div>
      </div>
    </NuveraShell>
  );
}

export default function PracticeSessionPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F5F0]" />}>
      <SessionInner />
    </Suspense>
  );
}
