"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";
import { PRACTICES } from "@/lib/nuvera-data";
import { ASSETS } from "@/lib/assets";

export default function PracticeIntroPage() {
  const { id } = useParams<{ id: string }>();
  const { privacy, updatePrivacy } = useNuvera();
  const practice = PRACTICES.find((p) => p.id === id) ?? PRACTICES[0];

  const heroImage =
    practice.category === "Mind"
      ? ASSETS.breathingScene
      : practice.category === "Eyes"
      ? ASSETS.pillarEyesImg
      : ASSETS.deskStretchScene;

  return (
    <NuveraShell
      activeTab="practices"
      showBottomNav={false}
      headerTitle={practice.category}
      backHref="/today"
    >
      <div className="px-4 pt-2 space-y-5 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="rounded-3xl overflow-hidden border border-[#E5E4DE] bg-[#DCE8DF]">
            <img
              src={heroImage}
              alt={practice.title}
              className="w-full h-48 object-cover"
            />
          </div>

          <div>
            <div className="text-[12px] font-semibold text-[#365C4C]">
              {practice.category} · {practice.durationLabel} · {practice.posture}
            </div>
            <h1 className="font-display text-[26px] font-bold text-[#242824] mt-1">
              {practice.title}
            </h1>
            <p className="text-[14px] text-[#5E665E] mt-1.5 leading-relaxed">
              {practice.shortDesc}
            </p>
          </div>

          {/* Steps overview */}
          <div className="rounded-2xl bg-white border border-[#E5E4DE] p-4 space-y-3">
            <h2 className="font-display text-[15px] font-semibold text-[#242824]">
              What we&apos;ll do ({practice.steps.length} gentle steps)
            </h2>
            <ol className="space-y-2.5">
              {practice.steps.map((st, idx) => (
                <li key={st.title} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#DCE8DF] text-[#15422E] text-[12px] font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="text-[13.5px] font-semibold text-[#242824]">
                      {st.title}
                    </div>
                    <div className="text-[12px] text-[#5E665E]">
                      {st.instruction}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Before you begin + Optional AI Camera */}
          <div className="rounded-2xl bg-[#EFEEEB] border border-[#E5E4DE] p-3.5 space-y-2.5">
            <div>
              <div className="text-[12px] font-bold text-[#242824]">
                Before you begin
              </div>
              <p className="text-[12px] text-[#5E665E]">
                No camera needed. Move gently. Stop if anything feels
                uncomfortable.
              </p>
            </div>
            <div className="pt-2 border-t border-[#E5E4DE] flex items-center justify-between gap-2">
              <div>
                <div className="text-[12.5px] font-semibold text-[#242824]">
                  Optional AI Posture Camera
                </div>
                <div className="text-[11px] text-[#5E665E]">
                  Processed locally on-device; no video uploaded.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={privacy.camera}
                onClick={() => updatePrivacy({ camera: !privacy.camera })}
                className={`w-11 h-6 rounded-full p-0.5 transition cursor-pointer shrink-0 ${
                  privacy.camera ? "bg-[#365C4C]" : "bg-[#C2C7C2]"
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                    privacy.camera ? "translate-x-5" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        <Link
          href={`/practice/${practice.id}/session?step=1`}
          className="w-full h-[52px] rounded-xl bg-[#365C4C] hover:bg-[#2B4A3D] text-white font-semibold text-[16px] flex items-center justify-center transition shadow-sm"
        >
          Start activity • {practice.durationLabel}
        </Link>
      </div>
    </NuveraShell>
  );
}
