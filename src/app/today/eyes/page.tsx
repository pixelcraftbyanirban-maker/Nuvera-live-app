"use client";

import React from "react";
import Link from "next/link";
import { NuveraShell } from "@/components/NuveraShell";
import { PRACTICES } from "@/lib/nuvera-data";

export default function TodayEyesPage() {
  const eyePractices = PRACTICES.filter((p) => p.category === "Eyes");

  return (
    <NuveraShell activeTab="practices" headerTitle="Eyes" backHref="/today">
      <div className="px-4 pt-2 space-y-4">
        <div className="rounded-2xl bg-[#FAF0E4] border border-[#E5E4DE] p-4 space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#A5744C]">
            A moment away from the screen
          </span>
          <h1 className="font-display text-[22px] font-semibold text-[#242824]">
            Give your eyes a little space from the screen.
          </h1>
          <p className="text-[13px] text-[#5E665E]">
            Simple eye breaks to help you pause and relax during your workday.
          </p>
        </div>

        <div className="space-y-2.5">
          {eyePractices.map((item) => (
            <Link
              key={item.id}
              href={`/practice/${item.id}`}
              className="block rounded-2xl bg-white border border-[#E5E4DE] p-4 hover:border-[#A5744C] transition"
            >
              <div className="flex items-center justify-between text-[12px] font-semibold text-[#A5744C]">
                <span>
                  {item.durationLabel} · {item.posture}
                </span>
                <span>Start →</span>
              </div>
              <h2 className="font-display text-[17px] font-semibold text-[#242824] mt-1">
                {item.title}
              </h2>
              <p className="text-[13px] text-[#5E665E] mt-1">{item.shortDesc}</p>
            </Link>
          ))}
        </div>
      </div>
    </NuveraShell>
  );
}
