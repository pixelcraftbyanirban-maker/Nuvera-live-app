"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";
import { ASSETS } from "@/lib/assets";

export default function PersonalInfoPage() {
  const router = useRouter();
  const { user, updateUser } = useNuvera();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [dob, setDob] = useState(user.dob);
  const [workplace, setWorkplace] = useState(user.workplace);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name, email, dob, workplace });
    setSaved(true);
    setTimeout(() => router.push("/profile"), 700);
  };

  return (
    <NuveraShell
      activeTab="profile"
      showBottomNav={false}
      headerTitle="Personal information"
      backHref="/profile"
    >
      <form onSubmit={handleSave} className="px-5 pt-2 space-y-5">
        <p className="text-[14px] text-[#5E665E]">
          Keep your profile up to date.
        </p>

        <div className="flex flex-col items-center gap-2">
          <img
            src={ASSETS.avatar}
            alt={name}
            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-sm"
          />
          <span className="text-[12px] font-semibold text-[#254D3B]">
            Change photo
          </span>
        </div>

        <div className="space-y-4">
          <div>
            <span className="text-[11px] font-semibold text-[#5E7162]">
              THE ESSENTIALS
            </span>
          </div>

          <div>
            <label htmlFor="p-name" className="block text-[13px] font-medium text-[#242824] mb-1">
              Full Name
            </label>
            <input
              id="p-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-12 px-3.5 rounded-xl bg-white border border-[#E5E4DE] text-[14px]"
            />
          </div>

          <div>
            <label htmlFor="p-email" className="block text-[13px] font-medium text-[#242824] mb-1">
              Email Address
            </label>
            <input
              id="p-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 px-3.5 rounded-xl bg-white border border-[#E5E4DE] text-[14px]"
            />
          </div>

          <div>
            <label htmlFor="p-dob" className="block text-[13px] font-medium text-[#242824] mb-1">
              Date Of Birth
            </label>
            <input
              id="p-dob"
              type="text"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              placeholder="DD/MM/YYYY"
              className="w-full h-12 px-3.5 rounded-xl bg-white border border-[#E5E4DE] text-[14px]"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label htmlFor="p-work" className="text-[13px] font-medium text-[#242824]">
                Workplace
              </label>
              <span className="text-[10px] font-bold text-[#5E665E]">
                OPTIONAL
              </span>
            </div>
            <input
              id="p-work"
              type="text"
              value={workplace}
              onChange={(e) => setWorkplace(e.target.value)}
              placeholder="Company or Organisation"
              className="w-full h-12 px-3.5 rounded-xl bg-white border border-[#E5E4DE] text-[14px]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full h-12 rounded-xl bg-[#365C4C] hover:bg-[#2B4A3D] text-white font-semibold text-[15px] cursor-pointer transition"
        >
          {saved ? "Saved ✓" : "Save Changes"}
        </button>
      </form>
    </NuveraShell>
  );
}
