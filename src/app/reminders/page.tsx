"use client";

import React from "react";
import Link from "next/link";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";

export default function RemindersPage() {
  const {
    remindersEnabled,
    setRemindersEnabled,
    reminderStart,
    reminderEnd,
    setReminderWindow,
  } = useNuvera();

  return (
    <NuveraShell activeTab="checkin">
      <div className="px-4 pt-2 space-y-5">
        <div className="space-y-1">
          <span className="text-[11px] font-bold tracking-wider text-[#586F5D]">
            A LITTLE SPACE FOR YOU
          </span>
          <h1 className="font-display text-[28px] font-semibold text-[#263A2C]">
            Make time for yourself<span className="text-[#96AF94]">.</span>
          </h1>
          <p className="text-[14px] text-[#5E665E]">
            Choose gentle reminders that fit your workday.
          </p>
        </div>

        {/* Wellness reminders card */}
        <section className="rounded-[16px] bg-[#EFEEEB] border border-[#E8EBE4] p-4 space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[17px] font-semibold text-[#242824]">
                Wellness reminders
              </h2>
              <p className="text-[12px] text-[#5E665E]">
                Get occasional reminders to take a short reset.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={remindersEnabled}
              onClick={() => setRemindersEnabled(!remindersEnabled)}
              className={`w-12 h-7 rounded-full p-1 transition cursor-pointer shrink-0 ${
                remindersEnabled ? "bg-[#365C4C]" : "bg-[#C2C7C2]"
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                  remindersEnabled ? "translate-x-5" : ""
                }`}
              />
            </button>
          </div>

          <div className="pt-2 border-t border-[#E5E4DE] flex items-center gap-2 text-[12px] font-semibold text-[#66736A]">
            <span
              className={`w-2 h-2 rounded-full ${
                remindersEnabled ? "bg-[#6D9E78]" : "bg-[#9CA3AF]"
              }`}
            />
            <span>
              {remindersEnabled ? "Reminders are on" : "Reminders paused"}
            </span>
            <span className="text-[#ACB4AA]">·</span>
            <span>A little nudge, when you need it</span>
          </div>
        </section>

        {/* When should we remind you? */}
        <section className="space-y-3">
          <h2 className="font-display text-[18px] font-semibold text-[#2C3B30]">
            When should we remind you?
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#EFEEEB] border border-[#E5E4DE] p-3">
              <label
                htmlFor="rem-start"
                className="block text-[11px] font-semibold text-[#637166]"
              >
                START
              </label>
              <select
                id="rem-start"
                value={reminderStart}
                onChange={(e) => setReminderWindow(e.target.value, reminderEnd)}
                className="w-full mt-1 font-semibold text-[16px] text-[#304337] bg-transparent"
              >
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
              </select>
            </div>
            <div className="rounded-xl bg-[#EFEEEB] border border-[#E5E4DE] p-3">
              <label
                htmlFor="rem-end"
                className="block text-[11px] font-semibold text-[#637166]"
              >
                END
              </label>
              <select
                id="rem-end"
                value={reminderEnd}
                onChange={(e) =>
                  setReminderWindow(reminderStart, e.target.value)
                }
                className="w-full mt-1 font-semibold text-[16px] text-[#304337] bg-transparent"
              >
                <option value="05:00 PM">05:00 PM</option>
                <option value="06:00 PM">06:00 PM</option>
                <option value="07:00 PM">07:00 PM</option>
              </select>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="space-y-2.5 pt-1">
          <Link
            href="/reminders/schedule"
            className="w-full h-[50px] rounded-xl bg-[#365C4C] hover:bg-[#2B4A3D] text-white font-semibold text-[15px] flex items-center justify-center transition shadow-xs"
          >
            View Reminder Schedule →
          </Link>
          <Link
            href="/reminders/preview"
            className="w-full h-[46px] rounded-xl bg-white border border-[#E5E4DE] text-[#242824] font-semibold text-[14px] flex items-center justify-center hover:bg-[#EFEEEB]"
          >
            Preview Notification Banner
          </Link>
        </div>
      </div>
    </NuveraShell>
  );
}
