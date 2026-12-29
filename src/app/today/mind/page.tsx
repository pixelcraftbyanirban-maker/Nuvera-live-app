"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NuveraShell } from "@/components/NuveraShell";
import { PRACTICES } from "@/lib/nuvera-data";

export default function TodayMindPage() {
  const [filter, setFilter] = useState<"All" | "Short" | "Seated" | "Breathing">(
    "All"
  );

  const mindPractices = PRACTICES.filter((p) => {
    if (p.category !== "Mind") return false;
    if (filter === "Short") return p.durationMin <= 3;
    if (filter === "Breathing")
      return p.title.toLowerCase().includes("breath");
    return true;
  });

  return (
    <NuveraShell activeTab="practices" headerTitle="Mind" backHref="/today">
      <div className="px-4 pt-2 space-y-4">
        <div className="rounded-2xl bg-[#F1EDF5] border border-[#E5E4DE] p-4 space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#867197]">
            Make a little room to pause and reset
          </span>
          <h1 className="font-display text-[22px] font-semibold text-[#242824]">
            A quieter moment for yourself
          </h1>
          <p className="text-[13px] text-[#5E665E]">
            Take a short pause to breathe, settle your thoughts and reconnect
            with the present moment.
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {(
            [
              { k: "All", label: "All" },
              { k: "Short", label: "Short (≤ 3 min)" },
              { k: "Seated", label: "Seated" },
              { k: "Breathing", label: "Breathing" },
            ] as const
          ).map((f) => (
            <button
              key={f.k}
              type="button"
              onClick={() => setFilter(f.k)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap border cursor-pointer ${
                filter === f.k
                  ? "bg-[#365C4C] text-white border-[#365C4C]"
                  : "bg-white text-[#242824] border-[#E5E4DE]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {mindPractices.map((item) => (
            <Link
              key={item.id}
              href={`/practice/${item.id}`}
              className="block rounded-2xl bg-white border border-[#E5E4DE] p-4 hover:border-[#867197] transition"
            >
              <div className="flex items-center justify-between text-[12px] font-semibold text-[#867197]">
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
