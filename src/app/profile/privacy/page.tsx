"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";

export default function PrivacyPage() {
  const router = useRouter();
  const { privacy, updatePrivacy, resetAll, user, microPausesTaken, mindfulMinutes } =
    useNuvera();
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    const payload = JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        user,
        microPausesTaken,
        mindfulMinutes,
        privacy,
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nuvera-wellness-data.json";
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <NuveraShell
      activeTab="profile"
      showBottomNav={false}
      headerTitle="Privacy & Data"
      backHref="/profile"
    >
      <div className="px-5 pt-2 space-y-5">
        <div className="rounded-2xl bg-[#DCE8DF] border border-[#E5E4DE] p-4 space-y-1">
          <h1 className="font-display text-[20px] font-semibold text-[#29342C]">
            Your privacy matters
          </h1>
          <p className="text-[13px] text-[#5E665E]">
            Your information belongs to you. Choose what you share with Nuvera.
          </p>
        </div>

        {/* Permissions */}
        <section className="rounded-2xl bg-white border border-[#E5E4DE] divide-y divide-[#E5E4DE]">
          <PermissionRow
            title="Camera"
            desc="Used for optional AI posture guidance during guided activities."
            enabled={privacy.camera}
            onToggle={() => updatePrivacy({ camera: !privacy.camera })}
          />
          <PermissionRow
            title="Notifications"
            desc="Used to send gentle wellness reminders."
            enabled={privacy.notifications}
            onToggle={() =>
              updatePrivacy({ notifications: !privacy.notifications })
            }
          />
          <PermissionRow
            title="Calendar"
            desc="Can help Nuvera avoid interrupting scheduled meetings."
            enabled={privacy.calendar}
            onToggle={() => updatePrivacy({ calendar: !privacy.calendar })}
          />
        </section>

        {/* Camera data notice */}
        <section className="rounded-2xl bg-[#EFEEEB] border border-[#E5E4DE] p-4 space-y-1">
          <h2 className="font-display text-[14px] font-semibold text-[#29342C]">
            Camera data
          </h2>
          <p className="text-[12px] text-[#5E665E] leading-relaxed">
            Camera guidance is optional. Nuvera processes posture information
            locally wherever supported and does not record or upload video by
            default.
          </p>
        </section>

        {/* Download & Delete */}
        <section className="space-y-2.5">
          <button
            type="button"
            onClick={handleDownload}
            className="w-full h-12 rounded-xl bg-white border border-[#E5E4DE] text-[#242824] font-semibold text-[14px] cursor-pointer hover:bg-[#EFEEEB]"
          >
            {downloaded ? "Downloaded JSON ✓" : "Download your data"}
          </button>

          <button
            type="button"
            onClick={() => {
              resetAll();
              router.push("/onboarding?step=1");
            }}
            className="w-full h-12 rounded-xl bg-[#FEF3F2] border border-[#D92D20]/30 text-[#D92D20] font-semibold text-[14px] cursor-pointer hover:bg-[#FEE4E2]"
          >
            Delete my account &amp; reset local data
          </button>
        </section>

        <footer className="text-center text-[11px] text-[#5E665E] space-x-3 pt-1">
          <span>Privacy Policy</span>
          <span>•</span>
          <span>Terms of Service</span>
          <span>•</span>
          <span>Open-source licences</span>
        </footer>
      </div>
    </NuveraShell>
  );
}

function PermissionRow({
  title,
  desc,
  enabled,
  onToggle,
}: {
  title: string;
  desc: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="p-4 flex items-center justify-between gap-3">
      <div>
        <div className="text-[14px] font-semibold text-[#29342C]">{title}</div>
        <div className="text-[11.5px] text-[#5E665E] mt-0.5">{desc}</div>
        <div className="text-[11px] font-semibold text-[#365C4C] mt-1">
          {enabled ? "Connected" : "Not connected"}
        </div>
      </div>
      <button
        type="button"
        onClick={onToggle}
        className="px-3 py-1.5 rounded-lg bg-[#EFEEEB] text-[12px] font-semibold text-[#242824] hover:bg-[#DCE8DF] cursor-pointer shrink-0"
      >
        Manage
      </button>
    </div>
  );
}
