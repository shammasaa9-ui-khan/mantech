"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [checkingSetup, setCheckingSetup] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/auth/setup")
      .then((res) => res.json())
      .then((json) => {
        if (active && json.success) {
          setNeedsSetup(Boolean(json.needsSetup));
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setCheckingSetup(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (needsSetup) {
      if (password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    setIsLoading(true);
    try {
      const endpoint = needsSetup
        ? "/api/admin/auth/setup"
        : "/api/admin/auth/login";
      const payload = needsSetup
        ? { name, email, password }
        : { email, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        setError(json.message || "Authentication failed.");
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Unable to connect to server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#09090b] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl">
        {/* Left Brand Panel */}
        <div className="md:col-span-5 bg-[#09090b] p-8 sm:p-10 text-white flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10">
          <div>
            <Image
              src="/images/logo/logo-light.webp"
              alt="MANTECH Logo"
              width={150}
              height={42}
              className="h-9 w-auto object-contain"
              priority
            />

            <div className="mt-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#083C2F] px-3 py-1 text-[11px] font-bold text-white border border-[#00B2A9]/30">
                <ShieldCheck className="h-3.5 w-3.5 text-[#00B2A9]" />
                {needsSetup ? "One-Time Setup" : "Super Admin Portal"}
              </span>
              <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                MANTECH Control Center
              </h1>
              <p className="mt-2.5 text-xs text-zinc-400 leading-relaxed">
                {needsSetup
                  ? "Create your one-time Super Admin account. Once registered, public sign-up will be permanently locked."
                  : "Sign in to manage Projects, Assets, Statements, About Us, FAQs, Testimonials & Client Inquiries."}
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Public Website
            </Link>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 bg-white p-8 sm:p-10 flex flex-col justify-center">
          {checkingSetup ? (
            <div className="flex flex-col items-center justify-center py-16 text-xs text-slate-500 gap-3">
              <Loader2 className="h-6 w-6 animate-spin text-[#083C2F]" />
              <span>Checking portal security status...</span>
            </div>
          ) : (
            <>
              <div>
                <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight">
                  {needsSetup ? "Create Super Admin" : "Admin Sign In"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {needsSetup
                    ? "One-time Super Admin registration. This page will switch to Sign In only after setup."
                    : "Enter your administrator credentials to access the dashboard"}
                </p>
              </div>

              {error && (
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {needsSetup && (
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Super Admin Name"
                        className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-xs font-medium text-slate-950 placeholder:text-slate-400 focus:border-[#083C2F] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-xs font-medium text-slate-950 placeholder:text-slate-400 focus:border-[#083C2F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={
                        needsSetup ? "Minimum 8 characters" : "Enter your password"
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-11 text-xs font-medium text-slate-950 placeholder:text-slate-400 focus:border-[#083C2F] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-700"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {needsSetup && (
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1.5">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter your password"
                        className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-xs font-medium text-slate-950 placeholder:text-slate-400 focus:border-[#083C2F] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#083C2F] py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#0E7C6B] disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {needsSetup ? "Creating Account..." : "Signing in..."}
                    </>
                  ) : (
                    <>
                      {needsSetup
                        ? "Create Super Admin & Enter"
                        : "Sign In to Dashboard"}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
