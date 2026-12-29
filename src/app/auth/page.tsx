"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { NuveraShell } from "@/components/NuveraShell";
import { useNuvera } from "@/context/NuveraContext";
import { ASSETS } from "@/lib/assets";

type AuthView =
  | "login"
  | "register"
  | "forgot"
  | "verify"
  | "reset"
  | "recovery-sent"
  | "signout";

function AuthInner() {
  const router = useRouter();
  const params = useSearchParams();
  const initialView = (params.get("view") as AuthView) || "login";
  const [view, setView] = useState<AuthView>(initialView);

  const { user, updateUser, signOut } = useNuvera();
  const [email, setEmail] = useState(user.email || "anirban@example.com");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ email, loggedIn: true });
    router.push("/");
  };

  return (
    <NuveraShell showBottomNav={false} showBrandHeader={false}>
      <div className="min-h-dvh px-5 py-8 flex flex-col justify-between bg-[#F7F5F0]">
        {/* Brand Top */}
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2">
            <img
              src={ASSETS.logoMark}
              alt="Nuvera"
              className="w-10 h-6 object-contain"
            />
            <span className="font-bold text-[20px] tracking-tight text-[#365C4C]">
              NUVERA
            </span>
          </Link>
          <Link
            href="/"
            className="text-[12px] font-semibold text-[#365C4C] hover:underline"
          >
            Back to Today
          </Link>
        </div>

        {/* Auth Views */}
        <div className="my-6 rounded-3xl bg-white border border-[#E5E4DE] p-6 shadow-sm space-y-5">
          {view === "login" && (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <h1 className="font-display text-[26px] font-bold text-[#242824]">
                  Welcome back
                </h1>
                <p className="text-[13px] text-[#5E665E] mt-1">
                  Sign in to your calm workday space.
                </p>
              </div>

              <div>
                <label htmlFor="nuvera-email" className="block text-[13px] font-semibold text-[#242824] mb-1">
                  Email
                </label>
                <input
                  id="nuvera-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-12 px-3.5 rounded-xl border border-[#E5E4DE] bg-[#F7F5F0] text-[14px]"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <label htmlFor="nuvera-pwd" className="text-[13px] font-semibold text-[#242824]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setView("forgot")}
                    className="text-[12px] font-semibold text-[#365C4C] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="nuvera-pwd"
                    type={showPwd ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full h-12 px-3.5 pr-12 rounded-xl border border-[#E5E4DE] bg-[#F7F5F0] text-[14px]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-[#5E665E] cursor-pointer"
                  >
                    {showPwd ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#365C4C] hover:bg-[#2B4A3D] text-white font-semibold text-[15px] cursor-pointer transition"
              >
                Sign In
              </button>

              <div className="text-center text-[13px] text-[#5E665E]">
                New to Nuvera?{" "}
                <button
                  type="button"
                  onClick={() => setView("register")}
                  className="font-semibold text-[#365C4C] hover:underline cursor-pointer"
                >
                  Create account
                </button>
              </div>
            </form>
          )}

          {view === "register" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setView("verify");
              }}
              className="space-y-4"
            >
              <div>
                <span className="text-[11px] font-bold uppercase text-[#365C4C]">
                  Begin unhurried
                </span>
                <h1 className="font-display text-[24px] font-bold text-[#242824]">
                  Create your account
                </h1>
                <p className="text-[13px] text-[#5E665E] mt-1">
                  A little space for your wellbeing, whenever you need it.
                </p>
              </div>

              <input
                type="email"
                aria-label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full h-12 px-3.5 rounded-xl border border-[#E5E4DE] bg-[#F7F5F0] text-[14px]"
              />
              <input
                type="password"
                aria-label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full h-12 px-3.5 rounded-xl border border-[#E5E4DE] bg-[#F7F5F0] text-[14px]"
              />
              <input
                type="password"
                aria-label="Confirm password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Re-enter your password"
                className="w-full h-12 px-3.5 rounded-xl border border-[#E5E4DE] bg-[#F7F5F0] text-[14px]"
              />

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#365C4C] text-white font-semibold text-[15px] cursor-pointer"
              >
                Create Account
              </button>

              <div className="text-center text-[13px] text-[#5E665E]">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setView("login")}
                  className="font-semibold text-[#365C4C] hover:underline cursor-pointer"
                >
                  Log in
                </button>
              </div>
            </form>
          )}

          {view === "forgot" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setView("recovery-sent");
              }}
              className="space-y-4"
            >
              <h1 className="font-display text-[24px] font-bold text-[#242824]">
                Forgot your password?
              </h1>
              <p className="text-[13px] text-[#5E665E]">
                Enter your account email and we will send a gentle recovery
                link.
              </p>
              <input
                type="email"
                aria-label="Recovery email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 px-3.5 rounded-xl border border-[#E5E4DE] bg-[#F7F5F0] text-[14px]"
              />
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#365C4C] text-white font-semibold text-[15px] cursor-pointer"
              >
                Send Reset Link
              </button>
              <button
                type="button"
                onClick={() => setView("login")}
                className="w-full text-center text-[13px] font-semibold text-[#365C4C] cursor-pointer"
              >
                Back to login
              </button>
            </form>
          )}

          {(view === "verify" || view === "recovery-sent") && (
            <div className="space-y-4 text-center">
              <span className="inline-block text-[11px] font-bold uppercase text-[#365C4C] bg-[#DCE8DF] px-3 py-1 rounded-full">
                {view === "verify" ? "Account Setup · Step 2 of 2" : "RESET LINK SENT"}
              </span>
              <h1 className="font-display text-[24px] font-bold text-[#242824]">
                Check your email
              </h1>
              <p className="text-[13px] text-[#5E665E]">
                {view === "verify"
                  ? "We’ve sent a verification link to activate your account."
                  : "If this email has an account, a reset link is on its way."}
              </p>
              <div className="rounded-xl bg-[#F7F5F0] border border-[#E5E4DE] p-3 text-[13px] font-semibold text-[#242824]">
                {email} · <span className="text-[#365C4C]">Pending</span>
              </div>
              {view === "recovery-sent" && (
                <button
                  type="button"
                  onClick={() => setView("reset")}
                  className="w-full h-11 rounded-xl bg-[#DCE8DF] text-[#15422E] text-[13px] font-semibold cursor-pointer"
                >
                  Open Password Update Preview
                </button>
              )}
              <button
                type="button"
                onClick={() => setView("login")}
                className="w-full h-11 rounded-xl bg-[#365C4C] text-white text-[14px] font-semibold cursor-pointer"
              >
                Back to sign in
              </button>
            </div>
          )}

          {view === "reset" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setView("login");
              }}
              className="space-y-4"
            >
              <h1 className="font-display text-[24px] font-bold text-[#242824]">
                Create a new password
              </h1>
              <p className="text-[13px] text-[#5E665E]">
                Choose a new password for your account to regain access
                peacefully.
              </p>
              <input
                type="password"
                placeholder="At least 8 characters"
                className="w-full h-12 px-3.5 rounded-xl border border-[#E5E4DE] bg-[#F7F5F0] text-[14px]"
              />
              <input
                type="password"
                placeholder="Re-enter your new password"
                className="w-full h-12 px-3.5 rounded-xl border border-[#E5E4DE] bg-[#F7F5F0] text-[14px]"
              />
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#365C4C] text-white font-semibold text-[15px] cursor-pointer"
              >
                Update Password
              </button>
            </form>
          )}

          {view === "signout" && (
            <div className="space-y-4 text-center">
              <h1 className="font-display text-[24px] font-bold text-[#242824]">
                Log out?
              </h1>
              <p className="text-[13px] text-[#5E665E]">
                You’ll be signed out of this account. You can sign in again
                whenever you’re ready.
              </p>
              <button
                type="button"
                onClick={() => {
                  signOut();
                  setView("login");
                }}
                className="w-full h-12 rounded-xl bg-[#365C4C] text-white font-semibold text-[14px] cursor-pointer"
              >
                Confirm Sign Out
              </button>
              <Link
                href="/profile"
                className="block w-full py-2.5 rounded-xl border border-[#E5E4DE] text-[13px] font-semibold text-[#242824]"
              >
                Stay Signed In
              </Link>
            </div>
          )}
        </div>

        {/* Help, Not Duty Footer */}
        <div className="text-center space-y-1">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[#5E665E]">
            HELP, NOT DUTY
          </p>
          <p className="text-[12px] text-[#5E665E]">
            Your wellness journey is personal. Your account stays yours.
          </p>
        </div>
      </div>
    </NuveraShell>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F5F0]" />}>
      <AuthInner />
    </Suspense>
  );
}
