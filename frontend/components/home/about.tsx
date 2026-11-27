"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { aboutData, AboutData } from "@/data/home/aboutData";

interface AboutProps {
  data?: AboutData;
}

export default function About({ data = aboutData }: AboutProps) {
  return (
    <section
      id="about"
      className="relative w-full bg-[#083C2F] text-[#FAF3DF] pt-0 pb-14 sm:pb-16 lg:pb-20 overflow-hidden"
    >
      {/* Keyframe Animations for Physics-based Sway & Realistic Bulb Illumination (കത്തുന്നതുപോലെ) */}
      <style>{`
        @keyframes bulbPendulum {
          0% {
            transform: rotate(-2.4deg);
          }
          50% {
            transform: rotate(2.4deg);
          }
          100% {
            transform: rotate(-2.4deg);
          }
        }
        @keyframes bulbIllumination {
          0%, 100% {
            filter: brightness(1.15) drop-shadow(0 0 18px rgba(255, 180, 0, 0.75)) drop-shadow(0 0 45px rgba(255, 120, 0, 0.5)) drop-shadow(0 0 85px rgba(255, 80, 0, 0.3));
          }
          30% {
            filter: brightness(1.24) drop-shadow(0 0 26px rgba(255, 200, 40, 0.9)) drop-shadow(0 0 58px rgba(255, 140, 0, 0.65)) drop-shadow(0 0 100px rgba(255, 100, 0, 0.4));
          }
          65% {
            filter: brightness(1.18) drop-shadow(0 0 20px rgba(255, 185, 20, 0.8)) drop-shadow(0 0 48px rgba(255, 130, 0, 0.55)) drop-shadow(0 0 90px rgba(255, 85, 0, 0.35));
          }
          85% {
            filter: brightness(1.28) drop-shadow(0 0 32px rgba(255, 220, 60, 0.95)) drop-shadow(0 0 70px rgba(255, 150, 0, 0.75)) drop-shadow(0 0 125px rgba(255, 110, 0, 0.5));
          }
        }
        @keyframes coreFlicker {
          0%, 100% {
            opacity: 0.75;
            transform: translate(-50%, -50%) scale(0.96);
          }
          50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.1);
          }
        }
        @keyframes lightBeamPulse {
          0%, 100% {
            opacity: 0.4;
            transform: translate(-50%, -50%) scale(0.92);
          }
          50% {
            opacity: 0.7;
            transform: translate(-50%, -50%) scale(1.08);
          }
        }
      `}</style>

      {/* Atmospheric background highlights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FAF3DF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center pt-6 sm:pt-8 lg:pt-10">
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

          {/* Right Column: Luminous Glowing Bulb (കത്തുന്നതുപോലെ) */}
          <div className="lg:col-span-5 relative flex justify-center items-start pt-0">
            {/* Suspended Light Unit with smooth pendulum swing anchored at top */}
            <div
              className="relative flex flex-col items-center origin-top will-change-transform"
              style={{
                animation: "bulbPendulum 5.5s ease-in-out infinite",
              }}
            >
              {/* Ceiling socket mount cap fixed directly at the top junction */}
              <div className="w-6 h-2 bg-zinc-800 border-b border-white/20 rounded-b-xs shadow-md z-30 -mb-0.5" />

              {/* Bulb Container with Realistic Incandescent Light Illumination */}
              <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px] flex justify-center">
                {/* 1. Bright Golden Core Filament Radiance */}
                <div
                  className="absolute top-[62%] left-1/2 w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-200 to-amber-500 blur-2xl pointer-events-none z-0"
                  style={{ animation: "coreFlicker 3.2s ease-in-out infinite" }}
                />

                {/* 2. Wide Ambient Room Light Spill */}
                <div
                  className="absolute top-[60%] left-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-r from-amber-500/35 via-orange-500/18 to-transparent blur-3xl pointer-events-none z-0"
                  style={{ animation: "lightBeamPulse 4.5s ease-in-out infinite" }}
                />

                {/* 3. The Lit Bulb Image with Multi-layer Incandescent Glow */}
                <div className="relative z-10 w-full flex justify-center">
                  <Image
                    src={data.image}
                    alt={data.imageAlt}
                    width={1024}
                    height={1536}
                    priority
                    className="w-full h-auto max-w-[270px] sm:max-w-[310px] lg:max-w-[350px] object-contain transition-transform duration-300 hover:scale-[1.03] cursor-pointer"
                    style={{
                      animation: "bulbIllumination 4s ease-in-out infinite",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
