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

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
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

          {/* Right Column: Hero Image Slider Box (Replaces Bulb) */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Ambient Back Glow */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-amber-400/20 via-[#FAF3DF]/10 to-emerald-500/20 rounded-[32px] blur-xl opacity-70 pointer-events-none" />

            {/* Slider Frame */}
            <div
              className="relative w-full max-w-[460px] aspect-[4/3] sm:aspect-[14/11] rounded-[28px] overflow-hidden border-2 border-[#FAF3DF]/25 shadow-2xl shadow-black/50 bg-[#062F25] group select-none"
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
                      sizes="(max-width: 768px) 100vw, 460px"
                      priority={index === 0}
                      className="object-cover object-center"
                    />

                    {/* Gradient Overlay for Cinematic Depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    {/* Slide Tag Badge */}
                    <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 z-20">
                      <span className="inline-block bg-[#083C2F]/90 backdrop-blur-md text-[#FAF3DF] border border-[#FAF3DF]/30 text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full shadow-md">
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
                className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/45 hover:bg-[#083C2F] text-[#FAF3DF] border border-[#FAF3DF]/30 backdrop-blur-sm flex items-center justify-center transition-all duration-200 opacity-80 sm:opacity-0 group-hover:opacity-100 hover:scale-110 cursor-pointer shadow-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next Slide"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/45 hover:bg-[#083C2F] text-[#FAF3DF] border border-[#FAF3DF]/30 backdrop-blur-sm flex items-center justify-center transition-all duration-200 opacity-80 sm:opacity-0 group-hover:opacity-100 hover:scale-110 cursor-pointer shadow-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dot Indicators */}
              <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-[#FAF3DF]/20">
                {heroSlides.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => setCurrentSlide(dotIdx)}
                    aria-label={`Go to slide ${dotIdx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      dotIdx === currentSlide
                        ? "w-6 bg-[#FAF3DF]"
                        : "w-2 bg-[#FAF3DF]/40 hover:bg-[#FAF3DF]/70"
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
