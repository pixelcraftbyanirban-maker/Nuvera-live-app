"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NuveraShell } from "@/components/NuveraShell";
import { PRACTICES } from "@/lib/nuvera-data";
import { ASSETS } from "@/lib/assets";

type FilterKey = "All" | "Body" | "Eyes" | "Mind" | "Under 3 min";

export default function TodayExplorePage() {
  const [filter, setFilter] = useState<FilterKey>("All");

  const filtered = PRACTICES.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Under 3 min") return p.durationMin <= 3;
    return p.category === filter;
  });

  return (
    <NuveraShell activeTab="practices">
      <div className="px-4 pt-2 space-y-5">
        <div>
          <h1 className="font-display text-[28px] font-semibold text-[#242824]">
            Explore
          </h1>
          <p className="text-[14px] text-[#5E665E]">
            Find a reset that fits your moment.
          </p>
        </div>

        {/* Filter Pills */}
        <section className="space-y-2">
          <h2 className="text-[13px] font-semibold text-[#414943]">
            What do you need right now?
          </h2>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {(
              ["All", "Body", "Eyes", "Mind", "Under 3 min"] as FilterKey[]
            ).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-2 rounded-full text-[12.5px] font-semibold whitespace-nowrap border transition cursor-pointer ${
                  filter === tab
                    ? "bg-[#365C4C] text-white border-[#365C4C]"
                    : "bg-white text-[#242824] border-[#E5E4DE] hover:bg-[#EFEEEB]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        {/* Recommended Feature Card */}
        <Link
          href="/practice/midday-cognitive-reset"
          className="block rounded-[20px] bg-[#DCE8DF] border border-[#E5E4DE] p-4 space-y-2.5 shadow-xs hover:border-[#365C4C] transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider uppercase text-[#365C4C]">
              TAKE A MOMENT FOR YOURSELF
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white text-[#15422E] text-[11px] font-semibold">
              Recommended
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 space-y-1">
              <div className="text-[12px] font-medium text-[#536A5A]">
                Mind • Practical Reset • Audio guided
              </div>
              <h2 className="font-display text-[20px] font-semibold text-[#242824]">
                Midday Cognitive Reset
              </h2>
              <p className="text-[12.5px] text-[#414943] leading-relaxed">
                A gentle breathing and grounding pause to help clear your head.
              </p>
              <div className="text-[12px] font-semibold text-[#15422E] pt-1">
                3 min • Low effort
              </div>
            </div>
            <img
              src={ASSETS.breathingScene}
              alt="Mindful breathing break"
              className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-white"
            />
          </div>
        </Link>

        {/* Explore by focus */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[17px] font-semibold text-[#242824]">
              Explore by focus
            </h2>
            <span className="text-[11px] text-[#5E665E]">Tap to isolate</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <Link
              href="/practice/neck-shoulder-release"
              className="rounded-2xl bg-[#DCE8DF] border border-[#E5E4DE] p-3 flex flex-col justify-between min-h-[112px] hover:border-[#365C4C]"
            >
              <span className="font-display text-[15px] font-semibold text-[#242824]">
                Body
              </span>
              <span className="text-[11.5px] text-[#414943] leading-snug">
                Ease tension and move a little.
              </span>
            </Link>
            <Link
              href="/today/eyes"
              className="rounded-2xl bg-[#FAF0E4] border border-[#E5E4DE] p-3 flex flex-col justify-between min-h-[112px] hover:border-[#A5744C]"
            >
              <span className="font-display text-[15px] font-semibold text-[#242824]">
                Eyes
              </span>
              <span className="text-[11.5px] text-[#414943] leading-snug">
                Give your eyes a screen break.
              </span>
            </Link>
            <Link
              href="/today/mind"
              className="rounded-2xl bg-[#F1EDF5] border border-[#E5E4DE] p-3 flex flex-col justify-between min-h-[112px] hover:border-[#867197]"
            >
              <span className="font-display text-[15px] font-semibold text-[#242824]">
                Mind
              </span>
              <span className="text-[11.5px] text-[#414943] leading-snug">
                Pause, breathe and reset.
              </span>
            </Link>
          </div>
        </section>

        {/* Short on time? / Filtered Results */}
        <section className="space-y-2.5">
          <div>
            <h2 className="font-display text-[17px] font-semibold text-[#242824]">
              {filter === "All" ? "Short on time?" : `${filter} practices`}
            </h2>
            <p className="text-[12px] text-[#5E665E]">
              Quick micro-breaks that seamlessly fit between meetings.
            </p>
          </div>

          <div className="space-y-2.5">
            {filtered.map((item) => (
              <Link
                key={item.id}
                href={`/practice/${item.id}`}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[#E5E4DE] hover:border-[#365C4C]/60 transition"
              >
                <div className="pr-3">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-[#365C4C]">
                    <span>{item.durationLabel}</span>
                    <span>•</span>
                    <span>{item.category}</span>
                    {item.isPlus && (
                      <span className="px-2 py-0.5 rounded-full bg-[#DCE8DF] text-[#15422E] text-[10px]">
                        Plus
                      </span>
                    )}
                  </div>
                  <div className="font-display text-[15px] font-semibold text-[#242824] mt-0.5">
                    {item.title}
                  </div>
                  <p className="text-[12px] text-[#5E665E] line-clamp-1 mt-0.5">
                    {item.shortDesc}
                  </p>
                </div>
                <span className="text-[#365C4C] text-lg shrink-0">→</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </NuveraShell>
  );
}
