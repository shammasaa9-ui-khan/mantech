"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Sparkles, Compass, ShieldCheck, Award } from "lucide-react";
import {
  testimonialsData,
  testimonialsHeaderData,
  TestimonialItem,
  TestimonialsHeaderData,
} from "@/data/home/testimonialsData";

interface TestimonialsProps {
  items?: TestimonialItem[];
  header?: TestimonialsHeaderData;
}

export default function Testimonials({
  items = testimonialsData,
  header = testimonialsHeaderData,
}: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [disableTransition, setDisableTransition] = useState(false);
  const total = items.length;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === total - 1) {
        setDisableTransition(true);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setDisableTransition(false));
        });
        return 0;
      }
      return prev + 1;
    });
  }, [total]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === 0) {
        setDisableTransition(true);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setDisableTransition(false));
        });
        return total - 1;
      }
      return prev - 1;
    });
  }, [total]);

  // Touch & Mouse Drag support
  const dragStartX = useRef<number | null>(null);
  const dragCurrentX = useRef<number | null>(null);
  const isDragging = useRef<boolean>(false);

  // Auto-slide: automatically advances smoothly every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isDragging.current) {
        nextSlide();
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const handlePointerDown = (clientX: number) => {
    dragStartX.current = clientX;
    dragCurrentX.current = clientX;
    isDragging.current = true;
  };

  const handlePointerMove = (clientX: number) => {
    if (!isDragging.current || dragStartX.current === null) return;
    dragCurrentX.current = clientX;
  };

  const handlePointerUp = () => {
    if (!isDragging.current || dragStartX.current === null || dragCurrentX.current === null) {
      isDragging.current = false;
      return;
    }
    const diffX = dragStartX.current - dragCurrentX.current;
    if (diffX > 45) {
      nextSlide();
    } else if (diffX < -45) {
      prevSlide();
    }
    dragStartX.current = null;
    dragCurrentX.current = null;
    isDragging.current = false;
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Brand Icon Helper
  const renderBrandIcon = (type: TestimonialItem["brandIcon"]) => {
    switch (type) {
      case "spark":
        return (
          <div className="flex items-center justify-center w-6 h-6 text-[#083C2F]">
            <Sparkles className="w-5 h-5 fill-[#083C2F] stroke-none" />
          </div>
        );
      case "vivid":
        return (
          <div className="flex items-center justify-center w-6 h-6 text-[#083C2F]">
            <Compass className="w-5 h-5 stroke-[2.2]" />
          </div>
        );
      case "apex":
        return (
          <div className="flex items-center justify-center w-6 h-6 text-[#083C2F]">
            <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
          </div>
        );
      case "crest":
      default:
        return (
          <div className="flex items-center justify-center w-6 h-6 text-[#083C2F]">
            <Award className="w-5 h-5 stroke-[2.2]" />
          </div>
        );
    }
  };

  return (
    <section
      id="testimonials"
      className="relative w-full bg-[#083C2F] text-[#FAF3DF] pt-12 sm:pt-16 pb-12 sm:pb-16 overflow-hidden select-none"
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#062F25] via-[#083C2F] to-[#0A4738] opacity-95 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#FAF3DF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#FAF3DF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#FAF3DF] tracking-tight leading-tight">
            {header.title}
          </h2>
          <p className="mt-3.5 text-[#FAF3DF]/75 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-normal">
            {header.subtitle}
          </p>
        </div>

        {/* Single Card Viewport (Strictly 1 card visible at a time) */}
        <div
          className="relative w-full max-w-4xl mx-auto overflow-hidden rounded-[24px] sm:rounded-[28px] cursor-grab active:cursor-grabbing"
          onMouseDown={(e) => handlePointerDown(e.clientX)}
          onMouseMove={(e) => handlePointerMove(e.clientX)}
          onMouseUp={handlePointerUp}
          onTouchStart={(e) => handlePointerDown(e.touches[0].clientX)}
          onTouchMove={(e) => handlePointerMove(e.touches[0].clientX)}
          onTouchEnd={handlePointerUp}
        >
          {/* Smooth Sliding Track */}
          <div
            className={`flex w-full ${
              disableTransition
                ? "transition-none"
                : "transition-transform duration-700 ease-out"
            }`}
            style={{
              transform: `translateX(-${activeIndex * 100}%)`,
            }}
          >
            {items.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={item.id}
                  className="w-full shrink-0 flex-none"
                >
                  <div className="w-full min-h-0 md:min-h-[370px] rounded-[24px] sm:rounded-[28px] bg-[#FAF3DF] border border-[#FAF3DF] p-4 sm:p-6 md:p-9 shadow-none md:shadow-2xl md:shadow-black/35 flex flex-col md:flex-row items-stretch justify-between gap-5 sm:gap-8 text-[#083C2F]">
                    {/* Left Column: Brand Logo, Quote Highlight, Body & Author */}
                    <div className="flex-1 flex flex-col justify-between py-1 sm:py-2">
                      {/* Brand Identifier */}
                      <div className="flex items-center gap-3">
                        {renderBrandIcon(item.brandIcon)}
                        <span className="text-[#083C2F] font-bold text-base sm:text-lg tracking-wide">
                          {item.brand}
                        </span>
                      </div>

                      {/* Testimonial Quote */}
                      <div className="my-auto py-2.5 sm:py-3">
                        <h3 className="text-[#083C2F] font-bold text-base sm:text-xl leading-snug">
                          {item.headline}
                        </h3>
                        <p className="mt-2 text-[#083C2F]/85 text-xs sm:text-base leading-relaxed font-normal text-justify">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </div>

                      {/* Author & Designation */}
                      <div className="pt-2">
                        <p className="text-[#083C2F] text-xs sm:text-sm font-semibold tracking-wide">
                          {item.author},{" "}
                          <span className="text-[#083C2F]/70 font-normal">
                            {item.role}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Right Column: High Quality Portrait Photo */}
                    <div className="relative w-full md:w-[310px] lg:w-[350px] aspect-[16/10] sm:aspect-[16/9] md:aspect-auto md:h-auto rounded-[18px] md:rounded-[20px] overflow-hidden bg-black/10 border border-[#083C2F]/15 shrink-0">
                      <Image
                        src={item.image}
                        alt={item.author}
                        fill
                        priority={isActive}
                        sizes="(max-width: 768px) 100vw, 350px"
                        className="object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Navigation Buttons */}
        <div className="mt-6 sm:mt-10 md:mt-12 flex justify-center items-center gap-3">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous Testimonial"
            className="w-11 h-11 rounded-full bg-[#FAF3DF] hover:bg-white text-[#083C2F] transition-all duration-200 flex items-center justify-center cursor-pointer shadow-md active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next Testimonial"
            className="w-11 h-11 rounded-full bg-[#FAF3DF] hover:bg-white text-[#083C2F] transition-all duration-200 flex items-center justify-center cursor-pointer shadow-md active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
