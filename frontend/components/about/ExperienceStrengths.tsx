import React from "react";
import { CheckCircle2, Award, ShieldCheck } from "lucide-react";
import { aboutPageData } from "@/data/about/aboutpageData";

export default function ExperienceStrengths() {
  const { managementExperience, strengths } = aboutPageData;

  return (
    <section className="w-full bg-[#FAF3DF] text-[#083C2F] pt-0 -mt-6 sm:-mt-8 pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {/* Section 4 – Management Experience */}
        <div className="bg-gradient-to-br from-[#02100B] via-[#05261D] to-[#083C2F] text-[#FAF3DF] rounded-2xl border border-[#083C2F] p-7 sm:p-9 shadow-sm">
          <div className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#FAF3DF]/80">
            <Award className="w-4 h-4" />
            <span>{managementExperience.label}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#FAF3DF] mt-2">
            {managementExperience.title}
          </h2>
          <ul className="mt-6 space-y-3.5">
            {managementExperience.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#FAF3DF]/90">
                <CheckCircle2 className="w-5 h-5 text-[#FAF3DF] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 5 – Our Strengths */}
        <div className="bg-gradient-to-br from-[#02100B] via-[#05261D] to-[#083C2F] text-[#FAF3DF] rounded-2xl border border-[#083C2F] p-7 sm:p-9 shadow-sm">
          <div className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#FAF3DF]/80">
            <ShieldCheck className="w-4 h-4" />
            <span>{strengths.label}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#FAF3DF] mt-2">
            {strengths.title}
          </h2>
          <ul className="mt-6 space-y-3.5">
            {strengths.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#FAF3DF]/90">
                <CheckCircle2 className="w-5 h-5 text-[#FAF3DF] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
