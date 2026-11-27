"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Factory, Zap } from "lucide-react";
import {
  projectsData,
  projectsHeaderData,
  ProjectItem,
  ProjectsHeaderData,
} from "@/data/home/projectsData";

interface ProjectsProps {
  items?: ProjectItem[];
  header?: ProjectsHeaderData;
}

export default function Projects({
  items = projectsData,
  header = projectsHeaderData,
}: ProjectsProps) {
  // Map icons for project categories
  const getCategoryIcon = (category: string) => {
    if (category.includes("POWER")) {
      return <Zap className="w-5 h-5 text-[#FAF3DF]" />;
    }
    if (category.includes("OIL") || category.includes("PLANT")) {
      return <Factory className="w-5 h-5 text-[#FAF3DF]" />;
    }
    return <Building2 className="w-5 h-5 text-[#FAF3DF]" />;
  };

  return (
    <section
      id="projects"
      className="relative w-full bg-[#FAF3DF] text-[#083C2F] py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-4">
          <div>
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#083C2F]/75">
              {header.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#083C2F] mt-1.5 leading-none">
              {header.heading}
            </h2>
          </div>

          <Link
            href={header.viewAllLink}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#083C2F] hover:opacity-75 transition-all"
          >
            <span>{header.viewAllText}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3 Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {items.map((project) => (
            <div
              key={project.id}
              className="group relative bg-[#083C2F] rounded-2xl overflow-hidden border border-[#083C2F]/20 hover:border-[#083C2F] transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-[#083C2F]/15 flex flex-col justify-between"
            >
              {/* Card Image with Floating Category Badge */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-black/20">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />

                {/* Subtle Gradient Overlay on Image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-70 group-hover:opacity-50 transition-opacity" />

                {/* Top-Left Category Icon Badge */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-[#083C2F] border border-[#FAF3DF]/25 flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                  {getCategoryIcon(project.category)}
                </div>
              </div>

              {/* Card Bottom Meta & Title Content (Green Portion) */}
              <div className="p-5 sm:p-6 bg-[#083C2F] flex items-end justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-bold uppercase text-[#FAF3DF] tracking-wide group-hover:text-white transition-colors truncate">
                    {project.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF3DF]/80 mt-1">
                    {project.category}
                  </p>

                  {/* Project Specs / Overview Pill */}
                  <div className="mt-2.5 flex items-center gap-2 text-[11px] text-[#FAF3DF]/85">
                    <span className="font-semibold text-[#FAF3DF]">
                      {project.contractor}
                    </span>
                    <span className="text-[#FAF3DF]/35">•</span>
                    <span className="font-extrabold text-[#FAF3DF]">
                      {project.length}
                    </span>
                  </div>
                </div>

                {/* Arrow Action Indicator (Cream Circle with Dark Green Arrow) */}
                <div className="shrink-0">
                  <div className="w-9 h-9 rounded-full bg-[#FAF3DF] group-hover:bg-white flex items-center justify-center text-[#083C2F] transition-all duration-200 group-hover:scale-105 shadow-sm">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
