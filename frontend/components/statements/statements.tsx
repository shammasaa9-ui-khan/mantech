"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import {
  statementsHeaderData,
  statementsData,
} from "@/data/statements/statementData";

export default function StatementsSection() {
  const [openId, setOpenId] = useState<string | null>(statementsData[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-[#FAF3DF] text-[#083C2F] pt-28 sm:pt-32 pb-16 sm:pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="flex items-center gap-3">
            <span className="w-7 h-[2px] bg-[#0B7A69]" />
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0B7A69]">
              {statementsHeaderData.eyebrow}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#083C2F] mt-3 leading-tight">
            {statementsHeaderData.heading}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#083C2F]/80 leading-relaxed">
            {statementsHeaderData.introduction}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {statementsData.map((sec) => {
            const isOpen = openId === sec.id;
            return (
              <div
                key={sec.id}
                className="rounded-xl overflow-hidden border border-[#083C2F]/15 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggle(sec.id)}
                  className={`w-full flex items-center justify-between px-6 py-4 text-left font-bold text-base sm:text-lg transition-colors cursor-pointer ${
                    isOpen
                      ? "bg-[#083C2F] text-[#FAF3DF]"
                      : "bg-[#083C2F] text-[#FAF3DF] hover:bg-[#052920]"
                  }`}
                >
                  <span>{sec.title}</span>
                  {isOpen ? (
                    <Minus className="w-5 h-5 shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="p-6 sm:p-8 space-y-5 text-sm sm:text-base text-[#083C2F]/85 leading-relaxed">
                    {sec.intro && <p>{sec.intro}</p>}

                    {sec.bullets && (
                      <ul className="space-y-2.5 pl-1">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#0B7A69] mt-2 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {sec.subsections && (
                      <div className="space-y-4">
                        {sec.subsections.map((sub, idx) => (
                          <div key={idx}>
                            {sub.heading && (
                              <h3 className="font-extrabold text-[#083C2F] mb-1">
                                {sub.heading}
                              </h3>
                            )}
                            <p>{sub.text}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
