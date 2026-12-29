"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { NuveraShell } from "@/components/NuveraShell";
import { PlusSubscription, useNuvera } from "@/context/NuveraContext";

const METHODS: {
  id: PlusSubscription["paymentMethod"];
  sub: string;
}[] = [
  { id: "UPI", sub: "Pay via your preferred UPI app" },
  { id: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay" },
  { id: "Net Banking", sub: "Direct bank transfer" },
];

function CheckoutInner() {
  const router = useRouter();
  const params = useSearchParams();
  const planParam = params.get("plan") === "Monthly" ? "Monthly" : "Yearly";
  const { activatePlus } = useNuvera();

  const [paymentMethod, setPaymentMethod] =
    useState<PlusSubscription["paymentMethod"]>("UPI");
  const [agreed, setAgreed] = useState(true);

  const price = planParam === "Monthly" ? "₹199" : "₹1,999";
  const cycle = planParam === "Monthly" ? "month" : "year";

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    activatePlus(planParam, paymentMethod);
    router.push("/plus/unlocked");
  };

  return (
    <NuveraShell
      activeTab="profile"
      showBottomNav={false}
      headerTitle="Checkout"
      backHref="/plus"
    >
      <form onSubmit={handleCheckout} className="px-4 pt-2 space-y-5">
        <p className="text-[13px] text-[#5E665E]">
          Review your plan before continuing.
        </p>

        <section className="rounded-2xl bg-[#DCE8DF] border border-[#E5E4DE] p-4 flex items-center justify-between">
          <div>
            <span className="text-[10.5px] font-bold uppercase text-[#15422E]">
              NUVERA PLUS
            </span>
            <h1 className="font-display text-[17px] font-bold text-[#242824]">
              Nuvera Plus — {planParam}
            </h1>
            <p className="text-[12px] text-[#414943]">
              {planParam === "Yearly"
                ? "12 months • Billed annually"
                : "1 month • Billed monthly"}
            </p>
          </div>
          <div className="text-right">
            <div className="font-display text-[20px] font-bold text-[#15422E]">
              {price}
            </div>
            <Link
              href="/plus"
              className="text-[11px] font-semibold text-[#365C4C] underline"
            >
              Change plan
            </Link>
          </div>
        </section>

        {/* Order Summary */}
        <section className="rounded-2xl bg-white border border-[#E5E4DE] p-4 space-y-2">
          <h2 className="font-display text-[15px] font-semibold text-[#242824]">
            Order summary
          </h2>
          <dl className="divide-y divide-[#E5E4DE] text-[13px]">
            <div className="py-2 flex justify-between">
              <dt className="text-[#5E665E]">Subscription price</dt>
              <dd className="font-semibold text-[#242824]">{price}</dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-[#5E665E]">Taxes</dt>
              <dd className="font-semibold text-[#242824]">Included</dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="font-bold text-[#242824]">Total payable today</dt>
              <dd className="font-bold text-[#15422E]">{price}</dd>
            </div>
          </dl>
        </section>

        {/* Payment Method */}
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-semibold text-[#242824]">
              Payment method
            </h2>
            <span className="text-[11px] text-[#5E665E]">Select one</span>
          </div>
          <div className="space-y-2">
            {METHODS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPaymentMethod(m.id)}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                  paymentMethod === m.id
                    ? "bg-[#DCE8DF] border-[#365C4C]"
                    : "bg-white border-[#E5E4DE]"
                }`}
              >
                <div>
                  <div className="text-[14px] font-semibold text-[#242824]">
                    {m.id}
                  </div>
                  <div className="text-[12px] text-[#5E665E]">{m.sub}</div>
                </div>
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === m.id
                      ? "border-[#365C4C]"
                      : "border-[#A5ADB2]"
                  }`}
                >
                  {paymentMethod === m.id && (
                    <span className="w-2 h-2 rounded-full bg-[#365C4C]" />
                  )}
                </span>
              </button>
            ))}
          </div>
        </section>

        <div className="rounded-xl bg-[#EFEEEB] p-3 text-[11.5px] text-[#5E665E] leading-relaxed">
          Prototype checkout: no real charge will be made. You would be billed{" "}
          {price} per {cycle} until cancelled in Account Settings.
        </div>

        <label className="flex items-start gap-2.5 text-[12.5px] text-[#242824] cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 accent-[#365C4C]"
          />
          <span>I agree to the subscription terms and renewal conditions.</span>
        </label>

        <button
          type="submit"
          disabled={!agreed}
          className="w-full h-[52px] rounded-xl bg-[#365C4C] hover:bg-[#2B4A3D] disabled:opacity-50 text-white font-semibold text-[15px] cursor-pointer transition"
        >
          Activate Nuvera Plus ({price})
        </button>
      </form>
    </NuveraShell>
  );
}

export default function PlusCheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F5F0]" />}>
      <CheckoutInner />
    </Suspense>
  );
}
