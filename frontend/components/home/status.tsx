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
    <section className={`relative z-20 w-full ${bgColor} shadow-lg py-5 sm:py-6 lg:py-7 border-y border-[#FAF3DF]/15`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Responsive Grid with Vertical Divider Lines */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 divide-[#FAF3DF]/15">
          {items.map((item, index) => (
            <div
              key={item.id}
              className={`flex flex-col justify-center px-4 sm:px-6 py-2.5 sm:py-2 text-left ${
                index !== items.length - 1
                  ? "lg:border-r lg:border-[#FAF3DF]/20"
                  : ""
              }`}
            >
              {/* Bold Metric Number */}
              <span className="text-3xl sm:text-4xl lg:text-[38px] font-extrabold text-[#FAF3DF] tracking-tight drop-shadow-sm leading-tight">
                {item.value}
              </span>

              {/* Subtitle Metric Label */}
              <span className="text-xs sm:text-sm font-medium text-[#FAF3DF]/90 mt-1 leading-snug">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
