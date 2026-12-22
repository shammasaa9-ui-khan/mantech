"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, ArrowLeft, Calendar, Building2, ChevronDown } from "lucide-react";

interface HeaderProps {
  onToggleSidebar: () => void;
  title?: string;
  subtitle?: string;
}

export default function Header({
  onToggleSidebar,
  title,
  subtitle,
}: HeaderProps) {
  const [currentDate, setCurrentDate] = useState<string>("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentDate(
        new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-xs sm:px-6 lg:px-8">
      {/* Left: Mobile Toggle & Welcome Message */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-6 w-6" />
        </button>

        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            {title || "Welcome back, Admin"}
          </h1>
          <p className="hidden text-xs text-slate-500 sm:block">
            {subtitle || (
              <>
                Here&apos;s what&apos;s happening across MANTECH website &amp; operations.
              </>
            )}
          </p>
        </div>
      </div>

      {/* Right: Selectors & Back to Website */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Project Context Pill (SiteSetu style) */}
        <div className="hidden md:flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-xs text-slate-700 shadow-2xs">
          <Building2 className="h-4 w-4 text-teal-600" />
          <div className="text-left">
            <span className="block font-bold text-slate-900 leading-tight">MANTECH Official</span>
            <span className="block text-[10px] text-slate-500 leading-tight">Public Portal</span>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-slate-400 ml-1" />
        </div>

        {/* Date Pill (SiteSetu style) */}
        <div className="hidden sm:flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs min-w-[110px] justify-center">
          <Calendar className="h-3.5 w-3.5 text-slate-500" />
          <span>{currentDate || "Today"}</span>
        </div>

        {/* Back to Website Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-teal-600/30 bg-teal-50 px-3.5 py-2 text-xs font-bold text-teal-700 shadow-2xs transition-all hover:bg-teal-600 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Website</span>
        </Link>
      </div>
    </header>
  );
}
