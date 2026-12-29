"use client";

import React from "react";
import Link from "next/link";
import { NuveraShell } from "@/components/NuveraShell";

export default function PlusHomePage() {
  return (
    <NuveraShell activeTab="today">
      <div className="px-4 pt-2 space-y-5">
        <div className="rounded-3xl bg-[#DCE8DF] border border-[#E5E4DE] p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-[#15422E]">
              NUVERA PLUS
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#365C4C] text-white text-[10px] font-bold">
              ACTIVE
            </span>
          </div>
          <h1 className="font-display text-[22px] font-bold text-[#242824]">
            Your Plus membership
          </h1>
          <p className="text-[13px] text-[#414943]">
            A little more support for your everyday wellbeing.
          </p>
          <Link
            href="/plus/membership"
            className="inline-block text-[12.5px] font-semibold text-[#15422E] underline pt-1"
          >
            Manage membership →
          </Link>
        </div>

        {/* Start with a small reset */}
        <section className="rounded-2xl bg-white border border-[#E5E4DE] p-4 space-y-2.5">
          <div className="text-[11px] font-bold text-[#365C4C]">
            BODY • 5 MINUTES
          </div>
          <h2 className="font-display text-[19px] font-semibold text-[#242824]">
            Release desk tension
          </h2>
          <p className="text-[13px] text-[#5E665E]">
            A few mindful minutes can make a difference to your day.
          </p>
          <Link
            href="/practice/release-desk-tension"
            className="w-full h-11 rounded-xl bg-[#365C4C] hover:bg-[#2B4A3D] text-white text-[14px] font-semibold flex items-center justify-center transition"
          >
            Start activity • 5 min
          </Link>
        </section>

        {/* Your Plus benefits */}
        <section className="space-y-2.5">
          <h2 className="font-display text-[17px] font-semibold text-[#242824]">
            Your Plus benefits
          </h2>
          <PlusBenefitCard
            title="Guided wellness resets"
            desc="Follow structured sessions for your body, eyes and mind."
            cta="Explore sessions"
            href="/today"
          />
          <PlusBenefitCard
            title="Recommendations for you"
            desc="Discover wellness activities suited to your preferences."
            cta="View recommendations"
            href="/today/mind"
          />
          <PlusBenefitCard
            title="Understand your progress"
            desc="Explore your wellness activity and patterns over time."
            cta="View insights"
            href="/profile"
          />
        </section>
      </div>
    </NuveraShell>
  );
}

function PlusBenefitCard({
  title,
  desc,
  cta,
  href,
}: {
  title: string;
  desc: string;
  cta: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-2xl bg-white border border-[#E5E4DE] p-4 hover:border-[#365C4C] transition"
    >
      <div className="font-display text-[15px] font-semibold text-[#242824]">
        {title}
      </div>
      <p className="text-[12.5px] text-[#5E665E] mt-0.5">{desc}</p>
      <span className="inline-block text-[12px] font-semibold text-[#365C4C] mt-2">
        {cta} →
      </span>
    </Link>
  );
}
