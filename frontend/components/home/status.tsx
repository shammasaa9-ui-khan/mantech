"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { statusData, StatusItem } from "@/data/home/statusData";

interface StatusProps {
  items?: StatusItem[];
  bgColor?: string;
}

// Helper to parse numeric string like "1,000+" or "100%" into target and suffix
function parseMetric(val: string) {
  const cleanStr = val.replace(/,/g, "");
  const match = cleanStr.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { target: 0, suffix: val, hasComma: false };
  const target = parseFloat(match[1]);
  const suffix = match[2];
  const hasComma = val.includes(",");
  return { target, suffix, hasComma };
}

// Animated Counter component starting from 0 to target
function AnimatedCounter({
  value,
  isVisible,
  className,
}: {
  value: string;
  isVisible: boolean;
  className: string;
}) {
  const [count, setCount] = useState(0);
  const { target, suffix, hasComma } = useMemo(() => parseMetric(value), [value]);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    const duration = 1800; // 1.8 seconds smooth count up

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOutExpo curve for smooth deceleration
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(easeProgress * target);
      setCount(current);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    const animId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animId);
  }, [isVisible, target]);

  const displayCount = hasComma ? count.toLocaleString() : count.toString();

  return (
    <span className={className}>
      {displayCount}
      {suffix}
    </span>
  );
}

export default function Status({
  items = statusData,
  bgColor = "bg-[#083C2F]", // Brand Dark Green
}: StatusProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative z-20 w-full ${bgColor} shadow-lg py-5 sm:py-6 lg:py-7 border-y border-[#FAF3DF]/15`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================= */}
        {/* 1. MOBILE & TABLET VIEW (< lg): Individual Cream Box Cards */}
        {/* ========================================================= */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 lg:hidden">
          {items.map((item) => (
            <div
              key={item.id}
              className="group relative bg-[#FAF3DF] hover:bg-white rounded-xl sm:rounded-2xl p-3.5 sm:p-4 flex flex-col justify-center text-left transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 border border-[#FAF3DF]"
            >
              {/* Bold Metric Number counting up from 0 */}
              <AnimatedCounter
                value={item.value}
                isVisible={isVisible}
                className="text-2xl sm:text-3xl font-black text-[#083C2F] tracking-tight leading-tight"
              />

              {/* Subtitle Metric Label */}
              <span className="text-xs sm:text-[13px] font-bold text-[#083C2F]/80 mt-1.5 leading-snug">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* ========================================================= */}
        {/* 2. DESKTOP VIEW (>= lg): Original Sleek Horizontal Divider Layout */}
        {/* ========================================================= */}
        <div className="hidden lg:grid lg:grid-cols-4">
          {items.map((item, index) => (
            <div
              key={item.id}
              className={`flex flex-col justify-center px-4 sm:px-6 py-2.5 sm:py-2 text-left ${
                index !== items.length - 1 ? "border-r border-[#FAF3DF]/20" : ""
              }`}
            >
              {/* Bold Metric Number in Cream counting up from 0 */}
              <AnimatedCounter
                value={item.value}
                isVisible={isVisible}
                className="text-3xl lg:text-[38px] font-extrabold text-[#FAF3DF] tracking-tight drop-shadow-sm leading-tight"
              />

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
