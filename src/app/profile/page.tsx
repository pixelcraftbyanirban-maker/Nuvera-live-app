"use client";

import React from "react";
import Link from "next/link";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";
import { ASSETS } from "@/lib/assets";

export default function ProfilePage() {
  const { user, plus } = useNuvera();

  const settings = [
    {
      title: "Personal Information",
      sub: "Manage your profile details.",
      href: "/profile/personal",
    },
    {
      title: "Workday Preferences",
      sub: "Update your working hours and routine.",
      href: "/profile/preferences",
    },
    {
      title: "Reminder Settings",
      sub: "Manage when Nuvera checks in.",
      href: "/reminders",
    },
    {
      title: "Connected Devices",
      sub: "Manage your connected devices.",
      href: "/profile/preferences",
    },
    {
      title: "Privacy & Data",
      sub: "Control how your information is used.",
      href: "/profile/privacy",
    },
    {
      title: plus.active ? "Nuvera Plus Membership" : "Upgrade to Nuvera Plus",
      sub: plus.active
        ? `${plus.plan} Plan Active`
        : "Personalised routines & deeper insights.",
      href: plus.active ? "/plus/membership" : "/plus",
    },
    {
      title: "App Introduction Tour",
      sub: "Revisit onboarding preferences (Steps 1–7).",
      href: "/onboarding?step=1",
    },
  ];

  return (
    <NuveraShell activeTab="profile" showBrandHeader={false}>
      <div className="px-5 pt-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-[18px] font-semibold text-[#29342C] px-4 py-1.5 rounded-full bg-white border border-[#E5E4DE] shadow-xs">
            Your profile
          </h1>
          <Link
            href={plus.active ? "/plus/home" : "/plus"}
            className="px-3 py-1 rounded-full bg-[#DCE8DF] text-[#15422E] text-[12px] font-semibold"
          >
            {plus.active ? "Plus Active" : "Nuvera Plus"}
          </Link>
        </div>

        {/* Profile Information */}
        <section className="flex items-center gap-4">
          <img
            src={ASSETS.avatar}
            alt={user.name}
            className="w-[78px] h-[78px] rounded-full object-cover border-[2.4px] border-white shadow-sm shrink-0"
          />
          <div className="min-w-0">
            <h2 className="font-display text-[20px] font-semibold text-[#29342C] truncate">
              {user.name}
            </h2>
            <p className="text-[12px] text-[#5E665E] truncate">{user.email}</p>
            <Link
              href="/profile/personal"
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#254D3B] mt-2 hover:underline"
            >
              ✎ Edit profile
            </Link>
          </div>
        </section>

        {/* Your wellness journey */}
        <section className="space-y-2">
          <p className="text-[13px] text-[#5E665E]">
            Small moments of care, throughout your workday.
          </p>
          <h2 className="font-display text-[24px] font-semibold text-[#29342C]">
            Your wellness journey<span className="text-[#96AF94]">.</span>
          </h2>
          <div className="rounded-2xl bg-[#DCE8DF] border border-[#E5E4DE] p-4 space-y-3">
            <div>
              <div className="text-[11px] font-semibold text-[#5E7162]">
                A MOMENT FOR YOU
              </div>
              <div className="font-display text-[17px] font-semibold text-[#29342C]">
                Your wellness at a glance
              </div>
            </div>
            <div className="grid grid-cols-3 divide-x divide-[#E5E4DE] text-center pt-1">
              <PillarStat title="Body" bg="bg-[#EDF4E9]" />
              <PillarStat title="Eyes" bg="bg-[#FAF0E4]" />
              <PillarStat title="Mind" bg="bg-[#F1EDF5]" />
            </div>
          </div>
        </section>

        {/* Account settings */}
        <section className="space-y-2.5">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[11px] font-semibold text-[#5E7162]">
                ALL IN ONE PLACE
              </div>
              <h2 className="font-display text-[18px] font-semibold text-[#29342C]">
                Account settings
              </h2>
            </div>
            <span className="text-[11px] font-semibold text-[#5E665E]">
              YOUR ACCOUNT
            </span>
          </div>

          <div className="rounded-2xl bg-[#DCE8DF] border border-[#DCE8DF] divide-y divide-[#E5E4DE] overflow-hidden">
            {settings.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="flex items-center justify-between px-4 py-3.5 hover:bg-[#D0E9D5]/60 transition"
              >
                <div>
                  <div className="text-[13px] font-semibold text-[#29342C]">
                    {item.title}
                  </div>
                  <div className="text-[12px] text-[#5E665E]">{item.sub}</div>
                </div>
                <span className="text-[#5E665E]">›</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Sign Out */}
        <div className="space-y-2 pt-1 pb-4">
          <Link
            href="/auth?view=signout"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#5E665E] hover:text-[#242824]"
          >
            Sign Out
          </Link>
          <p className="text-[12px] text-[#5E665E]">Nuvera v1.0.0</p>
        </div>
      </div>
    </NuveraShell>
  );
}

function PillarStat({ title, bg }: { title: string; bg: string }) {
  return (
    <div className="flex flex-col items-center gap-1 px-2">
      <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center text-xs font-bold text-[#15422E]`}>
        ✓
      </div>
      <div className="text-[12px] font-semibold text-[#29342C]">{title}</div>
      <div className="text-[11px] font-semibold text-[#5E7162]">Active</div>
    </div>
  );
}
