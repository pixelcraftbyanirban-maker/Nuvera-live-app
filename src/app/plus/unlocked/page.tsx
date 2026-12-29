"use client";

import React from "react";
import Link from "next/link";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";

export default function PlusUnlockedPage() {
  const { plus } = useNuvera();

  return (
    <NuveraShell
      activeTab="profile"
      showBottomNav={false}
      headerTitle="Nuvera Plus"
      backHref="/"
    >
      <div className="px-4 pt-2 space-y-5 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="rounded-3xl bg-[#DCE8DF] border border-[#E5E4DE] p-5 space-y-2">
            <span className="text-[11px] font-bold tracking-wider uppercase text-[#15422E]">
              NUVERA PLUS · Body • Eyes • Mind
            </span>
            <h1 className="font-display text-[28px] font-bold leading-tight text-[#242824]">
              A little more care,
              <br />
              Now unlocked
            </h1>
            <p className="text-[13.5px] text-[#414943]">
              Welcome to Nuvera Plus. Your personalised wellness experience
              starts here.
            </p>
          </div>

          <section className="rounded-2xl bg-white border border-[#E5E4DE] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#365C4C]">
                NUVERA PLUS
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#D0E9D5] text-[#15422E] text-[11px] font-bold">
                Active
              </span>
            </div>
            <dl className="divide-y divide-[#E5E4DE] text-[13px]">
              <div className="py-2 flex justify-between">
                <dt className="text-[#5E665E]">Plan</dt>
                <dd className="font-semibold text-[#242824]">
                  Nuvera Plus ({plus.plan})
                </dd>
              </div>
              <div className="py-2 flex justify-between">
                <dt className="text-[#5E665E]">Billing</dt>
                <dd className="font-semibold text-[#242824]">
                  {plus.priceLabel}
                </dd>
              </div>
              <div className="py-2 flex justify-between">
                <dt className="text-[#5E665E]">Next renewal</dt>
                <dd className="font-semibold text-[#242824]">
                  {plus.nextRenewalDate}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl bg-white border border-[#E5E4DE] p-4 space-y-2">
            <h2 className="font-display text-[15px] font-semibold text-[#242824]">
              Your Plus experience includes
            </h2>
            <ul className="space-y-1.5 text-[13px] text-[#5E665E] list-disc pl-5">
              <li>More guided wellness resets.</li>
              <li>Personalised wellness recommendations.</li>
              <li>Deeper progress insights.</li>
            </ul>
          </section>
        </div>

        <div className="space-y-2">
          <Link
            href="/plus/home"
            className="w-full h-[50px] rounded-xl bg-[#365C4C] hover:bg-[#2B4A3D] text-white font-semibold text-[15px] flex items-center justify-center transition"
          >
            Explore Your Plus Hub
          </Link>
          <Link
            href="/"
            className="w-full h-[46px] rounded-xl bg-white border border-[#E5E4DE] text-[#242824] font-semibold text-[14px] flex items-center justify-center hover:bg-[#EFEEEB]"
          >
            Go to Today
          </Link>
        </div>
      </div>
    </NuveraShell>
  );
}
