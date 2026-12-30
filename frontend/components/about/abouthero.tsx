"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const ABOUT_HERO_IMAGES = [
  { src: "/images/hero/hero1.webp", alt: "MANTECH Trenchless Solutions" },
  { src: "/images/hero/hero2.webp", alt: "MANTECH Precision Engineering" },
  { src: "/images/hero/hero3.webp", alt: "MANTECH Infrastructure Fleet" },
];

export default function AboutHero() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setIsTransitioning(true);
      setActiveSlide((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(slideTimer);
  }, []);

  const handleTransitionEnd = () => {
    if (activeSlide >= ABOUT_HERO_IMAGES.length) {
      setIsTransitioning(false);
      setActiveSlide(0);
    }
  };
  return (
    <section className="relative w-full min-h-screen flex items-center bg-gradient-to-br from-[#02100B] via-[#05261D] to-[#083C2F] text-[#FAF3DF] pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden select-none">
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FAF3DF 1px, transparent 1px), linear-gradient(to bottom, #FAF3DF 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT COLUMN: Bold Multi-line Headline + Short Intro (Slides in from left) */}
          <div
            className={`lg:col-span-6 transition-all duration-[1200ms] ease-out ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-16"
            }`}
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] text-[#FAF3DF]">
              <span className="block">Built on Precision.</span>
              <span className="block mt-1">Driven by Excellence.</span>
            </h1>

            <p className="mt-6 text-sm sm:text-base text-[#FAF3DF]/85 max-w-xl leading-relaxed text-justify">
              MANTECH is a leading Horizontal Directional Drilling (HDD) and
              trenchless infrastructure specialist in Oman, delivering reliable
              underground utility crossings, modern machinery, and sustainable
              engineering solutions.
            </p>
          </div>

          {/* RIGHT COLUMN: Framed Image + Brand Caption (Slow Pop-up on page open) */}
          <div
            className={`lg:col-span-6 mt-6 sm:mt-8 lg:mt-10 flex flex-col items-center transition-all duration-[1200ms] ease-out ${
              isVisible
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-90 translate-y-4"
            }`}
          >
            <div className="relative w-full max-w-[420px] sm:max-w-[480px] lg:max-w-full h-[340px] sm:h-[400px] lg:h-[430px] rounded-lg overflow-hidden border border-[#FAF3DF]/30 shadow-2xl bg-black">
              <div
                onTransitionEnd={handleTransitionEnd}
                className={`flex w-full h-full ${
                  isTransitioning ? "transition-transform duration-700 ease-out" : ""
                }`}
                style={{ transform: `translateX(-${activeSlide * 100}%)` }}
              >
                {[...ABOUT_HERO_IMAGES, ABOUT_HERO_IMAGES[0]].map((img, idx) => (
                  <div key={`${img.src}-${idx}`} className="relative w-full h-full shrink-0">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 95vw, 520px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              {/* Subtle green & black gradient cover over image */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-[#083C2F]/25" />
            </div>

            <div className="mt-5 text-center">
              <p className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.28em] text-[#FAF3DF]">
                MANTECH
              </p>
              <p className="mt-1.5 text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#FAF3DF]/65">
                TRENCHLESS &amp; HDD
                <br />
                INFRASTRUCTURE SOLUTIONS
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
