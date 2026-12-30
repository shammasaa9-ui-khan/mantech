"use client";

import React from "react";
import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface DashboardCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  subtitle?: string;
  href?: string;
  colorScheme?: "blue" | "orange" | "green" | "red" | "teal" | "purple";
}

export default function DashboardCard({
  title,
  value,
  icon: Icon,
  subtitle = "View details",
  href = "#",
  colorScheme = "teal",
}: DashboardCardProps) {
  const styles = {
    teal: {
      iconBg: "bg-teal-50 text-teal-600 border-teal-100",
      bar: "bg-teal-500",
    },
    blue: {
      iconBg: "bg-blue-50 text-blue-600 border-blue-100",
      bar: "bg-blue-500",
    },
    orange: {
      iconBg: "bg-amber-50 text-amber-600 border-amber-100",
      bar: "bg-amber-500",
    },
    green: {
      iconBg: "bg-emerald-50 text-emerald-600 border-emerald-100",
      bar: "bg-emerald-500",
    },
    red: {
      iconBg: "bg-rose-50 text-rose-600 border-rose-100",
      bar: "bg-rose-500",
    },
    purple: {
      iconBg: "bg-[#00B2A9]/15 text-[#00B2A9] border-[#00B2A9]/30",
      bar: "bg-[#00B2A9]",
    },
  }[colorScheme];

  return (
    <Link
      href={href}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500/40 hover:shadow-md"
    >
      <div>
        {/* Top: Title & Icon Box */}
        <div className="flex items-start justify-between">
          <p className="text-xs font-semibold text-slate-500">{title}</p>
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${styles.iconBg} transition-transform group-hover:scale-105`}
          >
            <Icon className="h-5 w-5" />
          </div>
        </div>

        {/* Middle: Big Stat Number */}
        <div className="mt-3">
          <span className="text-3xl font-extrabold tracking-tight text-slate-900">
            {value}
          </span>
        </div>
      </div>

      {/* Bottom: Subtitle and Accent Line */}
      <div className="mt-4">
        <p className="text-xs font-medium text-slate-500 truncate">{subtitle}</p>
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-100">
          <div className={`h-full w-2/5 rounded-full ${styles.bar}`} />
        </div>
      </div>
    </Link>
  );
}
