"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";
import { ASSETS } from "@/lib/assets";
import { FOCUS_AREA_OPTIONS } from "@/lib/nuvera-data";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function OnboardingInner() {
  const router = useRouter();
  const params = useSearchParams();
  const initialStep = Math.min(7, Math.max(1, Number(params.get("step") || "1")));
  const [step, setStep] = useState(initialStep);

  const {
    focusAreas,
    toggleFocusArea,
    activeDays,
    setActiveDays,
    quietStart,
    quietEnd,
    setQuietHours,
    muteDuringMeetings,
    setMuteDuringMeetings,
    reminderFrequency,
    setReminderFrequency,
  } = useNuvera();

  const next = () => {
    if (step < 7) setStep(step + 1);
    else router.push("/auth?view=login");
  };

  const prev = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <NuveraShell showBottomNav={false} showBrandHeader={false}>
      <div className="flex-1 flex flex-col justify-between px-5 py-6 min-h-dvh bg-[#F7F5F0]">
        {/* Top Progress Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={prev}
                aria-label="Previous step"
                className="w-11 h-11 rounded-[12px] bg-white border border-[#E5E4DE] flex items-center justify-center text-[#242824] shadow-xs cursor-pointer"
              >
                ←
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <img src={ASSETS.logoMark} alt="Nuvera" className="w-9 h-6 object-contain" />
                <span className="font-bold text-[18px] tracking-tight text-[#365C4C]">
                  Nuvera
                </span>
              </div>
            )}

            <span className="text-[12px] font-semibold text-[#5E665E]">
              STEP {step} OF 7
            </span>

            <Link
              href="/auth?view=login"
              className="text-[12px] font-semibold text-[#365C4C] hover:underline"
            >
              Skip
            </Link>
          </div>

          {/* 7-segment progress bar */}
          <div className="grid grid-cols-7 gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition ${
                  i <= step ? "bg-[#365C4C]" : "bg-[#DCE8DF]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="my-6 flex-1 flex flex-col justify-center">
          {step === 1 && (
            <div className="space-y-5">
              <div className="rounded-3xl overflow-hidden border border-[#E5E4DE] bg-[#DCE8DF] p-4 flex justify-center">
                <img
                  src={ASSETS.onboardingVisual1}
                  alt="Calm workday care"
                  className="h-52 object-contain"
                />
              </div>
              <span className="inline-block text-[12px] font-semibold text-[#365C4C] bg-[#D0E9D5] px-3 py-1 rounded-full">
                No streaks · No guilt · Change anytime
              </span>
              <h1 className="font-display text-[30px] font-bold leading-[1.18] text-[#242824]">
                A little care, in the middle of your workday.
              </h1>
              <p className="text-[14px] text-[#5E665E] leading-relaxed">
                Small breaks for your body, eyes, and mind. Designed to fit
                gently into the way you naturally work.
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#365C4C]">
                CORE PHILOSOPHY
              </span>
              <h1 className="font-display text-[28px] font-bold leading-tight text-[#242824]">
                Your workday deserves a few pauses.
              </h1>
              <p className="text-[14px] text-[#5E665E]">
                Three simple ways to pause at your desk, without losing your
                focus.
              </p>
              <div className="space-y-2.5 pt-2">
                <PhilosophyCard
                  title="Body"
                  time="1–2 mins"
                  desc="Small movements to help you break up long periods of sitting."
                  bg="bg-[#DCE8DF]"
                />
                <PhilosophyCard
                  title="Eyes"
                  time="20–30 secs"
                  desc="Simple moments to give your eyes a break from the screen."
                  bg="bg-[#FAF0E4]"
                />
                <PhilosophyCard
                  title="Mind"
                  time="1–3 mins"
                  desc="Short pauses to reset and breathe."
                  bg="bg-[#F1EDF5]"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="font-display text-[26px] font-bold leading-tight text-[#242824]">
                  What would you like a little help with?
                </h1>
              </div>
              <p className="text-[13px] text-[#5E665E]">
                Choose what matters to you. ({focusAreas.length} selected)
              </p>
              <div className="space-y-2">
                {FOCUS_AREA_OPTIONS.map((opt) => {
                  const checked = focusAreas.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleFocusArea(opt.id)}
                      className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                        checked
                          ? "bg-[#DCE8DF] border-[#365C4C]"
                          : "bg-white border-[#E5E4DE]"
                      }`}
                    >
                      <div className="pr-3">
                        <div className="text-[14px] font-semibold text-[#242824]">
                          {opt.title}
                        </div>
                        <div className="text-[12px] text-[#5E665E] mt-0.5">
                          {opt.desc}
                        </div>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${
                          checked
                            ? "bg-[#365C4C] text-white"
                            : "border border-[#A5ADB2]"
                        }`}
                      >
                        {checked ? "✓" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h1 className="font-display text-[26px] font-bold text-[#242824]">
                  Which days work for you?
                </h1>
                <p className="text-[13px] text-[#5E665E] mt-1">
                  Choose the days you want gentle reminders. ({activeDays.length}{" "}
                  selected)
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveDays(DAYS.slice(0, 5))}
                  className="px-3 py-1.5 rounded-full bg-[#DCE8DF] text-[#15422E] text-[12px] font-semibold cursor-pointer"
                >
                  Workdays (M–F)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDays(DAYS)}
                  className="px-3 py-1.5 rounded-full bg-white border border-[#E5E4DE] text-[#242824] text-[12px] font-semibold cursor-pointer"
                >
                  All 7 days
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDays([])}
                  className="px-3 py-1.5 rounded-full bg-white border border-[#E5E4DE] text-[#5E665E] text-[12px] font-semibold cursor-pointer"
                >
                  Clear all
                </button>
              </div>
              <div className="space-y-1.5">
                {DAYS.map((day) => {
                  const active = activeDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() =>
                        setActiveDays(
                          active
                            ? activeDays.filter((d) => d !== day)
                            : [...activeDays, day]
                        )
                      }
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-[13px] transition cursor-pointer ${
                        active
                          ? "bg-[#DCE8DF] border-[#365C4C] text-[#15422E] font-semibold"
                          : "bg-white border-[#E5E4DE] text-[#5E665E]"
                      }`}
                    >
                      <span>{day}</span>
                      <span className="text-[11px] font-bold">
                        {active ? "ACTIVE" : "OFF"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#365C4C]">
                  Downtime · Quiet Hours
                </span>
                <h1 className="font-display text-[26px] font-bold text-[#242824] mt-0.5">
                  When should Nuvera stay quiet?
                </h1>
                <p className="text-[13px] text-[#5E665E] mt-1">
                  Zero interruption guarantee during sleep or evening rest.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white border border-[#E5E4DE] p-3.5 space-y-1.5">
                  <label htmlFor="quiet-start" className="text-[11px] font-bold text-[#5E665E]">
                    START QUIET HOURS
                  </label>
                  <select
                    id="quiet-start"
                    value={quietStart}
                    onChange={(e) => setQuietHours(e.target.value, quietEnd)}
                    className="w-full font-display text-[17px] font-bold text-[#242824] bg-transparent"
                  >
                    <option value="05:00 PM">05:00 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                    <option value="07:00 PM">07:00 PM</option>
                    <option value="08:00 PM">08:00 PM</option>
                  </select>
                </div>

                <div className="rounded-2xl bg-white border border-[#E5E4DE] p-3.5 space-y-1.5">
                  <label htmlFor="quiet-end" className="text-[11px] font-bold text-[#5E665E]">
                    RESUME AT
                  </label>
                  <select
                    id="quiet-end"
                    value={quietEnd}
                    onChange={(e) => setQuietHours(quietStart, e.target.value)}
                    className="w-full font-display text-[17px] font-bold text-[#242824] bg-transparent"
                  >
                    <option value="08:00 AM">08:00 AM</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                  </select>
                </div>
              </div>

              <div className="rounded-2xl bg-[#EFEEEB] border border-[#E5E4DE] p-4 flex items-center justify-between">
                <div>
                  <div className="text-[14px] font-semibold text-[#242824]">
                    Mute during calendar meetings
                  </div>
                  <div className="text-[12px] text-[#5E665E]">
                    Read busy times only; no event details stored.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={muteDuringMeetings}
                  onClick={() => setMuteDuringMeetings(!muteDuringMeetings)}
                  className={`w-12 h-7 rounded-full p-1 transition cursor-pointer ${
                    muteDuringMeetings ? "bg-[#365C4C]" : "bg-[#C2C7C2]"
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                      muteDuringMeetings ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4">
              <div>
                <h1 className="font-display text-[28px] font-bold leading-tight text-[#242824]">
                  Find your reminder rhythm
                </h1>
                <p className="text-[14px] text-[#5E665E] mt-1">
                  How often would you like a gentle reminder? Pause or change
                  this anytime.
                </p>
              </div>

              <div className="space-y-3" role="radiogroup" aria-label="Reminder frequency">
                {(
                  [
                    { mins: 60, sub: "A little more often" },
                    { mins: 90, sub: "A balanced workday rhythm" },
                    { mins: 120, sub: "More space between reminders" },
                  ] as const
                ).map((opt) => {
                  const active = reminderFrequency === opt.mins;
                  return (
                    <button
                      key={opt.mins}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setReminderFrequency(opt.mins)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition cursor-pointer ${
                        active
                          ? "bg-[#F0EEE8] border-[#365C4C]"
                          : "bg-white border-[#E5E4DE]"
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          active ? "border-[#365C4C]" : "border-[#A5ADB2]"
                        }`}
                      >
                        {active && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#365C4C]" />
                        )}
                      </span>
                      <div>
                        <div className="font-display text-[20px] font-semibold text-[#242824]">
                          Every {opt.mins} minutes
                        </div>
                        <div className="text-[13px] text-[#5E665E]">
                          {opt.sub}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#365C4C]">
                  Setup Summary · Final check
                </span>
                <h1 className="font-display text-[28px] font-bold text-[#242824]">
                  Your wellness rhythm
                </h1>
                <p className="text-[13px] text-[#5E665E]">
                  Your workday, your rhythm. Change these anytime.
                </p>
              </div>

              <div className="space-y-2.5">
                <SummaryRow
                  label="YOUR PRIORITIES"
                  value={`${focusAreas.length} focus areas selected`}
                  onEdit={() => setStep(3)}
                />
                <SummaryRow
                  label="ACTIVE DAYS"
                  value={`${activeDays.length} days active`}
                  onEdit={() => setStep(4)}
                />
                <SummaryRow
                  label="QUIET HOURS"
                  value={`${quietStart} – ${quietEnd}`}
                  onEdit={() => setStep(5)}
                />
                <SummaryRow
                  label="REMINDER FREQUENCY"
                  value={`Every ${reminderFrequency} minutes`}
                  onEdit={() => setStep(6)}
                />
              </div>

              <div className="rounded-2xl bg-[#DCE8DF] p-3.5 text-[12.5px] text-[#15422E] font-medium">
                Small moments, without the pressure. No streaks. No guilt.
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={next}
            className="w-full h-[52px] rounded-[12px] bg-[#365C4C] hover:bg-[#2B4A3D] text-white font-semibold text-[16px] cursor-pointer transition shadow-sm"
          >
            {step === 1
              ? "Get started"
              : step === 7
              ? "Continue to Sign In"
              : "Continue"}
          </button>
          <p className="text-center text-[12px] text-[#5E665E]">
            No account needed • Saved on this device
          </p>
        </div>
      </div>
    </NuveraShell>
  );
}

function PhilosophyCard({
  title,
  time,
  desc,
  bg,
}: {
  title: string;
  time: string;
  desc: string;
  bg: string;
}) {
  return (
    <div className={`rounded-2xl ${bg} border border-[#E5E4DE] p-3.5`}>
      <div className="flex items-center justify-between">
        <span className="font-display text-[16px] font-semibold text-[#242824]">
          {title}
        </span>
        <span className="text-[12px] font-semibold text-[#365C4C]">{time}</span>
      </div>
      <p className="text-[12.5px] text-[#5E665E] mt-1">{desc}</p>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit: () => void;
}) {
  return (
    <div className="rounded-2xl bg-white border border-[#E5E4DE] px-4 py-3 flex items-center justify-between">
      <div>
        <div className="text-[10.5px] font-bold text-[#5E665E] tracking-wider">
          {label}
        </div>
        <div className="text-[14px] font-semibold text-[#242824] mt-0.5">
          {value}
        </div>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="text-[12px] font-semibold text-[#365C4C] hover:underline cursor-pointer"
      >
        Edit
      </button>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F5F0]" />}>
      <OnboardingInner />
    </Suspense>
  );
}
