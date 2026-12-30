"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowUpRight,
  FolderGit2,
  Layers,
  Quote,
  Mail,
  Award,
  RefreshCw,
} from "lucide-react";

interface DashboardStats {
  totalAssets: number;
  totalProjects: number;
  majorProjects: number;
  totalStatements: number;
  contactMessages: number;
  unreadMessages?: number;
  totalFaqs?: number;
  totalTestimonials?: number;
}

interface OverviewData {
  stats: DashboardStats;
  recentProjects: Array<{
    id: string;
    title: string;
    category?: string;
    status?: string;
    is_major?: boolean;
  }>;
  recentAssets: Array<{
    id: string;
    title: string;
    category?: string;
  }>;
  recentMessages: Array<{
    id: string;
    name: string;
    email: string;
    subject?: string;
    is_read?: boolean;
    created_at?: string;
  }>;
  isDatabaseConnected?: boolean;
}

const CHART_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function AdminDashboardPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activePill, setActivePill] = useState<"overview" | "projects" | "assets">("overview");
  const [watchlistTab, setWatchlistTab] = useState<"all" | "new" | "replied">("all");
  const [timeframe, setTimeframe] = useState<"1D" | "1W" | "1M" | "6M" | "1Y">("1Y");
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch("/api/dashboard/overview");
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      void fetchDashboardData();
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const stats = data?.stats || {
    totalAssets: 0,
    totalProjects: 0,
    majorProjects: 0,
    totalStatements: 0,
    contactMessages: 0,
    unreadMessages: 0,
    totalFaqs: 0,
    totalTestimonials: 0,
  };

  const recentMessages = (data?.recentMessages || []).filter((m) => {
    if (watchlistTab === "new") return !m.is_read;
    if (watchlistTab === "replied") return m.is_read;
    return true;
  });

  const filteredProjects = (data?.recentProjects || []).filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-5">
      {/* Top Pill Tabs + Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          {(
            [
              { key: "overview", label: "Overview" },
              { key: "projects", label: "Projects" },
              { key: "assets", label: "Fleet & Assets" },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              onClick={() => setActivePill(t.key)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                activePill === t.key
                  ? "bg-[#083C2F] text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#083C2F] hover:text-[#083C2F]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects, assets, inquiries..."
              className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#083C2F] focus:outline-none"
            />
          </div>
          <button
            onClick={() => {
              setIsRefreshing(true);
              void fetchDashboardData();
            }}
            title="Refresh Data"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:border-[#083C2F] hover:text-[#083C2F]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Main 3-Column Bento Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Column: Primary Metric + Highlight Card */}
        <div className="space-y-4 lg:col-span-4">
          {/* Total Records Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">
                Total Managed Records
              </span>
              <span className="rounded-full border border-[#083C2F]/20 bg-[#083C2F]/10 px-3 py-1 text-[11px] font-bold text-[#083C2F]">
                {data?.isDatabaseConnected ? "MongoDB Live" : "Connecting"}
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-4xl font-extrabold tracking-tight text-slate-950">
                {isLoading
                  ? "..."
                  : stats.totalProjects +
                    stats.totalAssets +
                    stats.totalStatements +
                    stats.contactMessages}
              </span>
              <span className="text-xs font-bold text-[#0E7C6B]">
                +100% Synced
              </span>
            </div>
          </div>

          {/* Full Website Control Card */}
          <div className="relative overflow-hidden rounded-3xl border border-[#083C2F] bg-[#083C2F] p-5 text-center text-white shadow-xs">
            <h3 className="text-base font-bold text-white">
              Full Website Control
            </h3>
            <p className="mt-1.5 text-xs text-white/80 leading-relaxed">
              Manage Services, About, Statements, Assets, Projects &amp; Client Inquiries in real time.
            </p>
            <div className="mt-5 flex justify-center">
              <Link
                href="/admin/website-overview"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#083C2F] shadow-sm transition-colors hover:bg-slate-100"
              >
                Manage Website Content
              </Link>
            </div>
          </div>
        </div>

        {/* Middle Column: Watchlist / Recent Inquiries & Projects */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-950">
                {activePill === "projects" ? "Recent Projects" : "Recent Inquiries"}
              </h2>
              <Link
                href={activePill === "projects" ? "/admin/projects" : "/admin/messages"}
                className="text-[11px] font-bold text-[#0E7C6B] hover:underline"
              >
                View all
              </Link>
            </div>

            {activePill !== "projects" && (
              <div className="mt-3 flex items-center gap-1.5">
                {(["all", "new", "replied"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setWatchlistTab(t)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize transition-colors ${
                      watchlistTab === t
                        ? "bg-[#083C2F] text-white"
                        : "border border-slate-200 text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 divide-y divide-slate-100">
              {activePill === "projects" ? (
                filteredProjects.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500">No projects found.</p>
                ) : (
                  filteredProjects.slice(0, 4).map((p) => (
                    <div key={p.id} className="flex items-center justify-between py-3">
                      <div className="min-w-0 pr-3">
                        <p className="truncate text-xs font-bold text-slate-900">{p.title}</p>
                        <p className="text-[10px] text-slate-500">{p.category || "HDD"}</p>
                      </div>
                      <span className="shrink-0 text-[11px] font-bold text-[#0E7C6B]">
                        {p.status || "Active"}
                      </span>
                    </div>
                  ))
                )
              ) : recentMessages.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-500">
                  No inquiries yet. Submissions from Contact, Direct Inquiry &amp; FAQ forms appear here.
                </p>
              ) : (
                recentMessages.slice(0, 4).map((m) => (
                  <div key={m.id} className="flex items-center justify-between py-3">
                    <div className="min-w-0 pr-3">
                      <p className="truncate text-xs font-bold text-slate-900">{m.name}</p>
                      <p className="truncate text-[10px] text-slate-500">
                        {m.subject || m.email}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-[10px] font-bold ${
                        m.is_read ? "text-slate-400" : "text-[#0E7C6B]"
                      }`}
                    >
                      {m.is_read ? "Read" : "+ New"}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: 2x2 Bento Modules Grid */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-slate-950">Portal Modules</h2>
            <div className="flex items-center gap-1.5">
              <Link
                href="/admin/projects"
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-700 hover:border-[#083C2F]"
              >
                See all
              </Link>
              <Link
                href="/admin/projects"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:border-[#083C2F]"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/admin/projects"
              className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-[#083C2F]"
            >
              <p className="text-lg font-extrabold text-slate-950">{isLoading ? "..." : stats.totalProjects}</p>
              <p className="text-[11px] text-[#0E7C6B] font-bold">
                {stats.majorProjects} Major
              </p>
              <div className="mt-3 flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 font-bold text-slate-800">
                  <FolderGit2 className="h-3.5 w-3.5 text-[#083C2F]" />
                  Projects
                </span>
              </div>
            </Link>

            <Link
              href="/admin/assets"
              className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-[#083C2F]"
            >
              <p className="text-lg font-extrabold text-slate-950">{isLoading ? "..." : stats.totalAssets}</p>
              <p className="text-[11px] text-[#0E7C6B] font-bold">Fleet Active</p>
              <div className="mt-3 flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 font-bold text-slate-800">
                  <Layers className="h-3.5 w-3.5 text-[#083C2F]" />
                  Assets
                </span>
              </div>
            </Link>

            <Link
              href="/admin/statements"
              className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-[#083C2F]"
            >
              <p className="text-lg font-extrabold text-slate-950">{isLoading ? "..." : stats.totalStatements}</p>
              <p className="text-[11px] text-[#0E7C6B] font-bold">SOP Sections</p>
              <div className="mt-3 flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 font-bold text-slate-800">
                  <Quote className="h-3.5 w-3.5 text-[#083C2F]" />
                  Statements
                </span>
              </div>
            </Link>

            <Link
              href="/admin/messages"
              className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-[#083C2F]"
            >
              <p className="text-lg font-extrabold text-slate-950">{isLoading ? "..." : stats.contactMessages}</p>
              <p className="text-[11px] text-[#0E7C6B] font-bold">
                {stats.unreadMessages || 0} Unread
              </p>
              <div className="mt-3 flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 font-bold text-slate-800">
                  <Mail className="h-3.5 w-3.5 text-[#083C2F]" />
                  Inquiries
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Performance / Portal Activity Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-950">
              Portal &amp; Operations Performance
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Active modules across Projects, Fleet Assets, FAQs ({stats.totalFaqs || 0}) &amp; Testimonials ({stats.totalTestimonials || 0})
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {(["1D", "1W", "1M", "6M", "1Y"] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                  timeframe === tf
                    ? "bg-[#083C2F] text-white"
                    : "border border-slate-200 text-slate-600 hover:text-slate-950"
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Smooth SVG Area Chart */}
        <div className="relative mt-6 h-48 w-full">
          <svg viewBox="0 0 900 180" className="h-full w-full overflow-visible" preserveAspectRatio="none">
            {/* Horizontal grid lines */}
            {[30, 75, 120, 160].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="900"
                y2={y}
                stroke="rgba(8,60,47,0.08)"
                strokeDasharray="4 4"
              />
            ))}
            {/* Area */}
            <path
              d="M0,45 C80,35 120,95 200,90 C280,85 330,55 410,75 C490,95 520,55 580,55 C640,55 700,115 770,105 C830,95 870,115 900,120 L900,180 L0,180 Z"
              fill="rgba(14, 124, 107, 0.10)"
            />
            {/* Line */}
            <path
              d="M0,45 C80,35 120,95 200,90 C280,85 330,55 410,75 C490,95 520,55 580,55 C640,55 700,115 770,105 C830,95 870,115 900,120"
              fill="none"
              stroke="#083C2F"
              strokeWidth="2.5"
            />
            {/* Highlight vertical dashed line + glowing dot */}
            <line x1="580" y1="55" x2="580" y2="175" stroke="rgba(8,60,47,0.25)" strokeDasharray="4 4" />
            <circle cx="580" cy="55" r="8" fill="rgba(0,178,169,0.22)" />
            <circle cx="580" cy="55" r="4" fill="#083C2F" />
          </svg>

          {/* Floating Tooltip */}
          <div className="absolute left-[58%] top-0 -translate-x-1/2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-lg">
            <p className="text-[10px] text-slate-500">Live CMS Status</p>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-950">
                {stats.totalProjects} Projects
              </span>
              <span className="rounded bg-[#083C2F]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#083C2F]">
                Online
              </span>
            </div>
          </div>

          <div className="mt-2 flex justify-between text-[10px] text-slate-500 font-medium">
            {CHART_MONTHS.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>

        {/* Quick Shortcuts Row */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 text-[11px]">
          <Link href="/admin/about" className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-800 hover:border-[#083C2F]">
            Edit About &amp; Mission
          </Link>
          <Link href="/admin/major-projects" className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-800 hover:border-[#083C2F]">
            <Award className="h-3 w-3 text-[#083C2F]" />
            Major Projects
          </Link>
          <Link href="/admin/settings" className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-800 hover:border-[#083C2F]">
            Contact &amp; Maps Settings
          </Link>
        </div>
      </div>
    </div>
  );
}
