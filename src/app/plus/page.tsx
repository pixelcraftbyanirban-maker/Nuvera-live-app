"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NuveraShell } from "@/components/NuveraShell";

export default function NuveraPlusPage() {
  const router = useRouter();
  const [plan, setPlan] = useState<"Monthly" | "Yearly">("Yearly");

  const benefits = [
    {
      title: "Personalised Wellness",
      desc: "Explore activities and recommendations suited to your daily routine.",
    },
    {
      title: "Extended Activity Library",
      desc: "Unlock deeper guided stretch, eye relief, and breathing sessions.",
    },
    {
      title: "Deeper Wellness Insights",
      desc: "Understand your energy patterns and workday rhythm over time.",
    },
    {
      title: "Custom Wellness Routines",
      desc: "Build gentle break sequences tailored to your meeting load.",
    },
  ];

  return (
    <NuveraShell
      activeTab="profile"
      showBottomNav={false}
      headerTitle="Nuvera Plus"
      backHref="/"
    >
      <div className="px-4 pt-2 space-y-5">
        <div className="rounded-3xl bg-[#DCE8DF] border border-[#E5E4DE] p-5 space-y-2">
          <div className="text-[11px] font-bold tracking-wider uppercase text-[#15422E]">
            NUVERA PLUS · Body • Eyes • Mind
          </div>
          <h1 className="font-display text-[28px] font-bold leading-tight text-[#242824]">
            A little more care, every day.
          </h1>
          <p className="text-[13.5px] text-[#414943]">
            Discover more ways to make your workday feel comfortable and
            balanced.
          </p>
        </div>

        <section className="space-y-2.5">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl bg-white border border-[#E5E4DE] p-3.5"
            >
              <div className="text-[14px] font-semibold text-[#242824]">
                {b.title}
              </div>
              <p className="text-[12px] text-[#5E665E] mt-0.5">{b.desc}</p>
            </div>
          ))}
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-[17px] font-semibold text-[#242824]">
            Choose your Plus experience
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPlan("Monthly")}
              className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                plan === "Monthly"
                  ? "bg-[#DCE8DF] border-[#365C4C]"
                  : "bg-white border-[#E5E4DE]"
              }`}
            >
              <div className="text-[13px] font-bold text-[#242824]">
                Monthly
              </div>
              <div className="text-[11px] text-[#5E665E] mt-0.5">
                Flexible monthly access
              </div>
              <div className="font-display text-[20px] font-bold text-[#15422E] mt-3">
                ₹199{" "}
                <span className="text-[12px] font-normal text-[#5E665E]">
                  / month
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPlan("Yearly")}
              className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer relative ${
                plan === "Yearly"
                  ? "bg-[#DCE8DF] border-[#365C4C]"
                  : "bg-white border-[#E5E4DE]"
              }`}
            >
              <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-[#365C4C] text-white text-[10px] font-bold">
                Best value
              </span>
              <div className="text-[13px] font-bold text-[#242824]">Yearly</div>
              <div className="text-[11px] text-[#5E665E] mt-0.5">
                One payment for a full year
              </div>
              <div className="font-display text-[20px] font-bold text-[#15422E] mt-3">
                ₹1,999{" "}
                <span className="text-[12px] font-normal text-[#5E665E]">
                  / year
                </span>
              </div>
            </button>
          </div>

          <p className="text-[11px] text-[#5E665E] leading-relaxed">
            Prototype pricing shown above. Core body, eye, and mental fatigue
            resets always remain available with Free.
          </p>
        </section>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() => router.push(`/plus/checkout?plan=${plan}`)}
            className="w-full h-[52px] rounded-xl bg-[#365C4C] hover:bg-[#2B4A3D] text-white font-semibold text-[15px] cursor-pointer transition"
          >
            Continue with {plan} Plan
          </button>
          <div className="flex justify-center gap-4 text-[11px] text-[#5E665E]">
            <Link href="/plus/membership" className="hover:underline">
              Subscription details
            </Link>
            <span>•</span>
            <span>Restore purchases</span>
          </div>
        </div>
      </div>
    </NuveraShell>
  );
}
