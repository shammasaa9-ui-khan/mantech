"use client";

import React from "react";
import Link from "next/link";
import {
  FolderPlus,
  Upload,
  FileEdit,
  Mail,
  Award,
  Sliders,
} from "lucide-react";

export default function QuickActions() {
  const actions = [
    {
      title: "Add Project",
      subtitle: "Showcase new engineering works",
      href: "/admin/projects",
      icon: FolderPlus,
      iconColor: "text-blue-600 bg-blue-50 border-blue-100",
    },
    {
      title: "Upload Asset",
      subtitle: "Add media, specs or reports",
      href: "/admin/assets",
      icon: Upload,
      iconColor: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      title: "Edit Statements",
      subtitle: "Update vision, mission & goals",
      href: "/admin/statements",
      icon: FileEdit,
      iconColor: "text-[#00B2A9] bg-[#00B2A9]/15 border-[#00B2A9]/30",
    },
    {
      title: "Major Projects",
      subtitle: "Highlight flagship contracts",
      href: "/admin/major-projects",
      icon: Award,
      iconColor: "text-teal-600 bg-teal-50 border-teal-100",
    },
    {
      title: "Inquiries",
      subtitle: "Review new client messages",
      href: "/admin/messages",
      icon: Mail,
      iconColor: "text-amber-600 bg-amber-50 border-amber-100",
    },
    {
      title: "CMS Settings",
      subtitle: "Configure portal preferences",
      href: "/admin/settings",
      icon: Sliders,
      iconColor: "text-rose-600 bg-rose-50 border-rose-100",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">
            Quick Actions
          </h2>
          <p className="text-xs text-slate-500">
            Direct management shortcuts for frequent portal tasks
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {actions.map((act) => (
          <Link
            key={act.title}
            href={act.href}
            className="group flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-slate-50/50 p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:shadow-sm"
          >
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl border ${act.iconColor} shadow-2xs transition-transform group-hover:scale-105`}
            >
              <act.icon className="h-5 w-5" />
            </div>
            <span className="mt-3 text-xs font-bold text-slate-900 group-hover:text-teal-700">
              {act.title}
            </span>
            <span className="mt-0.5 text-[10px] text-slate-500 line-clamp-1">
              {act.subtitle}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
