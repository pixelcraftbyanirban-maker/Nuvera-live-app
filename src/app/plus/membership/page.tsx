"use client";

import React from "react";
import Link from "next/link";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";

export default function MembershipPage() {
  const { plus, cancelPlus } = useNuvera();

  return (
    <NuveraShell activeTab="profile" headerTitle="Membership" backHref="/profile">
      <div className="px-4 pt-2 space-y-5">
        <p className="text-[13px] text-[#5E665E]">
          Manage your Nuvera Plus subscription.
        </p>

        <section className="rounded-2xl bg-white border border-[#E5E4DE] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-[#15422E]">
              NUVERA PLUS
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                plus.active
                  ? "bg-[#D0E9D5] text-[#15422E]"
                  : "bg-[#EFEEEB] text-[#5E665E]"
              }`}
            >
              {plus.active ? "ACTIVE" : "FREE TIER"}
            </span>
          </div>

          <dl className="divide-y divide-[#E5E4DE] text-[13px]">
            <div className="py-2 flex justify-between">
              <dt className="text-[#5E665E]">Plan name</dt>
              <dd className="font-semibold text-[#242824]">
                Nuvera Plus — {plus.plan}
              </dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-[#5E665E]">Subscription price</dt>
              <dd className="font-semibold text-[#242824]">
                {plus.priceLabel}
              </dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-[#5E665E]">Billing frequency</dt>
              <dd className="font-semibold text-[#242824]">{plus.plan}</dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-[#5E665E]">Start date</dt>
              <dd className="font-semibold text-[#242824]">{plus.startDate}</dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-[#5E665E]">Next renewal date</dt>
              <dd className="font-semibold text-[#242824]">
                {plus.nextRenewalDate}
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl bg-white border border-[#E5E4DE] p-4 space-y-2">
          <h2 className="font-display text-[15px] font-semibold text-[#242824]">
            Billing details
          </h2>
          <dl className="divide-y divide-[#E5E4DE] text-[13px]">
            <div className="py-2 flex justify-between">
              <dt className="text-[#5E665E]">Payment method</dt>
              <dd className="font-semibold text-[#242824]">
                {plus.paymentMethod}
              </dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-[#5E665E]">Account / card</dt>
              <dd className="font-semibold text-[#242824]">
                •••• •••• •••• {plus.last4}
              </dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-[#5E665E]">Last payment</dt>
              <dd className="font-semibold text-[#242824]">
                {plus.startDate} ({plus.priceLabel.split(" /")[0]})
              </dd>
            </div>
          </dl>
        </section>

        <section className="space-y-2">
          <Link
            href="/plus"
            className="w-full h-11 rounded-xl bg-[#365C4C] text-white text-[14px] font-semibold flex items-center justify-center"
          >
            Change Plan
          </Link>
          {plus.active && (
            <button
              type="button"
              onClick={cancelPlus}
              className="w-full h-11 rounded-xl bg-[#FEF3F2] border border-[#D92D20]/30 text-[#D92D20] text-[13px] font-semibold cursor-pointer"
            >
              Cancel Renewal
            </button>
          )}
        </section>
      </div>
    </NuveraShell>
  );
}
