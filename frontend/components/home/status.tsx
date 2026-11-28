"use client";

import React from "react";
import { statusData, StatusItem } from "@/data/home/statusData";

interface StatusProps {
  items?: StatusItem[];
  bgColor?: string;
}

export default function Status({
  items = statusData,
  bgColor = "bg-[#083C2F]", // Brand Dark Green
}: StatusProps) {
  return (
    <section className={`relative z-20 w-full ${bgColor} shadow-lg py-6 sm:py-8 lg:py-9 border-y border-[#FAF3DF]/15`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Responsive Grid with Individual Box Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-4.5">
          {items.map((item) => (
            <div
              key={item.id}
              className="group relative bg-[#FAF3DF]/[0.06] hover:bg-[#FAF3DF]/[0.10] border border-[#FAF3DF]/15 hover:border-[#FAF3DF]/35 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 lg:p-5 flex flex-col justify-center text-left transition-all duration-300 shadow-sm hover:-translate-y-0.5"
            >
              {/* Bold Metric Number */}
              <span className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold text-[#FAF3DF] tracking-tight drop-shadow-sm leading-tight">
                {item.value}
              </span>

              {/* Subtitle Metric Label */}
              <span className="text-xs sm:text-[13px] font-medium text-[#FAF3DF]/85 mt-1.5 leading-snug">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
