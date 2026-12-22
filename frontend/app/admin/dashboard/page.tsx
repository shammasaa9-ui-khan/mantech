"use client";

import React, { useEffect, useState } from "react";
import {
  Layers,
  FolderGit2,
  Award,
  Quote,
  Mail,
  Globe,
  RefreshCw,
  AlertCircle,
  Database,
  CheckCircle,
} from "lucide-react";

import DashboardCard from "@/components/admin/DashboardCard";
import RecentProjects, { ProjectItem } from "@/components/admin/RecentProjects";
import RecentAssets, { AssetItem } from "@/components/admin/RecentAssets";
import RecentMessages, { ContactMessageItem } from "@/components/admin/RecentMessages";
import ContentOverview from "@/components/admin/ContentOverview";
import QuickActions from "@/components/admin/QuickActions";
import WeeklyPulse from "@/components/admin/WeeklyPulse";

interface DashboardStats {
  totalAssets: number;
  totalProjects: number;
  majorProjects: number;
  totalStatements: number;
  contactMessages: number;
  websiteSections: number;
}

interface OverviewData {
  stats: DashboardStats;
  recentProjects: ProjectItem[];
  recentAssets: AssetItem[];
  recentMessages: ContactMessageItem[];
  websiteSections: Array<{ key: string; name: string; status: string }>;
  isDatabaseConnected?: boolean;
}

const initialStats: DashboardStats = {
  totalAssets: 0,
  totalProjects: 0,
  majorProjects: 0,
  totalStatements: 0,
  contactMessages: 0,
  websiteSections: 6,
};

export default function AdminDashboardPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setError(null);
      const res = await fetch("/api/dashboard/overview");
      if (!res.ok) {
        throw new Error(`Failed to fetch overview: ${res.statusText}`);
      }
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      } else {
        throw new Error(json.message || "Invalid response format");
      }
    } catch (err) {
      console.error("Dashboard overview fetch error:", err);
      setError(
        err instanceof Error ? err.message : "Error connecting to backend API"
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchDashboardData();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchDashboardData();
  };

  const stats = data?.stats || initialStats;

  return (
    <div className="space-y-6">
      {/* Top Controls & Status Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-800">
            MANTECH Control Center
          </span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 border border-teal-200">
            <CheckCircle className="h-3 w-3 text-teal-600" />
            Live Dashboard
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isRefreshing || isLoading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-slate-500 ${
                isRefreshing ? "animate-spin" : ""
              }`}
            />
            <span>Refresh Data</span>
          </button>
        </div>
      </div>

      {/* Database Connection Notice */}
      <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600 border border-teal-100">
            <Database className="h-4.5 w-4.5" />
          </div>
          <div className="text-xs">
            <p className="font-bold text-slate-900">
              Database Status:{" "}
              <span className="text-teal-700">
                {data?.isDatabaseConnected ? "Supabase Connected" : "Zero-Count Baseline"}
              </span>
            </p>
            <p className="text-slate-500">
              {data?.isDatabaseConnected
                ? "Reading real counts from database tables."
                : "No dummy data. All statistics accurately reflect zero records until populated."}
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          Ready for Operations
        </span>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
            <span>Notice: {error} (Serving baseline dashboard)</span>
          </div>
          <button
            onClick={handleRefresh}
            className="font-semibold underline hover:text-amber-900"
          >
            Retry
          </button>
        </div>
      )}

      {/* Top Metrics Row: Weekly Pulse + 4 Key Stat Cards (SiteSetu Reference Style) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <WeeklyPulse />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 gap-4">
          <DashboardCard
            title="Total Assets"
            value={isLoading ? "..." : stats.totalAssets}
            icon={Layers}
            subtitle="Uploaded resources"
            href="/admin/assets"
            colorScheme="blue"
          />
          <DashboardCard
            title="Total Projects"
            value={isLoading ? "..." : stats.totalProjects}
            icon={FolderGit2}
            subtitle="Active undertakings"
            href="/admin/projects"
            colorScheme="teal"
          />
          <DashboardCard
            title="Major Projects"
            value={isLoading ? "..." : stats.majorProjects}
            icon={Award}
            subtitle="Flagship contracts"
            href="/admin/major-projects"
            colorScheme="purple"
          />
          <DashboardCard
            title="Contact Messages"
            value={isLoading ? "..." : stats.contactMessages}
            icon={Mail}
            subtitle="Inquiries pending"
            href="/admin/messages"
            colorScheme="orange"
          />
        </div>
      </div>

      {/* Secondary 2 Stats: Statements & Web Sections */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <DashboardCard
          title="Total Statements"
          value={isLoading ? "..." : stats.totalStatements}
          icon={Quote}
          subtitle="Corporate vision & mission values"
          href="/admin/statements"
          colorScheme="teal"
        />
        <DashboardCard
          title="Website Content Sections"
          value={isLoading ? "..." : stats.websiteSections}
          icon={Globe}
          subtitle="Active modules on public website"
          href="/admin/website-overview"
          colorScheme="green"
        />
      </div>

      {/* Quick Actions (SiteSetu 6-tile style) */}
      <QuickActions />

      {/* Middle Grid: Recent Projects & Recently Added Assets */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentProjects
          projects={data?.recentProjects || []}
          isLoading={isLoading}
        />
        <RecentAssets
          assets={data?.recentAssets || []}
          isLoading={isLoading}
        />
      </div>

      {/* Bottom Grid: Recent Messages & Website Content Overview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentMessages
          messages={data?.recentMessages || []}
          isLoading={isLoading}
        />
        <ContentOverview
          sections={data?.websiteSections || []}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
