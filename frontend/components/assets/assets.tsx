"use client";

import React from "react";
import Image from "next/image";
import { assetsData, assetsHeaderData } from "@/data/home/assetsData";

export default function AssetsPageSection() {
  return (
    <section className="w-full bg-[#FAF3DF] text-[#083C2F] pt-28 sm:pt-32 pb-16 sm:pb-24 select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#083C2F]/70">
            {assetsHeaderData.tag}
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-black text-[#083C2F] tracking-tight">
            {assetsHeaderData.heading}
          </h1>
          {assetsHeaderData.subtitle && (
            <p className="mt-3 text-sm sm:text-base text-[#083C2F]/75 max-w-2xl mx-auto leading-relaxed">
              {assetsHeaderData.subtitle}
            </p>
          )}
        </div>

        {/* 2-Column Clean White Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {assetsData.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl border border-[#083C2F]/10 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Clean White Image Container */}
              <div className="relative w-full aspect-[16/10] bg-white p-6 sm:p-8 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Subtle Bottom Caption */}
              <div className="px-6 pb-5 pt-2 border-t border-[#083C2F]/10 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#083C2F]/60">
                    {item.category}
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-[#083C2F] mt-0.5">
                    {item.title}
                  </h2>
                </div>
                <span className="text-xs font-mono font-bold text-[#083C2F]/50 shrink-0">
                  {item.number}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
