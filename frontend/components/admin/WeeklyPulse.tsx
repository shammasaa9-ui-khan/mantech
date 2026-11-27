"use client";

import React from "react";
import { ChevronDown, BarChart3 } from "lucide-react";

export default function WeeklyPulse() {
  const days = [
    { day: "Mon", percent: 45 },
    { day: "Tue", percent: 62 },
    { day: "Wed", percent: 78 },
    { day: "Thu", percent: 70 },
    { day: "Fri", percent: 55 },
    { day: "Sat", percent: 30 },
    { day: "Sun", percent: 20 },
  ];

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
            <BarChart3 className="h-4 w-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">Weekly Portal Pulse</h3>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100"
        >
          <span>This Week</span>
          <ChevronDown className="h-3 w-3" />
        </button>
      </div>

      {/* Bar Chart Representation (SiteSetu style) */}
      <div className="mt-4 flex h-36 items-end justify-between gap-2 px-2 pt-4">
        {days.map((item) => (
          <div key={item.day} className="group flex flex-1 flex-col items-center gap-2">
            <span className="text-[10px] font-semibold text-slate-400 opacity-0 transition-opacity group-hover:opacity-100">
              {item.percent}%
            </span>
            <div className="relative w-full max-w-[28px] overflow-hidden rounded-t-md bg-slate-100 h-28 flex items-end">
              <div
                style={{ height: `${item.percent}%` }}
                className="w-full rounded-t-md bg-teal-600 transition-all duration-500 group-hover:bg-teal-500"
              />
            </div>
            <span className="text-[11px] font-semibold text-slate-500">
              {item.day}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
