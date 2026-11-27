"use client";

import React from "react";
import Link from "next/link";
import { FolderGit2, Plus, ArrowUpRight, Award, Calendar } from "lucide-react";

export interface ProjectItem {
  id: string | number;
  title: string;
  category?: string;
  status?: string;
  is_major?: boolean;
  created_at?: string;
}

interface RecentProjectsProps {
  projects: ProjectItem[];
  isLoading?: boolean;
}

export default function RecentProjects({
  projects,
  isLoading = false,
}: RecentProjectsProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
            <FolderGit2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Recent Projects</h2>
            <p className="text-xs text-slate-500">
              Latest engineering & development undertakings
            </p>
          </div>
        </div>
        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:text-teal-700"
        >
          View all
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Content */}
      <div className="mt-4 flex-1">
        {isLoading ? (
          <div className="space-y-3 py-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-12 w-full animate-pulse rounded-lg bg-slate-100"
              />
            ))}
          </div>
        ) : projects && projects.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="group flex items-center justify-between py-3 transition-colors hover:bg-slate-50/60"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-600">
                    {proj.is_major ? (
                      <Award className="h-4 w-4 text-teal-600" />
                    ) : (
                      <FolderGit2 className="h-4 w-4 text-slate-500" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-teal-600">
                      {proj.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{proj.category || "General"}</span>
                      {proj.created_at && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(proj.created_at).toLocaleDateString()}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {proj.is_major && (
                    <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-700 border border-teal-200/50">
                      Major
                    </span>
                  )}
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                    {proj.status || "Active"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Clean Empty State */
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-10 px-4 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400 shadow-2xs">
              <FolderGit2 className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-slate-800">
              No projects recorded yet
            </h3>
            <p className="mt-1 max-w-xs text-xs text-slate-500">
              Your database has zero projects right now. Create your first project to display it here.
            </p>
            <Link
              href="/admin/projects"
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-teal-700"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Project
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
