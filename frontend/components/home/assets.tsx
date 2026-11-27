"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import {
  assetsData,
  assetsHeaderData,
  AssetItem,
  AssetsHeaderData,
} from "@/data/home/assetsData";

interface AssetsProps {
  items?: AssetItem[];
  header?: AssetsHeaderData;
}

export default function Assets({
  items = assetsData,
  header = assetsHeaderData,
}: AssetsProps) {
  const [activeIndex, setActiveIndex] = useState(2);
  const [windowWidth, setWindowWidth] = useState<number>(1200);
  const total = items.length;

  // Window resize listener for responsive 3D radius calculation
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto Move: continuous smooth automatic sliding every 2.8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isDragging.current) {
        setActiveIndex((prev) => (prev + 1) % total);
      }
    }, 2800);
    return () => clearInterval(timer);
  }, [total]);

  // Mouse & Touch Drag Navigation
  const dragStartX = useRef<number | null>(null);
  const dragCurrentX = useRef<number | null>(null);
  const isDragging = useRef<boolean>(false);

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

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Responsive 3D Arc Geometry parameters
  // Mobile (<640px), Tablet (<1024px), Desktop (>=1024px)
  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;

  const baseAngle = isMobile ? 36 : isTablet ? 30 : 28; // angular spacing in degrees
  const radius = isMobile ? 380 : isTablet ? 560 : 680; // cylinder radius in px

  return (
    <section
      id="assets"
      className="relative w-full bg-[#FAF3DF] text-[#083C2F] flex flex-col items-center pt-10 sm:pt-14 pb-8 sm:pb-12 overflow-x-clip select-none"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        {/* Section Header matching screenshot (No tag, clean title + subtitle) */}
        <div className="text-center mb-4 sm:mb-6 shrink-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#083C2F] tracking-tight leading-tight">
            {header.heading}
          </h2>
          {header.subtitle && (
            <p className="mt-2 text-[#083C2F]/75 max-w-2xl mx-auto text-xs sm:text-sm md:text-base font-normal leading-relaxed px-4">
              {header.subtitle}
            </p>
          )}
        </div>

        {/* 3D Cylindrical Ring Carousel Stage */}
        <div
          className="relative w-full flex justify-center items-center overflow-visible cursor-grab active:cursor-grabbing pb-2"
          onMouseDown={(e) => handlePointerDown(e.clientX)}
          onMouseMove={(e) => handlePointerMove(e.clientX)}
          onMouseUp={handlePointerUp}
          onTouchStart={(e) => handlePointerDown(e.touches[0].clientX)}
          onTouchMove={(e) => handlePointerMove(e.touches[0].clientX)}
          onTouchEnd={handlePointerUp}
        >
          <div
            className="relative w-full max-w-6xl h-[380px] sm:h-[430px] md:h-[470px] lg:h-[490px] flex justify-center items-center"
            style={{
              perspective: isMobile ? "900px" : "1400px",
              perspectiveOrigin: "50% 50%",
            }}
          >
            {items.map((item, index) => {
              // Calculate shortest angular offset on 9-item circle: -4 .. 0 .. +4
              let diff = index - activeIndex;
              while (diff > total / 2) diff -= total;
              while (diff < -total / 2) diff += total;

              const absDiff = Math.abs(diff);
              const isActive = diff === 0;

              // Only show items within the visible forward arc (-3 to +3)
              const isVisible = absDiff <= (isMobile ? 2 : 3);

              // Cylindrical Angle in Radians: theta = diff * baseAngle
              const thetaDeg = diff * baseAngle;
              const thetaRad = (thetaDeg * Math.PI) / 180;

              // Exact 3D Cylinder Coordinates:
              // X: horizontal position along curved circumference
              // Z: depth receding back along cylinder curvature (Z <= 0)
              // rotateY: card normal aligns with radial vector from cylinder center (-thetaDeg)
              const transX = Math.round(radius * Math.sin(thetaRad));
              const transZ = Math.round(radius * (Math.cos(thetaRad) - 1));
              const rotY = -thetaDeg;
              const scale = Math.max(0.72, 1 - absDiff * 0.08);

              // Natural depth lighting falloff (side cards have subtle dark shading)
              const shadowDim = Math.min(absDiff * 0.24, 0.55);
              const zIndex = 30 - absDiff * 5;

              return (
                <div
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isActive) setActiveIndex(index);
                  }}
                  className={`absolute top-0 w-[220px] sm:w-[260px] md:w-[290px] lg:w-[315px] h-[350px] sm:h-[400px] md:h-[440px] lg:h-[465px] rounded-[28px] overflow-hidden cursor-pointer transition-all duration-700 cubic-bezier(0.25, 1, 0.5, 1) select-none ${
                    isActive
                      ? "ring-2 ring-[#083C2F] shadow-[0_25px_60px_-15px_rgba(8,60,47,0.35)]"
                      : "shadow-[0_15px_40px_-10px_rgba(0,0,0,0.22)] hover:ring-1 hover:ring-[#083C2F]/40"
                  } ${!isVisible ? "pointer-events-none opacity-0" : "opacity-100"}`}
                  style={{
                    transform: `translateX(${transX}px) translateZ(${transZ}px) rotateY(${rotY}deg) scale(${scale})`,
                    zIndex,
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Card Main Wrapper */}
                  <div className="relative w-full h-full bg-[#111111] overflow-hidden rounded-[28px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      priority={isActive}
                      sizes="(max-width: 640px) 250px, (max-width: 1024px) 300px, 340px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Rich Cinematic Vignette Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/20" />

                    {/* Realistic 3D Cylindrical Ambient Shading Overlay */}
                    <div
                      className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-700"
                      style={{ opacity: shadowDim }}
                    />

                    {/* Top Right Number Badge (01 .. 09) */}
                    <div className="absolute top-4 right-4 z-10 bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono font-bold text-xs px-3 py-1 rounded-full shadow-lg">
                      {item.number}
                    </div>

                    {/* Card Content at Bottom */}
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 flex flex-col justify-end">
                      <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-[#0DBAAE] drop-shadow-sm">
                        {item.category}
                      </span>
                      <h3 className="text-lg sm:text-2xl font-black text-white mt-1 leading-snug tracking-tight drop-shadow-md">
                        {item.title}
                      </h3>
                      {isActive && (
                        <p className="mt-2 text-xs text-zinc-300 line-clamp-2 leading-relaxed animate-in fade-in duration-300 font-normal">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
