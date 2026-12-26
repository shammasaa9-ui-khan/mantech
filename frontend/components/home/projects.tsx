"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  projectsData,
  projectsHeaderData,
  ProjectItem,
  ProjectsHeaderData,
} from "@/data/home/what-we-doData";

interface ProjectsProps {
  items?: ProjectItem[];
  header?: ProjectsHeaderData;
}

export default function Projects({
  items = projectsData,
  header = projectsHeaderData,
}: ProjectsProps) {
  return (
    <section
      id="projects"
      className="relative w-full bg-[#F7FAF9] text-[#083C2F] py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="w-7 h-[2px] bg-[#0B7A69]" />
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0B7A69]">
                {header.tag}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0B1F1D] mt-3 leading-[1.08]">
              {header.heading}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#083C2F]/70 leading-relaxed">
              Trenchless installation methods that help deliver underground
              utilities while reducing disruption to roads, communities and
              existing infrastructure.
            </p>
          </div>
        </div>

        {/* 3 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl border border-[#083C2F]/10 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Top Image */}
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-gradient-to-b from-[#ECEEEF] to-[#B7BCC0]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Bottom Green Content */}
              <div className="p-6 bg-[#083C2F] flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#FAF3DF]/75">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#FAF3DF] mt-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#FAF3DF]/80 mt-2.5 leading-relaxed">
                    {project.overview}
                  </p>
                </div>

                <Link
                  href={
                    project.id === 1
                      ? "/hdd"
                      : project.id === 2
                        ? "/pipe-jacking"
                        : "/contact"
                  }
                  className="mt-6 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#FAF3DF] hover:text-white transition-colors self-start"
                >
                  <span>{project.contractor}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
