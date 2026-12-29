"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ASSETS } from "@/lib/assets";
import { ALL_NUVERA_SCREENS } from "@/lib/nuvera-data";
import { useNuvera } from "@/context/NuveraContext";

export type NuveraTab = "today" | "practices" | "checkin" | "profile";

interface NuveraShellProps {
  children: React.ReactNode;
  activeTab?: NuveraTab;
  showBottomNav?: boolean;
  showBrandHeader?: boolean;
  backHref?: string;
  headerTitle?: string;
}

export function NuveraShell({
  children,
  activeTab = "today",
  showBottomNav = true,
  showBrandHeader = true,
  backHref,
  headerTitle,
}: NuveraShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { plus } = useNuvera();
  const [screenMapOpen, setScreenMapOpen] = useState(false);

  return (
    <div className="min-h-dvh w-full flex justify-center bg-[#E6E3DC]">
      {/* Desktop Screen Explorer Pill (outside 412px phone frame) */}
      <div className="hidden lg:flex fixed bottom-5 right-5 z-40 flex-col items-end gap-2">
        <button
          type="button"
          onClick={() => setScreenMapOpen((v) => !v)}
          className="px-3.5 py-2 rounded-full bg-[#15422E] text-white text-xs font-semibold shadow-lg hover:bg-[#1F4E46] transition cursor-pointer flex items-center gap-2"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-[#D0E9D5]" />
          {screenMapOpen ? "Close Screen Map" : "35 Nuvera Screens"}
        </button>

        {screenMapOpen && (
          <div className="w-80 max-h-[72vh] overflow-y-auto rounded-2xl bg-white border border-[#E5E4DE] shadow-2xl p-3">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E5E4DE]">
              <span className="text-xs font-bold text-[#242824] uppercase tracking-wider">
                Nuvera Screen Design (35)
              </span>
              <span className="text-[11px] text-[#5E665E]">Jump to screen</span>
            </div>
            <div className="space-y-1">
              {ALL_NUVERA_SCREENS.map((s) => (
                <Link
                  key={s.num}
                  href={s.route}
                  onClick={() => setScreenMapOpen(false)}
                  className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                    pathname === s.route.split("?")[0]
                      ? "bg-[#DCE8DF] text-[#15422E] font-semibold"
                      : "text-[#242824] hover:bg-[#F7F5F0]"
                  }`}
                >
                  <span className="truncate">
                    <span className="text-[#5E665E] mr-1.5">#{s.num}</span>
                    {s.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 412px Mobile Viewport */}
      <div className="relative w-full max-w-[412px] min-h-dvh flex flex-col bg-[#F7F5F0] shadow-xl sm:border-x sm:border-[#E5E4DE] overflow-x-hidden">
        {showBrandHeader && (
          <header className="sticky top-0 z-30 bg-[#F7F5F0]/95 backdrop-blur-sm px-4 pt-3 pb-2">
            {headerTitle ? (
              <div className="flex items-center justify-between h-12">
                <button
                  type="button"
                  onClick={() =>
                    backHref ? router.push(backHref) : router.back()
                  }
                  aria-label="Go back"
                  className="w-11 h-11 rounded-full bg-white border border-[#E5E4DE] flex items-center justify-center text-[#242824] hover:bg-[#EFEEEB] transition cursor-pointer shadow-xs"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m15 18-6-6 6-6"
                    />
                  </svg>
                </button>
                <span className="text-[16px] font-medium text-[#253A2E]">
                  {headerTitle}
                </span>
                <Link
                  href="/plus"
                  className="px-2.5 py-1 rounded-full bg-[#DCE8DF] text-[#15422E] text-[11px] font-semibold"
                >
                  {plus.active ? "Plus ✓" : "Plus"}
                </Link>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div className="space-y-1.5">
                  <Link href="/" className="inline-flex items-center gap-2">
                    <img
                      src={ASSETS.logoMark}
                      alt="Nuvera"
                      className="w-[46px] h-[28px] object-contain"
                    />
                    <span className="text-[22px] font-bold tracking-[-1.2px] text-[#365C4C]">
                      NUVERA
                    </span>
                  </Link>
                  <div>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D0E9D5] text-[#536A5A] text-[12px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#365C4C]" />
                      Tuesday, Oct 24 • Workday pacing
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <Link
                    href={plus.active ? "/plus/home" : "/plus"}
                    className="px-2.5 py-1 rounded-full bg-[#EFEEEB] border border-[#E5E4DE] text-[11px] font-semibold text-[#15422E] hover:bg-[#DCE8DF] transition"
                  >
                    {plus.active ? "Plus Active" : "Plus"}
                  </Link>
                  <Link
                    href="/profile"
                    aria-label="Account"
                    className="w-10 h-10 rounded-full bg-[#15422E] text-white flex items-center justify-center shadow-xs hover:bg-[#1F4E46] transition"
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6" />
                    </svg>
                  </Link>
                </div>
              </div>
            )}
          </header>
        )}

        <main
          className={`flex-1 flex flex-col ${
            showBottomNav ? "pb-24" : "pb-8"
          }`}
        >
          {children}
        </main>

        {showBottomNav && (
          <nav
            aria-label="Nuvera Navigation"
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[412px] z-30 px-3 pb-2.5 pt-2 bg-gradient-to-t from-[#F7F5F0] via-[#F7F5F0]/95 to-transparent"
          >
            <div className="bg-white border border-[#E5E4DE] rounded-2xl h-[68px] px-2 flex items-center justify-around shadow-sm">
              <NavItem
                href="/"
                label="Today"
                active={activeTab === "today"}
                icon={
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
                  </svg>
                }
              />
              <NavItem
                href="/today"
                label="Practices"
                active={activeTab === "practices"}
                icon={
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <circle cx="12" cy="12" r="4" />
                    <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                }
              />
              <NavItem
                href="/reminders"
                label="Check-in"
                active={activeTab === "checkin"}
                icon={
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                  </svg>
                }
              />
              <NavItem
                href="/profile"
                label="Profile"
                active={activeTab === "profile"}
                icon={
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <circle cx="12" cy="8" r="4" />
                    <path strokeLinecap="round" d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
                  </svg>
                }
              />
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}

function NavItem({
  href,
  label,
  active,
  icon,
}: {
  href: string;
  label: string;
  active: boolean;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex flex-col items-center justify-center gap-1 min-w-[70px] py-1.5 rounded-xl transition ${
        active
          ? "bg-[#DCE8DF] text-[#15422E] font-semibold"
          : "text-[#5E665E] hover:bg-[#F7F5F0]"
      }`}
    >
      {icon}
      <span className="text-[11px]">{label}</span>
    </Link>
  );
}
