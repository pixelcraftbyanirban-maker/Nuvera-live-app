"use client";

import React from "react";
import Link from "next/link";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";
import { ASSETS } from "@/lib/assets";
import { MOOD_OPTIONS } from "@/lib/nuvera-data";

export default function NuveraHomePage() {
  const {
    user,
    microPausesTaken,
    mindfulMinutes,
    selectedMood,
    setSelectedMood,
  } = useNuvera();

  const firstName = user.name.split(" ")[0] || "Anirban";

  return (
    <NuveraShell activeTab="today">
      <div className="px-4 pt-2 space-y-5">
        {/* Greeting */}
        <section className="space-y-1.5">
          <h1 className="font-display text-[28px] leading-[1.2] font-semibold text-[#242824]">
            Good afternoon, {firstName}
          </h1>
          <p className="text-[14px] text-[#5E665E] leading-relaxed">
            Take a gentle pause between tasks. Here are a few soft suggestions
            tailored for your screen pacing.
          </p>
        </section>

        {/* How is your body feeling? */}
        <section className="rounded-[18px] bg-white border border-[#E5E4DE] p-4 space-y-3 shadow-xs">
          <div>
            <h2 className="font-display text-[17px] font-semibold text-[#29342C]">
              How is your body feeling?
            </h2>
            <p className="text-[12px] text-[#5E665E] mt-0.5">
              Tap to note in 5 seconds • Absolutely no pressure
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {MOOD_OPTIONS.map((mood) => {
              const active = selectedMood === mood;
              return (
                <button
                  key={mood}
                  type="button"
                  onClick={() => setSelectedMood(mood)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-full text-[13px] font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#365C4C] text-white shadow-xs"
                      : "bg-[#EFEEEB] text-[#414943] hover:bg-[#DCE8DF]"
                  }`}
                >
                  {mood}
                </button>
              );
            })}
          </div>
        </section>

        {/* Your rhythm today */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-semibold text-[#242824]">
              Your rhythm today
            </h2>
            <span className="text-[12px] font-semibold text-[#365C4C] bg-[#D0E9D5] px-2.5 py-0.5 rounded-full">
              Flowing naturally
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/today"
              className="rounded-[14px] bg-white border border-[#E5E4DE] p-3.5 shadow-xs hover:border-[#365C4C]/50 transition flex flex-col justify-between min-h-[124px]"
            >
              <span className="font-source text-[11px] font-semibold tracking-wide text-[#414943] uppercase">
                Micro-pauses
              </span>
              <div className="flex items-baseline gap-1.5 my-1">
                <span className="font-source text-[28px] font-semibold text-[#15422E] leading-none">
                  {microPausesTaken}
                </span>
                <span className="text-[13px] text-[#414943]">taken</span>
              </div>
              <p className="text-[12.5px] text-[#4D6454] leading-snug">
                Soft resets between screen time
              </p>
            </Link>

            <Link
              href="/reminders"
              className="rounded-[14px] bg-white border border-[#E5E4DE] p-3.5 shadow-xs hover:border-[#365C4C]/50 transition flex flex-col justify-between min-h-[124px]"
            >
              <span className="font-source text-[11px] font-semibold tracking-wide text-[#414943] uppercase">
                Mindful space
              </span>
              <div className="flex items-baseline gap-1.5 my-1">
                <span className="font-source text-[28px] font-semibold text-[#15422E] leading-none">
                  {mindfulMinutes}
                </span>
                <span className="text-[13px] text-[#414943]">minutes</span>
              </div>
              <p className="text-[12.5px] text-[#4D6454] leading-snug">
                Gifted to your wellbeing
              </p>
            </Link>
          </div>
        </section>

        {/* Restorative Pillars */}
        <section className="space-y-3">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-[18px] font-semibold text-[#242824]">
                Restorative Pillars
              </h2>
              <p className="text-[12px] text-[#5E665E]">
                Designed specifically for desk workers
              </p>
            </div>
            <Link
              href="/today"
              className="text-[12px] font-semibold text-[#365C4C] hover:underline"
            >
              3 gentle practices →
            </Link>
          </div>

          <div className="space-y-3">
            <PillarCard
              href="/practice/unclenched-breath"
              eyebrow="Mental spaciousness • 4 min"
              title="Mind — Unclenched Breath"
              desc="A reassuring 4-second box breath pattern to downshift cognitive overload and soothe the autonomic nervous system."
              meta="4s Out · 4s Hold"
              bgClass="bg-[#F1EDF5]"
              image={ASSETS.pillarMindImg}
            />
            <PillarCard
              href="/practice/neck-shoulder-release"
              eyebrow="Postural ease • 3 min"
              title="Neck & Shoulder Release"
              desc="Gentle seated micro-movements to unravel upper spine tension and relax the trapezoids from prolonged keyboard use."
              meta="Soft haptic pacing"
              bgClass="bg-[#DCE8DF]"
              image={ASSETS.pillarBodyImg}
            />
            <PillarCard
              href="/practice/eyes-20-20-20"
              eyebrow="Screen relief • 2 min"
              title="Eyes — 20-20-20 Distance Focus"
              desc="Rest your gaze on a natural distant point beyond the monitor to soften ocular convergence and relieve strain."
              meta="Optional chime • Soft haptic pacing"
              bgClass="bg-[#FAF0E4]"
              image={ASSETS.pillarEyesImg}
            />
          </div>
        </section>

        {/* A gentle reminder */}
        <section className="rounded-[18px] bg-[#EFEEEB] border border-[#E5E4DE] p-4 space-y-1.5">
          <h2 className="font-display text-[15px] font-semibold text-[#29342C]">
            A gentle reminder
          </h2>
          <p className="text-[13px] text-[#5E665E] leading-relaxed">
            Doing nothing right now is also wellness. Nuvera accommodates your
            natural rhythm and workload, not the other way around. No goals to
            miss, no streaks to lose.
          </p>
        </section>
      </div>
    </NuveraShell>
  );
}

function PillarCard({
  href,
  eyebrow,
  title,
  desc,
  meta,
  bgClass,
  image,
}: {
  href: string;
  eyebrow: string;
  title: string;
  desc: string;
  meta: string;
  bgClass: string;
  image: string;
}) {
  return (
    <Link
      href={href}
      className={`block rounded-[18px] ${bgClass} border border-[#E5E4DE] p-4 hover:border-[#365C4C]/60 transition shadow-xs`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5 flex-1">
          <span className="text-[11px] font-semibold text-[#414943]">
            {eyebrow}
          </span>
          <h3 className="font-display text-[17px] font-semibold text-[#242824]">
            {title}
          </h3>
          <p className="text-[12.5px] text-[#5E665E] leading-relaxed">{desc}</p>
          <div className="pt-1 text-[11px] font-semibold text-[#365C4C]">
            {meta}
          </div>
        </div>
        <img
          src={image}
          alt={title}
          className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-white/70"
        />
      </div>
    </Link>
  );
}
