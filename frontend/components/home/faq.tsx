"use client";

import React, { useState } from "react";
import { ChevronDown, CheckCircle2, Send } from "lucide-react";
import {
  faqData,
  faqHeaderData,
  FaqItem,
  FaqHeaderData,
} from "@/data/home/faqData";

interface FaqProps {
  items?: FaqItem[];
  header?: FaqHeaderData;
}

export default function Faq({
  items = faqData,
  header = faqHeaderData,
}: FaqProps) {
  const [openId, setOpenId] = useState<number | null>(1); // First open by default

  const toggleAccordion = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate submit
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 800);
  };

  return (
    <section
      id="faq"
      className="relative w-full bg-[#FAF3DF] text-[#083C2F] pt-2 sm:pt-4 pb-8 sm:pb-10 lg:pb-12 select-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. First: Heading Block */}
        <div className="mb-10 sm:mb-12 max-w-3xl">
          {/* Top Tag Pill */}
          <div className="inline-block px-5 py-1.5 rounded-full border border-[#083C2F]/20 bg-white shadow-xs text-xs font-bold tracking-widest text-[#083C2F] uppercase mb-4">
            {header.tag}
          </div>

          {/* Main Section Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#083C2F] tracking-tight leading-tight">
            <span>{header.titlePrefix}</span>{" "}
            {header.titleMain}
          </h2>

          {/* Subtitle Description */}
          {header.subtitle && (
            <p className="mt-3.5 text-sm sm:text-base text-[#083C2F]/75 leading-relaxed">
              {header.subtitle}
            </p>
          )}
        </div>

        {/* 2. Then: Both Accordion & Form side-by-side together */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: FAQ Accordion */}
          <div className="lg:col-span-7 space-y-3.5">
            {items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl bg-[#083C2F] border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? "border-[#FAF3DF]/30 shadow-lg ring-1 ring-[#FAF3DF]/20"
                      : "border-[#083C2F] shadow-sm hover:border-[#083C2F]/80"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left cursor-pointer transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-bold text-[#FAF3DF] pr-4">
                      {item.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[#FAF3DF] text-[#083C2F]"
                          : "bg-[#FAF3DF]/15 text-[#FAF3DF]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Collapsible Answer */}
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#FAF3DF]/85 leading-relaxed font-normal border-t border-[#FAF3DF]/15 animate-in fade-in duration-200">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: "Any Questions? Ask Us!!" Form Card (Sticky in position) */}
          <div className="lg:col-span-5 w-full lg:sticky lg:top-28 self-start">
            <div className="rounded-[32px] bg-[#083C2F] border border-[#083C2F] p-6 sm:p-8 md:p-9 shadow-2xl shadow-[#083C2F]/20 transition-all">
              {/* Form Top Header Pill */}
              <div className="w-full py-3.5 sm:py-4 px-5 sm:px-6 rounded-xl sm:rounded-2xl bg-[#00342B] border border-[#FAF3DF]/25 text-[#FAF3DF] text-center font-bold text-sm sm:text-base lg:text-lg tracking-wide shadow-md mb-5 sm:mb-8">
                {header.formHeader}
              </div>

              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-300">
                  <div className="w-14 h-14 rounded-full bg-[#FAF3DF]/20 text-[#FAF3DF] flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#FAF3DF]">
                    Message Sent Successfully!
                  </h3>
                  <p className="mt-2 text-sm text-[#FAF3DF]/75 max-w-xs">
                    Thank you for reaching out. Our engineering team will contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name Input */}
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Name*"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF3DF] border border-[#FAF3DF] text-sm text-[#083C2F] placeholder:text-[#083C2F]/60 focus:outline-none focus:ring-2 focus:ring-white transition-all font-medium"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Your Email*"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF3DF] border border-[#FAF3DF] text-sm text-[#083C2F] placeholder:text-[#083C2F]/60 focus:outline-none focus:ring-2 focus:ring-white transition-all font-medium"
                    />
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <input
                      type="tel"
                      placeholder="Mobile Number"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF3DF] border border-[#FAF3DF] text-sm text-[#083C2F] placeholder:text-[#083C2F]/60 focus:outline-none focus:ring-2 focus:ring-white transition-all font-medium"
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <textarea
                      required
                      rows={4}
                      placeholder="Enter your message*"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF3DF] border border-[#FAF3DF] text-sm text-[#083C2F] placeholder:text-[#083C2F]/60 focus:outline-none focus:ring-2 focus:ring-white transition-all resize-none font-medium"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-auto px-8 py-3.5 rounded-full bg-[#FAF3DF] hover:bg-white text-[#083C2F] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all hover:scale-103 active:scale-95 cursor-pointer disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <span>{header.submitButtonText}</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
