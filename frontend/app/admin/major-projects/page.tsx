"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Award, ArrowRight, Trash2, CheckCircle2 } from "lucide-react";

interface ProjectDoc {
  _id: string;
  slNo: number;
  title: string;
  scope: string;
  client: string;
  contractor: string;
  duration: string;
  certificate: string;
  isMajor: boolean;
}

export default function AdminMajorProjectsPage() {
  const [projects, setProjects] = useState<ProjectDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/projects?major=true");
      const json = await res.json();
      if (json.success) setProjects(json.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      void load();
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const removeMajor = async (id: string) => {
    const res = await fetch(`/api/admin/projects/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isMajor: false }),
    });
    if (res.ok) {
      setToast("Removed from Major Projects");
      setTimeout(() => setToast(null), 2500);
      load();
    }
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-xs font-bold text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Award className="h-5 w-5 text-teal-600" />
            Major Projects (Flagship Contracts)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Highlighted flagship engineering contracts. Toggle any project from the Projects page.
          </p>
        </div>

        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          Manage All Projects
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-36 animate-pulse rounded-2xl bg-white border border-slate-200" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-xs text-slate-500">
          No major projects selected yet. Go to{" "}
          <Link href="/admin/projects" className="font-bold text-teal-600 underline">
            Projects
          </Link>{" "}
          and mark projects as Major.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p._id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[10px] font-bold text-teal-700 border border-teal-200">
                    <Award className="h-3 w-3" />
                    Major Contract #{p.slNo}
                  </span>
                  <button
                    onClick={() => removeMajor(p._id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    title="Remove Major flag"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-3 text-sm font-extrabold text-slate-900 leading-snug">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600">{p.scope}</p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-[11px]">
                <div>
                  <span className="text-slate-400 block">Client</span>
                  <span className="font-bold text-slate-800">{p.client}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Duration</span>
                  <span className="font-bold text-slate-800">{p.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
