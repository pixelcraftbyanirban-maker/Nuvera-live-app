"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";
import { PRACTICES } from "@/lib/nuvera-data";

export default function PracticeCompletePage() {
  const { id } = useParams<{ id: string }>();
  const practice = PRACTICES.find((p) => p.id === id) ?? PRACTICES[0];
  const { recordPauseCompleted } = useNuvera();
  const recorded = useRef(false);

  useEffect(() => {
    if (!recorded.current) {
      recorded.current = true;
      recordPauseCompleted(practice.id, practice.durationMin);
    }
  }, [practice.id, practice.durationMin, recordPauseCompleted]);

  return (
    <NuveraShell showBottomNav={false} showBrandHeader={false}>
      <div className="min-h-dvh px-5 py-6 flex flex-col justify-between bg-[#F7F5F0]">
        {/* Header */}
        <div className="flex items-center justify-between h-12">
          <Link
            href="/"
            aria-label="Exit"
            className="w-11 h-11 rounded-full bg-white border border-[#E5E4DE] flex items-center justify-center text-[#242824]"
          >
            ✕
          </Link>
          <div className="text-[13px]">
            <span className="font-semibold text-[#255345]">
              {practice.category}
            </span>
            <span className="mx-1.5 text-[#C0C8C3]">·</span>
            <span className="text-[#404945]">{practice.title}</span>
          </div>
          <div className="w-11" />
        </div>

        {/* Completion Card */}
        <div className="rounded-[22px] bg-white border border-[#E5E4DE] p-6 space-y-5 shadow-sm">
          <span className="text-[12px] font-semibold tracking-wider text-[#5E665E]">
            PAUSE COMPLETE
          </span>

          <h1 className="font-display text-[34px] leading-[1.15] font-bold text-[#242824]">
            A little care,
            <br />
            right when you needed it.
          </h1>

          <p className="text-[15px] text-[#5E665E] leading-relaxed">
            Your {practice.title.toLowerCase()} pause is complete. Take your
            time returning to your day.
          </p>

          <div className="rounded-xl bg-[#C2D7C9] p-4 space-y-1.5">
            <h2 className="font-display text-[20px] font-semibold text-[#242824]">
              {practice.title}
            </h2>
            <p className="text-[13px] text-[#414943]">
              {practice.durationLabel} · {practice.posture}
            </p>
          </div>

          <p className="text-[13px] text-[#5E665E]">
            No streak to protect. No goal to chase. Just a moment for yourself.
          </p>
        </div>

        <Link
          href="/"
          className="w-full h-[52px] rounded-xl bg-[#365C4C] hover:bg-[#2B4A3D] text-white font-semibold text-[16px] flex items-center justify-center transition shadow-sm"
        >
          Back to Today
        </Link>
      </div>
    </NuveraShell>
  );
}
