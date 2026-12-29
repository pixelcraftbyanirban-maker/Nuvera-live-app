"use client";

import React from "react";
import Link from "next/link";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";

export default function ReminderSchedulePage() {
  const { scheduleSlots, toggleScheduleSlot } = useNuvera();

  const dotColor = (cat: string) =>
    cat === "body"
      ? "bg-[#64856B] ring-[#64856B]/30"
      : cat === "eyes"
      ? "bg-[#A5744C] ring-[#A5744C]/30"
      : "bg-[#867197] ring-[#867197]/30";

  return (
    <NuveraShell
      activeTab="checkin"
      headerTitle="Your reminder schedule"
      backHref="/reminders"
    >
      <div className="px-4 pt-2 space-y-5">
        <p className="text-[13px] text-[#5E665E]">
          Tap any reminder slot to pause or re-enable it for today.
        </p>

        <div className="space-y-3">
          {scheduleSlots.map((slot, idx) => (
            <div key={slot.id} className="flex items-stretch gap-2.5">
              {/* Time column */}
              <div className="w-12 text-right pt-3 shrink-0">
                <div className="text-[13px] font-bold text-[#29342C] leading-none">
                  {slot.time}
                </div>
                <div className="text-[10px] font-semibold text-[#5E665E] mt-0.5">
                  {slot.period}
                </div>
              </div>

              {/* Timeline indicator */}
              <div className="flex flex-col items-center w-4 shrink-0">
                <div
                  className={`w-2.5 h-2.5 rounded-full mt-4 ring-4 ${dotColor(
                    slot.category
                  )}`}
                />
                {idx < scheduleSlots.length - 1 && (
                  <div className="w-px flex-1 bg-[#E5E4DE] mt-1" />
                )}
              </div>

              {/* Card */}
              <button
                type="button"
                onClick={() => toggleScheduleSlot(slot.id)}
                className={`flex-1 rounded-2xl border p-3.5 text-left flex items-center justify-between transition cursor-pointer ${
                  slot.enabled
                    ? "bg-[#DCE8DF] border-[#E5E4DE]"
                    : "bg-white/60 border-[#E5E4DE] opacity-60"
                }`}
              >
                <div>
                  <div className="text-[13px] font-bold capitalize text-[#29342C]">
                    {slot.category}
                  </div>
                  <div className="text-[12px] text-[#5E665E] mt-0.5">
                    {slot.prompt}
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#365C4C] shrink-0 ml-2">
                  {slot.enabled ? "Active" : "Paused"}
                </span>
              </button>
            </div>
          ))}
        </div>

        <Link
          href="/reminders/preview"
          className="w-full h-[50px] rounded-xl bg-[#365C4C] hover:bg-[#2B4A3D] text-white font-semibold text-[15px] flex items-center justify-center transition"
        >
          Preview Notification
        </Link>
      </div>
    </NuveraShell>
  );
}
