"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  LayoutGrid,
  Drill,
  Wrench,
  Recycle,
  Pickaxe,
  X,
} from "lucide-react";
import { assetsHeaderData, AssetItem } from "@/data/home/assetsData";

const FILTER_TABS = [
  { id: "all", label: "All Assets", icon: LayoutGrid },
  { id: "drilling", label: "Drilling Machinery", icon: Drill },
  { id: "pipeline", label: "Pipeline Equipment", icon: Wrench },
  { id: "mud", label: "Mud Recycling", icon: Recycle },
  { id: "excavation", label: "Excavation", icon: Pickaxe },
] as const;

type FilterId = (typeof FILTER_TABS)[number]["id"];

function matchesFilter(item: AssetItem, filter: FilterId): boolean {
  if (filter === "all") return true;
  const cat = item.category.toLowerCase();
  const title = item.title.toLowerCase();
  switch (filter) {
    case "drilling":
      return cat.includes("drilling") || title.includes("rig") || title.includes("hdd");
    case "pipeline":
      return cat.includes("pipeline") || cat.includes("navigation") || title.includes("pipe");
    case "mud":
      return cat.includes("fluid") || cat.includes("slurry") || title.includes("mud");
    case "excavation":
      return cat.includes("excavation") || cat.includes("earthworks");
    default:
      return true;
  }
}

const UPLOADED_ASSETS: AssetItem[] = [
  {
    id: 1,
    number: "01",
    title: "Ditch Witch JT4020 Mach 1",
    category: "HEAVY DRILLING MACHINERY",
    description:
      "High-thrust horizontal directional drilling rig equipped for complex geological formations and long-distance crossings.",
    image: "/images/assets/asset-1.webp",
  },
  {
    id: 2,
    number: "02",
    title: "Ditch Witch JT4020 AT",
    category: "HEAVY DRILLING MACHINERY",
    description:
      "All-terrain horizontal directional drilling system engineered for hard rock and challenging ground conditions.",
    image: "/images/assets/asset-2.webp",
  },
  {
    id: 3,
    number: "03",
    title: "Ditch Witch JT3020 All Terrain",
    category: "HEAVY DRILLING MACHINERY",
    description:
      "Versatile mid-size all-terrain directional drill delivering high torque and precision in urban and rocky strata.",
    image: "/images/assets/asset-3.webp",
  },
  {
    id: 4,
    number: "04",
    title: "HDPE Butt Fusion Welding Machine",
    category: "PIPELINE INSTALLATION UNITS",
    description:
      "Hydraulic butt fusion welding system for high-integrity, leak-free HDPE pipeline jointing up to large diameters.",
    image: "/images/assets/asset-4.webp",
  },
  {
    id: 5,
    number: "05",
    title: "HDD Drilling Bits & Reamers",
    category: "SITE PREPARATION & EARTHWORKS",
    description:
      "Heavy-duty rock bits, tri-cone cutters, and hole-opening reamers built for maximum penetration and durability.",
    image: "/images/assets/asset-5.webp",
  },
  {
    id: 6,
    number: "06",
    title: "Mincon Hard Rock HDD System",
    category: "HEAVY DRILLING MACHINERY",
    description:
      "Pneumatic DTH hammer and hard-rock directional drilling assembly for extreme bedrock crossings.",
    image: "/images/assets/asset-6.webp",
  },
  {
    id: 7,
    number: "07",
    title: "Drilling Fluid Mixing System",
    category: "FLUID MANAGEMENT & RECYCLING",
    description:
      "High-capacity Ditch Witch bentonite mud mixing and fluid management plant for clean, eco-friendly operations.",
    image: "/images/assets/asset-7.webp",
  },
  {
    id: 8,
    number: "08",
    title: "FS P-Scan Digital Guidance System",
    category: "NAVIGATION & PRECISION TOOLS",
    description:
      "Advanced electromagnetic walk-over locating and telemetry system for millimeter-precise bore tracking.",
    image: "/images/assets/asset-8.webp",
  },
  {
    id: 9,
    number: "09",
    title: "HDD Hole Openers & Reamers",
    category: "SITE PREPARATION & EARTHWORKS",
    description:
      "Heavy-duty fluted and barrel reamers engineered for efficient borehole enlargement and pullback stability.",
    image: "/images/assets/asset-9.webp",
  },
];

export default function AssetsPageSection() {
  const [assetsList, setAssetsList] = useState<AssetItem[]>(UPLOADED_ASSETS);
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [selectedAsset, setSelectedAsset] = useState<AssetItem | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/assets")
      .then((res) => res.json())
      .then((json) => {
        if (active && json.success && Array.isArray(json.data) && json.data.length > 0) {
          setAssetsList(
            json.data.map((item: AssetItem & { _id?: string }, idx: number) => ({
              id: idx + 1,
              number: item.number || String(idx + 1).padStart(2, "0"),
              title: item.title,
              category: item.category,
              description: item.description,
              image: item.image,
            }))
          );
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const filteredAssets = useMemo(
    () => assetsList.filter((item) => matchesFilter(item, activeFilter)),
    [assetsList, activeFilter]
  );

  return (
    <section className="relative w-full bg-[#FAF3DF] text-[#083C2F] pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden select-none">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#083C2F]/70">
            {assetsHeaderData.tag}
          </span>

          <div className="mt-2 flex items-center justify-center gap-4 sm:gap-6">
            <span className="hidden sm:block w-12 md:w-20 h-[1.5px] bg-[#083C2F]/35" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#083C2F] tracking-tight">
              {assetsHeaderData.heading}
            </h1>
            <span className="hidden sm:block w-12 md:w-20 h-[1.5px] bg-[#083C2F]/35" />
          </div>

          {assetsHeaderData.subtitle && (
            <p className="mt-3 text-sm sm:text-base text-[#083C2F]/75 max-w-2xl mx-auto leading-relaxed">
              {assetsHeaderData.subtitle}
            </p>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10 sm:mb-12">
          {FILTER_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-bold transition-all duration-200 cursor-pointer shadow-xs ${
                  isActive
                    ? "bg-[#083C2F] text-[#FAF3DF] shadow-md"
                    : "bg-white/85 hover:bg-white text-[#083C2F] border border-[#083C2F]/20"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Compact Asset Cards Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredAssets.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-2xl border-2 border-[#083C2F] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Full-Machine Visible Image Container (object-contain) */}
              {item.image && (
                <div className="relative w-full aspect-[16/10] bg-white p-3 sm:p-4 overflow-hidden">
                  <div className="relative w-full h-full">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              )}

              {/* Bottom Card Details + View Details Button */}
              <div className="p-4 sm:p-5 bg-[#083C2F] border-t border-black/20 flex flex-col justify-between gap-3 flex-1">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E5C158]">
                      {item.category}
                    </span>
                    <span className="w-5 h-[1px] bg-[#E5C158]/40" />
                  </div>
                  <h2 className="text-base sm:text-lg font-black text-[#FAF3DF] mt-1 leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#FAF3DF]/80 mt-1 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedAsset(item)}
                  className="shrink-0 inline-flex items-center gap-1.5 bg-[#FAF3DF] hover:bg-[#E5C158] text-[#083C2F] font-bold text-xs px-4 py-2 rounded-full shadow-sm hover:scale-103 active:scale-95 transition-all cursor-pointer self-start"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Asset Details Modal */}
      {selectedAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedAsset.title}
          onClick={() => setSelectedAsset(null)}
          className="fixed inset-0 z-[90] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#FAF3DF] text-[#083C2F] rounded-2xl overflow-hidden shadow-2xl border border-[#083C2F]/20 animate-in zoom-in-95 duration-200"
          >
            <button
              type="button"
              onClick={() => setSelectedAsset(null)}
              aria-label="Close modal"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#083C2F] text-[#FAF3DF] hover:bg-[#052920] flex items-center justify-center shadow-md cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {selectedAsset.image && (
              <div className="relative w-full aspect-[16/10] bg-white p-4">
                <Image
                  src={selectedAsset.image}
                  alt={selectedAsset.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-contain"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#083C2F]/65">
                {selectedAsset.number} • {selectedAsset.category}
              </span>
              <h3 className="text-2xl font-black text-[#083C2F] mt-1">
                {selectedAsset.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#083C2F]/85 leading-relaxed text-justify">
                {selectedAsset.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
