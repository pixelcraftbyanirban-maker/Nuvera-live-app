"use client";

import React from "react";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";

export default function PreferencesPage() {
  const { user, updateUser } = useNuvera();

  const modes: {
    mode: "Remote" | "Office" | "Hybrid";
    sub: string;
  }[] = [
    { mode: "Remote", sub: "I usually work at home." },
    { mode: "Office", sub: "I usually work from an office." },
    { mode: "Hybrid", sub: "A mix of home and office days." },
  ];

  return (
    <NuveraShell
      activeTab="profile"
      showBottomNav={false}
      headerTitle="Preferences"
      backHref="/profile"
    >
      <div className="px-5 pt-2 space-y-6">
        <section className="space-y-2.5">
          <div className="text-[11px] font-semibold text-[#586F5D]">
            WORKDAY ENVIRONMENT
          </div>
          <h1 className="font-display text-[20px] font-semibold text-[#29342C]">
            Where do you usually work?
          </h1>

          <div className="space-y-2.5">
            {modes.map((m) => {
              const active = user.workMode === m.mode;
              return (
                <button
                  key={m.mode}
                  type="button"
                  onClick={() => updateUser({ workMode: m.mode })}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl border text-left transition cursor-pointer ${
                    active
                      ? "bg-[#F0F2EC] border-[#365C4C]"
                      : "bg-white border-[#E5E4DE]"
                  }`}
                >
                  <div>
                    <div className="text-[13px] font-bold text-[#29342C]">
                      {m.mode}
                    </div>
                    <div className="text-[12px] text-[#5E665E]">{m.sub}</div>
                  </div>
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      active ? "border-[#365C4C]" : "border-[#D0D5D0]"
                    }`}
                  >
                    {active && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#365C4C]" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="space-y-2.5">
          <div className="text-[11px] font-semibold text-[#586F5D]">
            YOUR PREFERENCES
          </div>
          <h2 className="font-display text-[17px] font-semibold text-[#29342C]">
            App Language
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {["English", "हिन्दी", "Bengali"].map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => updateUser({ language: lang })}
                className={`py-2.5 rounded-xl border text-[13px] font-semibold cursor-pointer ${
                  user.language === lang
                    ? "bg-[#365C4C] text-white border-[#365C4C]"
                    : "bg-white text-[#242824] border-[#E5E4DE]"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </section>

        <section id="devices" className="rounded-2xl bg-white border border-[#E5E4DE] p-4 space-y-2">
          <h2 className="font-display text-[16px] font-semibold text-[#29342C]">
            Connected Devices
          </h2>
          <p className="text-[12.5px] text-[#5E665E]">
            Nuvera syncs gently across your browser and desktop session.
          </p>
          <div className="rounded-xl bg-[#DCE8DF] px-3 py-2 text-[12px] font-semibold text-[#15422E]">
            Current Browser Session • Active
          </div>
        </section>
      </div>
    </NuveraShell>
  );
}
