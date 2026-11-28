"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const [mobileSlide, setMobileSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMobileSlide((prev) => (prev === 0 ? 1 : 0));
    }, 2800);
    return () => clearInterval(timer);
  }, []);
  return (
    <>
      {/* ========================================================= */}
      {/* MOBILE HERO VIEW (Matches user design 100% on < md screens) */}
      {/* ========================================================= */}
      <section className="relative w-full bg-[#012016] overflow-hidden select-none md:hidden pt-[60px] sm:pt-[70px]">
        <div className="relative w-full max-w-[540px] mx-auto aspect-[941/1672] min-h-[580px]">
          {/* Background Graphic with Walking Engineer, Glowing MANTECH & Waves */}
          <Image
            src="/images/hero/man.png"
            alt="Innovative Trenchless Solutions for Modern Infrastructure - Mantech Oman"
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom select-none z-0"
          />

          {/* Foreground Sliding Text & CTA Button positioned nicely in the upper portion */}
          <div className="relative z-10 w-full pt-[105px] sm:pt-[120px] overflow-hidden">
            <div
              className="flex w-full transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{ transform: `translateX(-${mobileSlide * 100}%)` }}
            >
              {/* Slide 1 */}
              <div className="w-full shrink-0 px-6 sm:px-8">
                <div className="max-w-[90%] sm:max-w-[85%]">
                  <p className="text-xs sm:text-sm font-medium tracking-wide text-[#FAF3DF]/90 mb-2 drop-shadow-sm">
                    Horizontal Directional Drilling in Oman
                  </p>
                  <h1 className="text-[25px] sm:text-[30px] font-extrabold text-white tracking-tight leading-[1.18] mb-4 drop-shadow-md">
                    Innovative Trenchless Solutions for Modern Infrastructure.
                  </h1>
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-[#FAF3DF] text-[#083C2F] font-bold text-[11px] sm:text-xs px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full shadow-lg hover:scale-103 active:scale-95 transition-all duration-200 cursor-pointer pointer-events-auto"
                  >
                    <span>Free Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#083C2F]" />
                  </Link>
                </div>
              </div>

              {/* Slide 2 */}
              <div className="w-full shrink-0 px-6 sm:px-8">
                <div className="max-w-[90%] sm:max-w-[85%]">
                  <p className="text-xs sm:text-sm font-medium tracking-wide text-[#FAF3DF]/90 mb-2 drop-shadow-sm">
                    Horizontal Directional Drilling in Oman
                  </p>
                  <h2 className="text-[25px] sm:text-[30px] font-extrabold text-white tracking-tight leading-[1.18] mb-4 drop-shadow-md">
                    Oman&apos;s HDD Experts – Precision &amp; Efficiency
                  </h2>
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-[#FAF3DF] text-[#083C2F] font-bold text-[11px] sm:text-xs px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full shadow-lg hover:scale-103 active:scale-95 transition-all duration-200 cursor-pointer pointer-events-auto"
                  >
                    <span>Free Quote</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#083C2F]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Slide Indicators */}
            <div className="flex items-center gap-1.5 mt-4 px-6 sm:px-8">
              <button
                type="button"
                onClick={() => setMobileSlide(0)}
                aria-label="Slide 1"
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  mobileSlide === 0 ? "w-5 bg-white" : "w-1.5 bg-white/40"
                }`}
              />
              <button
                type="button"
                onClick={() => setMobileSlide(1)}
                aria-label="Slide 2"
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  mobileSlide === 1 ? "w-5 bg-white" : "w-1.5 bg-white/40"
                }`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* DESKTOP HERO VIEW (100% UNTOUCHED, exact current layout) */}
      {/* ========================================================= */}
      <section className="relative w-full h-screen min-h-[640px] max-h-[1080px] overflow-hidden bg-[#FAF3DF] text-[#083C2F] select-none hidden md:block">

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
    </>
  );
}