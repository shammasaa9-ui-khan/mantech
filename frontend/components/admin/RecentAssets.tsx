"use client";

import React from "react";
import Link from "next/link";
import { Layers, Plus, ArrowUpRight, FileSpreadsheet, Image as ImageIcon, Box } from "lucide-react";

export interface AssetItem {
  id: string | number;
  title: string;
  type?: string;
  category?: string;
  file_url?: string;
  created_at?: string;
}

interface RecentAssetsProps {
  assets: AssetItem[];
  isLoading?: boolean;
}

export default function RecentAssets({
  assets,
  isLoading = false,
}: RecentAssetsProps) {
  const getAssetIcon = (type?: string) => {
    switch (type?.toLowerCase()) {
      case "image":
      case "photo":
        return <ImageIcon className="h-4 w-4 text-teal-600" />;
      case "document":
      case "pdf":
      case "sheet":
        return <FileSpreadsheet className="h-4 w-4 text-amber-600" />;
      default:
        return <Box className="h-4 w-4 text-slate-600" />;
    }
  };

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Recently Added Assets</h2>
            <p className="text-xs text-slate-500">
              Corporate assets, media files and specifications
            </p>
          </div>
        </div>
        <Link
          href="/admin/assets"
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
        ) : assets && assets.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {assets.map((asset) => (
              <div
                key={asset.id}
                className="group flex items-center justify-between py-3 transition-colors hover:bg-slate-50/60"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100">
                    {getAssetIcon(asset.type)}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-teal-600">
                      {asset.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {asset.category || "Resource"} {asset.type ? `• ${asset.type}` : ""}
                    </p>
                  </div>
                </div>

                <div className="text-xs font-medium text-slate-400">
                  {asset.created_at
                    ? new Date(asset.created_at).toLocaleDateString()
                    : "Active"}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Clean Empty State */
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-10 px-4 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400 shadow-2xs">
              <Layers className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-slate-800">
              No assets uploaded yet
            </h3>
            <p className="mt-1 max-w-xs text-xs text-slate-500">
              Your asset repository is currently empty. Upload company documents, technical specs or media.
            </p>
            <Link
              href="/admin/assets"
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-teal-700"
            >
              <Plus className="h-3.5 w-3.5" />
              Upload Asset
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
