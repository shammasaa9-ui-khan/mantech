"use client";

import React from "react";
import Link from "next/link";
import { Globe, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface WebsiteSectionItem {
  key: string;
  name: string;
  status: string;
  updated_at?: string;
}

interface ContentOverviewProps {
  sections: WebsiteSectionItem[];
  isLoading?: boolean;
}

export default function ContentOverview({
  sections,
  isLoading = false,
}: ContentOverviewProps) {
  const defaultSections: WebsiteSectionItem[] = [
    { key: "hero", name: "Hero Section", status: "Active & Ready" },
    { key: "about", name: "About Us Section", status: "Active & Ready" },
    { key: "statements", name: "Statements & Vision", status: "Active & Ready" },
    { key: "projects", name: "Projects Showcase", status: "Active & Ready" },
    { key: "assets", name: "Corporate Assets", status: "Active & Ready" },
    { key: "contact", name: "Contact & Inquiries", status: "Active & Ready" },
  ];

  const items = sections && sections.length > 0 ? sections : defaultSections;

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
            <Globe className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Website Content Overview
            </h2>
            <p className="text-xs text-slate-500">
              Live status of public website modules and sections
            </p>
          </div>
        </div>
        <Link
          href="/admin/website-overview"
          className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:text-teal-700"
        >
          Manage sections
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Grid of Content Sections */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          [1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-20 animate-pulse rounded-lg bg-slate-100"
            />
          ))
        ) : (
          items.map((sec) => (
            <div
              key={sec.key}
              className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 p-3.5 transition-colors hover:border-teal-200 hover:bg-teal-50/20"
            >
              <div>
                <h4 className="text-sm font-semibold text-slate-900">
                  {sec.name}
                </h4>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-teal-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                  <span>{sec.status}</span>
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-400">
                Live
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
