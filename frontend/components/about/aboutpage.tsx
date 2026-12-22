import { ShieldCheck, Truck, Award } from "lucide-react";
import { aboutPageData } from "@/data/about/aboutpageData";

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "CERTIFIED HDD ENGINEERING",
    subtitle: "Millimeter-Precise DigiTrak Guidance",
  },
  {
    icon: Truck,
    title: "COMPREHENSIVE HEAVY FLEET",
    subtitle: "Rapid Mobilization Across Oman & GCC",
  },
  {
    icon: Award,
    title: "20+ YEARS OF EXPERTISE",
    subtitle: "Eco-Friendly & Minimal Disruption",
  },
];

const CAPABILITIES = [
  {
    num: "01",
    title: "HORIZONTAL DIRECTIONAL DRILLING",
    desc: "Advanced trenchless underground crossings for oil, gas, water, power, and telecom pipelines.",
  },
  {
    num: "02",
    title: "SUSTAINABLE & COST-EFFECTIVE",
    desc: "Eliminates road damage, traffic congestion, and costly open-cut excavation.",
  },
  {
    num: "03",
    title: "TURNKEY UTILITY INSTALLATIONS",
    desc: "End-to-end execution backed by experienced professionals and modern machinery.",
  },
];

export default function AboutPage() {
  const { about } = aboutPageData;
  const leadParagraph = about.paragraphs[0] ?? "";
  const restParagraphs = about.paragraphs.slice(1).join(" ");

  return (
    <section className="w-full bg-[#FAF3DF] text-[#083C2F] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN: Tag, Big Heading, Accent Bar, Subtitle & Feature Card */}
          <div className="lg:col-span-5">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#083C2F]/75">
              {about.label}
            </span>

            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[#083C2F] leading-[1.12]">
              {about.title}
            </h1>

            <div className="w-12 h-1 bg-[#083C2F] rounded-full mt-5" />

            <p className="mt-5 text-xs sm:text-sm uppercase tracking-widest text-[#083C2F]/75 leading-relaxed font-medium">
              A COMPLETE RANGE OF TRENCHLESS &amp; HDD SOLUTIONS FOR MODERN INFRASTRUCTURE.
            </p>

            {/* 3-Row Feature Card (Dark Green Gradient + Grid) */}
            <div className="relative mt-8 rounded-2xl border border-[#FAF3DF]/20 bg-gradient-to-r from-[#02100B] via-[#05261D] to-[#083C2F] shadow-md overflow-hidden text-[#FAF3DF]">
              {/* Subtle architectural grid background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #FAF3DF 1px, transparent 1px), linear-gradient(to bottom, #FAF3DF 1px, transparent 1px)",
                  backgroundSize: "64px 64px",
                }}
              />
              <div className="relative z-10 divide-y divide-[#FAF3DF]/15">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-4 p-4 sm:p-5"
                    >
                      <div className="w-10 h-10 rounded-full bg-[#FAF3DF]/15 text-[#FAF3DF] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#FAF3DF]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#FAF3DF]/80 mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Lead Quote with Left Bar, Body Paragraphs & Numbered List */}
          <div className="lg:col-span-7">
            <div className="border-l-2 border-[#083C2F] pl-5">
              <p className="text-base sm:text-lg font-bold text-[#083C2F] leading-relaxed text-justify">
                {leadParagraph}
              </p>
            </div>

            {restParagraphs && (
              <p className="mt-6 text-sm sm:text-base text-[#083C2F]/80 leading-relaxed text-justify">
                {restParagraphs}
              </p>
            )}

            {/* Numbered Rows (01, 02, 03) */}
            <div className="mt-10 border-t border-[#083C2F]/15 divide-y divide-[#083C2F]/15">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.num}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-1 text-xs font-extrabold tracking-widest text-[#083C2F]/70">
                    {cap.num}
                  </span>
                  <h4 className="sm:col-span-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#083C2F]">
                    {cap.title}
                  </h4>
                  <p className="sm:col-span-7 text-xs sm:text-sm text-[#083C2F]/75 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Divider Bar */}
        <div className="mt-14 pt-5 border-t border-[#083C2F]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#083C2F]/70">
          <span>MANTECH — TRENCHLESS INFRASTRUCTURE SOLUTIONS</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#083C2F]" />
            <span>PRECISION · SAFETY · EXCELLENCE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
