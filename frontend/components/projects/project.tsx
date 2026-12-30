"use client";

import React, { useEffect, useState } from "react";
import {
  projectsPageHeader,
  hddProjectsData,
  pipeJackingProjectsData,
  ProjectRecord,
} from "@/data/projects/projectData";

function ProjectTable({
  title,
  records,
}: {
  title: string;
  records: ProjectRecord[];
}) {
  return (
    <div className="mt-12 sm:mt-16">
      <h2 className="text-2xl sm:text-3xl font-black text-[#083C2F] mb-5">
        {title}
      </h2>

      <div className="rounded-2xl bg-[#0B7A69] p-2 sm:p-3 shadow-lg overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs sm:text-sm text-white min-w-[900px]">
          <thead>
            <tr className="border-b-2 border-white/80 font-bold">
              <th className="py-3.5 px-3 border-r border-white/70 text-center w-14">
                Sl.No
              </th>
              <th className="py-3.5 px-4 border-r border-white/70 w-[26%]">
                Project No. &amp; Title
              </th>
              <th className="py-3.5 px-4 border-r border-white/70 w-[20%]">
                Brief Scope of works
              </th>
              <th className="py-3.5 px-3 border-r border-white/70 text-center w-[12%]">
                Client
              </th>
              <th className="py-3.5 px-4 border-r border-white/70 w-[16%]">
                Main Contractor
              </th>
              <th className="py-3.5 px-3 border-r border-white/70 text-center w-[14%]">
                Start - End Date
              </th>
              <th className="py-3.5 px-3 text-center w-[10%]">
                Completion Certificate (YES / NO)
              </th>
            </tr>
          </thead>
          <tbody>
            {records.map((row) => (
              <tr
                key={`${title}-${row.slNo}`}
                className="border-b border-white/70 last:border-b-0 hover:bg-white/5 transition-colors"
              >
                <td className="py-3 px-3 border-r border-white/70 text-center font-semibold">
                  {row.slNo}
                </td>
                <td className="py-3 px-4 border-r border-white/70 font-medium leading-snug">
                  {row.title}
                </td>
                <td className="py-3 px-4 border-r border-white/70 leading-snug">
                  {row.scope}
                </td>
                <td className="py-3 px-3 border-r border-white/70 text-center">
                  {row.client}
                </td>
                <td className="py-3 px-4 border-r border-white/70 leading-snug">
                  {row.contractor}
                </td>
                <td className="py-3 px-3 border-r border-white/70 text-center whitespace-nowrap">
                  {row.duration}
                </td>
                <td className="py-3 px-3 text-center font-bold">
                  {row.certificate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ProjectsPageSection() {
  const [hddRecords, setHddRecords] = useState<ProjectRecord[]>(hddProjectsData);
  const [pipeRecords, setPipeRecords] = useState<ProjectRecord[]>(
    pipeJackingProjectsData
  );

  useEffect(() => {
    let active = true;
    fetch("/api/admin/projects")
      .then((res) => res.json())
      .then((json) => {
        if (active && json.success && Array.isArray(json.data) && json.data.length > 0) {
          const all = json.data as Array<ProjectRecord & { category?: string }>;
          const hdd = all.filter((p) => (p.category || "HDD").toUpperCase() !== "PIPE JACKING");
          const pipe = all.filter((p) => (p.category || "").toUpperCase() === "PIPE JACKING");
          if (hdd.length > 0) setHddRecords(hdd);
          if (pipe.length > 0) setPipeRecords(pipe);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="w-full bg-[#FAF3DF] text-[#083C2F] pt-28 sm:pt-32 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="w-7 h-[2px] bg-[#0B7A69]" />
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0B7A69]">
              {projectsPageHeader.eyebrow}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#083C2F] mt-3 leading-tight">
            {projectsPageHeader.heading}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#083C2F]/80 leading-relaxed">
            {projectsPageHeader.introduction}
          </p>
        </div>

        {/* Section 1 – Ongoing & Completed HDD Projects */}
        <ProjectTable
          title="Ongoing & Completed HDD Projects"
          records={hddRecords}
        />

        {/* Section 2 – Pipe Jacking Projects */}
        <ProjectTable
          title="Pipe Jacking Projects"
          records={pipeRecords}
        />
      </div>
    </section>
  );
}
