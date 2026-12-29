"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { NuveraShell } from "@/components/NuveraShell";
import { PoseCameraStage } from "@/components/PoseCameraStage";
import { useNuvera } from "@/context/NuveraContext";
import { PRACTICES } from "@/lib/nuvera-data";

function SessionInner() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const params = useSearchParams();
  const { updatePrivacy } = useNuvera();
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
  const progressPct = Math.round(((stepIdx + 1) / totalSteps) * 100);

  const handleCameraToggle = useCallback(
    (enabled: boolean) => {
      updatePrivacy({ camera: enabled });
    },
    [updatePrivacy]
  );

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

  return (
    <NuveraShell showBottomNav={false} showBrandHeader={false}>
      <div className="min-h-dvh px-4 py-4 flex flex-col justify-between bg-[#F7F5F0]">
        {/* Top Compact Navigation + Step Progress + Glanceable Instruction */}
        <div className="space-y-3">
          <div className="flex items-center justify-between h-12">
            <button
              type="button"
              onClick={() => router.push(`/practice/${practice.id}`)}
              aria-label="Exit activity"
              className="w-10 h-10 rounded-full bg-white border border-[#E5E4DE] flex items-center justify-center text-[#242824] shadow-xs cursor-pointer"
            >
              ✕
            </button>

            <div className="text-center truncate px-2">
              <span className="text-[13px] font-semibold text-[#255345]">
                {practice.category}
              </span>
              <span className="mx-1.5 text-[#C0C8C3]">·</span>
              <span className="text-[13px] text-[#404945]">
                {practice.title}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setVoiceActive((v) => !v)}
              aria-label="Toggle voice guidance"
              className={`w-10 h-10 rounded-full border flex items-center justify-center shadow-xs cursor-pointer text-sm ${
                voiceActive
                  ? "bg-[#DCE8DF] border-[#365C4C] text-[#15422E]"
                  : "bg-white border-[#E5E4DE] text-[#5E665E]"
              }`}
            >
              {voiceActive ? "🔊" : "🔇"}
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[14px] font-semibold text-[#404945]">
              <span>
                Step {stepIdx + 1} of {totalSteps}
              </span>
              <span>~1 min step</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#F0E7DE] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#255345] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="text-center pt-1 space-y-1">
            <h1 className="font-display text-[26px] font-semibold text-[#1C2422] leading-tight">
              {currentStep.title}
            </h1>
            <p className="text-[12.5px] font-semibold text-[#242824]">
              {currentStep.instruction}
            </p>
          </div>
        </div>

        {/* Center AI Pose Camera / Demonstration Stage (matches Today 5/6/7) */}
        <div className="my-3">
          <PoseCameraStage
            category={practice.category}
            stepIndex={stepIdx}
            stepTitle={currentStep.title}
            stepInstruction={currentStep.instruction}
            timerText={`${mins}:${secs}`}
            voiceActive={voiceActive}
            defaultCameraOn={true}
            onCameraToggle={handleCameraToggle}
          />
        </div>

        {/* Bottom Action Bar */}
        <div className="grid grid-cols-2 gap-3 pb-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="h-[52px] rounded-full bg-white border border-[#CBD5D1] text-[#1C2422] font-semibold text-[15px] cursor-pointer hover:bg-[#EFEEEB] transition shadow-xs"
          >
            {paused ? "▶ Resume" : "⏸ Pause"}
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="h-[52px] rounded-full bg-[#1F4E46] hover:bg-[#15422E] text-white font-semibold text-[15px] cursor-pointer transition shadow-xs"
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
