"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { aboutData, AboutData } from "@/data/home/aboutData";

interface AboutProps {
  data?: AboutData;
}

const heroSlides = [
  {
    src: "/images/hero/hero1.png",
    alt: "HDD Pipeline Construction 1",
    tag: "Trenchless Drilling",
  },
  {
    src: "/images/hero/hero2.png",
    alt: "HDD Pipeline Construction 2",
    tag: "Underground Infrastructure",
  },
  {
    src: "/images/hero/hero3.png",
    alt: "HDD Pipeline Construction 3",
    tag: "Heavy Equipment & Precision",
  },
];

export default function About({ data = aboutData }: AboutProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [isPaused]);

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section
      id="about"
      className="relative w-full bg-[#083C2F] text-[#FAF3DF] pt-6 pb-16 sm:pb-20 lg:pb-24 overflow-hidden"
    >
      {/* Atmospheric background highlights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FAF3DF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Mobile-Only Heading (Shown 1st on mobile, hidden on desktop) */}
        <div className="lg:hidden mb-6">
          {/* Tagline / Subtitle with Accent Underline */}
          <div className="inline-block mb-3">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#FAF3DF]/80">
              {data.tag}
            </span>
            <div className="w-10 h-0.5 bg-[#FAF3DF] rounded-full mt-1.5 shadow-sm shadow-[#FAF3DF]/30" />
          </div>

          {/* Main Headline */}
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#FAF3DF] leading-[1.18] drop-shadow-sm">
            {data.titlePrimary}{" "}
            <span className="text-amber-300 inline-block drop-shadow-sm">
              {data.highlightYear}
            </span>{" "}
            {data.titleSecondary}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* 3. Text Content (Shown 3rd on mobile with order-2, Left Column on desktop with lg:order-1) */}
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col justify-center">
            {/* Desktop-Only Tagline & Headline (Hidden on mobile as it's shown 1st above) */}
            <div className="hidden lg:block">
              {/* Tagline / Subtitle with Accent Underline */}
              <div className="inline-block mb-3">
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#FAF3DF]/80">
                  {data.tag}
                </span>
                <div className="w-10 h-0.5 bg-[#FAF3DF] rounded-full mt-1.5 shadow-sm shadow-[#FAF3DF]/30" />
              </div>

              {/* Main Headline */}
              <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-black tracking-tight text-[#FAF3DF] leading-[1.18] drop-shadow-sm">
                {data.titlePrimary}{" "}
                <span className="text-amber-300 inline-block drop-shadow-sm">
                  {data.highlightYear}
                </span>{" "}
                {data.titleSecondary}
              </h2>
            </div>

            {/* Paragraphs */}
            <div className="mt-4 space-y-3.5 text-[#FAF3DF]/85 text-sm sm:text-base leading-relaxed font-normal">
              {data.paragraphs.map((p, idx) => (
                <p key={idx} className="text-justify sm:text-left">
                  {p}
                </p>
              ))}
            </div>

            {/* Feature Bullets / Mini Badges */}
            <div className="mt-6 pt-5 border-t border-[#FAF3DF]/15 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2.5 bg-[#FAF3DF]/10 border border-[#FAF3DF]/20 rounded-xl px-3 py-2">
                <CheckCircle2 className="w-4 h-4 text-[#FAF3DF] shrink-0" />
                <span className="text-xs font-bold text-[#FAF3DF]">
                  Trenchless HDD
                </span>
              </div>
              <div className="flex items-center gap-2.5 bg-[#FAF3DF]/10 border border-[#FAF3DF]/20 rounded-xl px-3 py-2">
                <CheckCircle2 className="w-4 h-4 text-[#FAF3DF] shrink-0" />
                <span className="text-xs font-bold text-[#FAF3DF]">
                  Minimal Disruption
                </span>
              </div>
              <div className="flex items-center gap-2.5 bg-[#FAF3DF]/10 border border-[#FAF3DF]/20 rounded-xl px-3 py-2">
                <CheckCircle2 className="w-4 h-4 text-[#FAF3DF] shrink-0" />
                <span className="text-xs font-bold text-[#FAF3DF]">
                  Eco-Friendly
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-7">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#FAF3DF] hover:bg-white text-[#083C2F] font-black px-6 py-3 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 shadow-lg shadow-black/20 hover:scale-103 cursor-pointer"
              >
                <span>CONSULT OUR EXPERTS</span>
                <ArrowRight className="w-4 h-4 text-[#083C2F]" />
              </Link>
            </div>
          </div>

          {/* 2. Hero Image Slider Box (Shown 2nd on mobile with order-1, Right Column on desktop with lg:order-2) */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative flex justify-center lg:justify-end items-center w-full">
            {/* Ambient Back Glow */}
            <div className="absolute -inset-3 bg-gradient-to-tr from-amber-400/25 via-[#FAF3DF]/15 to-emerald-500/25 rounded-[36px] blur-2xl opacity-75 pointer-events-none" />

            {/* Slider Frame */}
            <div
              className="relative w-full max-w-[620px] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[16/11] rounded-[32px] overflow-hidden border-2 border-[#FAF3DF]/25 shadow-2xl shadow-black/55 bg-[#062F25] group select-none"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Slides */}
              {heroSlides.map((slide, index) => {
                const isActive = index === currentSlide;
                return (
                  <div
                    key={slide.src}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      isActive
                        ? "opacity-100 scale-100 pointer-events-auto"
                        : "opacity-0 scale-105 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 620px"
                      priority={index === 0}
                      className="object-cover object-center"
                    />

                    {/* Gradient Overlay for Cinematic Depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    {/* Slide Tag Badge */}
                    <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6 z-20">
                      <span className="inline-block bg-[#083C2F]/90 backdrop-blur-md text-[#FAF3DF] border border-[#FAF3DF]/30 text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full shadow-md">
                        {slide.tag}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Prev / Next Arrows (Visible on hover or mobile tap) */}
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous Slide"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/45 hover:bg-[#083C2F] text-[#FAF3DF] border border-[#FAF3DF]/30 backdrop-blur-sm flex items-center justify-center transition-all duration-200 opacity-80 sm:opacity-0 group-hover:opacity-100 hover:scale-110 cursor-pointer shadow-xl"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next Slide"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/45 hover:bg-[#083C2F] text-[#FAF3DF] border border-[#FAF3DF]/30 backdrop-blur-sm flex items-center justify-center transition-all duration-200 opacity-80 sm:opacity-0 group-hover:opacity-100 hover:scale-110 cursor-pointer shadow-xl"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Dot Indicators */}
              <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-2 rounded-full border border-[#FAF3DF]/20">
                {heroSlides.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => setCurrentSlide(dotIdx)}
                    aria-label={`Go to slide ${dotIdx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      dotIdx === currentSlide
                        ? "w-7 bg-[#FAF3DF]"
                        : "w-2.5 bg-[#FAF3DF]/40 hover:bg-[#FAF3DF]/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
