"use client";

import React from "react";
import Link from "next/link";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";
import { ASSETS } from "@/lib/assets";

export default function ReminderPreviewPage() {
  const { snoozedMinutes, snoozeReminder } = useNuvera();

  return (
    <NuveraShell
      activeTab="checkin"
      headerTitle="Wellness, wherever"
      backHref="/reminders/schedule"
    >
      <div className="px-4 pt-3 space-y-6 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="text-center space-y-1">
            <h1 className="font-display text-[24px] font-bold text-[#242824]">
              Make reminders work around you
            </h1>
            <p className="text-[13px] text-[#5E665E]">
              Gentle nudges arrive quietly without interrupting deep focus.
            </p>
          </div>

          {/* Lock-screen / Notification Card Preview */}
          <div className="rounded-3xl bg-[#242824] text-white p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between text-[12px] text-white/75">
              <div className="flex items-center gap-2">
                <img
                  src={ASSETS.logoMark}
                  alt="Nuvera"
                  className="w-5 h-3.5 brightness-200 invert"
                />
                <span className="font-bold tracking-wider">NUVERA</span>
              </div>
              <span>now</span>
            </div>

            <div className="space-y-1">
              <div className="font-display text-[18px] font-semibold">
                Time for a 3-minute posture pause
              </div>
              <p className="text-[13px] text-white/80">
                Your shoulders have been steady for 90 minutes. Want to soften
                them gently?
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => snoozeReminder(15)}
                className="h-11 rounded-xl bg-white/15 hover:bg-white/25 text-white text-[13px] font-semibold cursor-pointer transition"
              >
                {snoozedMinutes ? `Snoozed (${snoozedMinutes}m)` : "Snooze 15 min"}
              </button>
              <Link
                href="/practice/neck-shoulder-release"
                className="h-11 rounded-xl bg-[#D0E9D5] hover:bg-[#c2dec7] text-[#15422E] text-[13px] font-semibold flex items-center justify-center transition"
              >
                Start Pause
              </Link>
            </div>
          </div>

          {snoozedMinutes && (
            <div className="rounded-xl bg-[#DCE8DF] p-3 text-center text-[12.5px] font-medium text-[#15422E]">
              Reminder snoozed for {snoozedMinutes} minutes. We&apos;ll check
              back gently later.
            </div>
          )}
        </div>

        <Link
          href="/today"
          className="w-full h-[50px] rounded-xl bg-[#365C4C] hover:bg-[#2B4A3D] text-white font-semibold text-[15px] flex items-center justify-center transition"
        >
          Go to Practices
        </Link>
      </div>
    </NuveraShell>
  );
}
