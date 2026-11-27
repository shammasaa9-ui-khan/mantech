"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[640px] max-h-[1080px] overflow-hidden bg-[#FAF3DF] text-[#083C2F] select-none">
      
      {/* 1. TOP-LEFT CONTENT BLOCK (Slides in from the left side) */}
      <div className="absolute left-[6%] sm:left-[8%] lg:left-[10%] xl:left-[11%] top-[18%] sm:top-[20%] lg:top-[22%] z-30 max-w-sm sm:max-w-md lg:max-w-[460px] pointer-events-auto animate-slide-in-left">
        <p className="text-xs sm:text-sm font-normal tracking-wide text-[#083C2F]/80 mb-2 sm:mb-2.5">
          Horizontal Directional Drilling Company in Oman
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-medium text-[#083C2F] tracking-tight leading-[1.18] mb-4 sm:mb-5">
          Innovative Trenchless Solutions For Modern Infrastructure
        </h1>
        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center bg-[#083C2F] hover:bg-[#052920] text-white font-bold text-xs sm:text-sm tracking-wide px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl transition-all shadow-md hover:scale-103 active:scale-95 cursor-pointer whitespace-nowrap"
          >
            Free Quote
          </Link>
          <Link
            href="#projects"
            className="inline-flex items-center justify-center border border-[#083C2F]/40 bg-[#FAF3DF]/80 hover:bg-[#FAF3DF] text-[#083C2F] font-bold text-xs sm:text-sm tracking-wide px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl transition-all shadow-2xs hover:border-[#083C2F] hover:scale-103 active:scale-95 cursor-pointer whitespace-nowrap"
          >
            Our Solutions
          </Link>
        </div>
      </div>

      {/* 2. GIANT CONTINUOUS TEXT: MANTECH (Layered at z-10 behind the walking engineer, animated rising from bottom) */}
      <div className="absolute inset-x-0 top-[37%] bottom-[10%] z-10 flex items-end justify-center pointer-events-none select-none px-2 sm:px-4">
        <span
          className="text-[13vw] sm:text-[14vw] md:text-[14.8vw] lg:text-[15.5vw] font-extrabold text-[#083C2F] uppercase leading-none tracking-[0.03em] select-none whitespace-nowrap text-center drop-shadow-xs animate-rise-from-bottom"
        >
          MANTECH
        </span>
      </div>

      {/* 3. CENTRAL WALKING ENGINEER (Positioned in front of navbar with z-[60]) */}
      <div className="absolute top-[7%] -bottom-[3px] sm:-bottom-[4px] md:-bottom-[5px] left-1/2 -translate-x-1/2 z-[60] pointer-events-none flex items-end justify-center">
        <div className="relative h-full aspect-[1024/1535]">
          {/* Ambient Ground Shadow across feet */}
          <div className="absolute -bottom-1 sm:-bottom-1.5 left-1/2 -translate-x-1/2 w-[82%] h-6 sm:h-8 bg-black/35 rounded-[100%] blur-md pointer-events-none" />
          
          {/* Front Left Foot Ground Contact Shadow */}
          <div className="absolute -bottom-0.5 sm:-bottom-1 left-[20%] sm:left-[22%] w-[34%] h-4 sm:h-5 bg-black/65 rounded-[100%] blur-[3px] sm:blur-[4px] pointer-events-none" />
          
          {/* Rear Right Foot Stepping Shadow (Slightly diffused as heel lifts) */}
          <div className="absolute bottom-1 sm:bottom-1.5 right-[16%] sm:right-[18%] w-[32%] h-3.5 sm:h-4.5 bg-black/45 rounded-[100%] blur-[5px] sm:blur-[6px] pointer-events-none" />

          <Image
            src="/images/hero/final.png"
            alt="Mantech Infrastructure Engineer"
            fill
            priority
            sizes="(max-width: 768px) 60vw, 550px"
            className="object-contain object-bottom drop-shadow-[0_12px_22px_rgba(0,0,0,0.25)]"
          />
        </div>
      </div>

      {/* 4. RIGHT CONTENT BLOCK (Slides in from the right side) */}
      <div className="absolute right-[6%] sm:right-[8%] lg:right-[10%] xl:right-[11%] top-[18%] sm:top-[20%] lg:top-[22%] z-30 max-w-xs sm:max-w-sm lg:max-w-[420px] hidden md:flex flex-col items-start pointer-events-auto animate-slide-in-right">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-medium text-[#083C2F] tracking-tight leading-[1.18] mb-4 sm:mb-5">
          Oman&apos;s HDD<br />
          Experts – Precision<br />
          &amp; Efficiency
        </h2>
        <Link
          href="#contact"
          className="inline-flex items-center justify-center bg-[#083C2F] hover:bg-[#052920] text-white font-bold text-xs sm:text-sm tracking-wide px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl transition-all shadow-md hover:scale-103 active:scale-95 cursor-pointer whitespace-nowrap"
        >
          Free Quote
        </Link>
      </div>

    </section>
  );
}