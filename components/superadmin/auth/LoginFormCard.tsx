"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { DUMMY_SUPERADMIN_CREDENTIALS } from "@/lib/auth/dummy-credentials";

export default function LoginFormCard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleFillDemo = () => {
    setIdentifier(DUMMY_SUPERADMIN_CREDENTIALS.email);
    setPassword(DUMMY_SUPERADMIN_CREDENTIALS.password);
    setError("");
    setInfo("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (!identifier.trim() || !password) {
      setError("Please enter both email/mobile number and password.");
      return;
    }

    setIsLoading(true);

    try {
      if (activeTab === "signup") {
        const res = await fetch("/api/superadmin/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: "Super Admin",
            email: identifier.trim(),
            password,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          const msg = data.error || "Sign up failed.";
          setError(msg);
          toast.error(msg);
          setIsLoading(false);
          return;
        }
        const successMsg = "Account created in MongoDB! You can now log in.";
        setInfo(successMsg);
        toast.success(successMsg);
        setActiveTab("login");
        setIsLoading(false);
        return;
      }

      const res = await fetch("/api/superadmin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        const msg = data.error || "Invalid credentials.";
        setError(msg);
        toast.error(msg);
        setIsLoading(false);
        return;
      }

      if (typeof window !== "undefined") {
        sessionStorage.setItem("superadmin_auth", "true");
        sessionStorage.setItem(
          "superadmin_email",
          data.user?.email || identifier.trim()
        );
        sessionStorage.setItem("superadmin_role", data.user?.role || "SUPER_ADMIN");
        sessionStorage.setItem(
          "superadmin_is_subadmin",
          data.user?.isSubAdmin ? "true" : "false"
        );
        sessionStorage.setItem(
          "superadmin_permissions",
          JSON.stringify(data.user?.permissions || null)
        );
      }
      toast.success("Login successful! Redirecting to dashboard...");
      router.push("/superadmin/dashboard");
    } catch {
      const msg = "Network error. Please try again.";
      setError(msg);
      toast.error(msg);
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[440px] rounded-[28px] bg-white p-7 text-slate-900 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.45)] sm:p-9">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[26px]">
          Welcome Back <span className="inline-block">👋</span>
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Login to your ExamPrep Super Admin account
        </p>
      </div>

      {/* Segmented Toggle: Login | Sign Up */}
      <div className="mt-6 grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-50/70 p-1">
        <button
          type="button"
          onClick={() => {
            setActiveTab("login");
            setError("");
            setInfo("");
          }}
          className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all ${
            activeTab === "login"
              ? "bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] text-white shadow-md shadow-violet-500/25"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          Login
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab("signup");
            setError("");
            setInfo("");
          }}
          className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all ${
            activeTab === "signup"
              ? "bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] text-white shadow-md shadow-violet-500/25"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
            />
          </svg>
          Sign Up
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {/* Email or Mobile Number */}
        <div>
          <label
            htmlFor="identifier"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"
          >
            <svg
              className="h-4 w-4 text-slate-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Email or Mobile Number
          </label>
          <input
            id="identifier"
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="Enter your email or mobile number"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20"
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"
          >
            <svg
              className="h-4 w-4 text-slate-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-11 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
            >
              {showPassword ? (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Remember me & Forgot Password */}
        <div className="flex items-center justify-between text-xs">
          <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-600">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-violet-600 accent-violet-600"
            />
            Remember me
          </label>

          <button
            type="button"
            onClick={() =>
              setInfo(
                `Demo credentials: ${DUMMY_SUPERADMIN_CREDENTIALS.email} / ${DUMMY_SUPERADMIN_CREDENTIALS.password}`
              )
            }
            className="font-semibold text-violet-700 hover:text-violet-800"
          >
            Forgot Password?
          </button>
        </div>

        {/* Error / Info Messages */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}
        {info && (
          <div className="rounded-xl border border-violet-200 bg-violet-50 px-3.5 py-2.5 text-xs font-medium text-violet-800">
            {info}
          </div>
        )}

        {/* Primary Login Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:brightness-105 active:scale-[0.99] disabled:opacity-70"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
            />
          </svg>
          {isLoading
            ? "Signing in..."
            : activeTab === "login"
            ? "Login"
            : "Create Account"}
        </button>
      </form>

      {/* Divider */}
      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-medium text-slate-400">
          Or continue with
        </span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      {/* Social / OTP Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() =>
            setInfo("Google SSO is disabled in demo mode. Use demo credentials below.")
          }
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5.04c1.94 0 3.51.68 4.75 1.81l3.51-3.51C18.13 1.38 15.32.25 12 .25 7.36.25 3.37 2.9 1.38 6.77l4.08 3.17C6.44 6.99 8.99 5.04 12 5.04z"
            />
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.72 2.89c2.17-2 3.7-4.96 3.7-8.71z"
            />
            <path
              fill="#FBBC05"
              d="M5.46 14.06A7.12 7.12 0 015.08 12c0-.71.13-1.4.38-2.06L1.38 6.77A11.97 11.97 0 000 12c0 1.94.46 3.77 1.38 5.23l4.08-3.17z"
            />
            <path
              fill="#34A853"
              d="M12 23.75c3.24 0 5.95-1.08 7.93-2.91l-3.72-2.89c-1.08.72-2.45 1.16-4.21 1.16-3.01 0-5.56-1.95-6.54-4.9L1.38 17.38C3.37 21.1 7.36 23.75 12 23.75z"
            />
          </svg>
          Google
        </button>

        <button
          type="button"
          onClick={() =>
            setInfo(
              `Mobile OTP demo: use ${DUMMY_SUPERADMIN_CREDENTIALS.mobile} with password ${DUMMY_SUPERADMIN_CREDENTIALS.password}`
            )
          }
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <svg
            className="h-4 w-4 text-slate-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
            />
          </svg>
          Continue with Mobile (OTP)
        </button>
      </div>

      {/* Footer */}
      <p className="mt-5 text-center text-xs text-slate-500">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={() => setActiveTab("signup")}
          className="font-semibold text-violet-700 hover:underline"
        >
          Sign Up Now
        </button>
      </p>

      {/* Demo Credentials Helper */}
      <div className="mt-4 flex items-center justify-between rounded-xl border border-dashed border-violet-200 bg-violet-50/60 px-3.5 py-2 text-[11px] text-slate-600">
        <div>
          <span className="font-semibold text-violet-800">Demo:</span>{" "}
          <span>{DUMMY_SUPERADMIN_CREDENTIALS.email}</span> /{" "}
          <span className="font-mono font-semibold">
            {DUMMY_SUPERADMIN_CREDENTIALS.password}
          </span>
        </div>
        <button
          type="button"
          onClick={handleFillDemo}
          className="rounded-md bg-violet-600 px-2 py-1 text-[10px] font-semibold text-white transition hover:bg-violet-700"
        >
          Auto-fill
        </button>
      </div>
    </div>
  );
}
