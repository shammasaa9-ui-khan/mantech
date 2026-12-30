"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function DirectInquiry() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "direct_inquiry",
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: formData.message,
        }),
      });
      if (res.ok) {
        setIsSubmitted(true);
        setFormData({ name: "", phone: "", email: "", message: "" });
        setTimeout(() => setIsSubmitted(false), 5000);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="inquiry"
      className="relative w-full bg-[#FAF3DF] text-[#083C2F] pt-6 sm:pt-8 lg:pt-10 pb-16 sm:pb-20 lg:pb-24 select-none"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title (Placed Outside the card on cream background) */}
        <div className="text-center mt-4 sm:mt-6 mb-6 sm:mb-8">
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-black tracking-tight text-[#083C2F] leading-tight">
            Direct Inquiry
          </h2>
        </div>

        {/* Centered Direct Inquiry Card (Green Theme with Cream Inputs & Text) */}
        <div className="bg-[#083C2F] rounded-2xl sm:rounded-[36px] border border-[#083C2F] p-4 sm:p-10 md:p-12 shadow-2xl shadow-[#083C2F]/20 text-[#FAF3DF]">
          {isSubmitted ? (
            <div className="py-12 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-[#FAF3DF]/20 text-[#FAF3DF] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold text-[#FAF3DF]">
                Inquiry Submitted Successfully!
              </h3>
              <p className="mt-2 text-sm text-[#FAF3DF]/75 max-w-sm">
                Thank you for reaching out to Mantech. Our engineering team will review your requirement and contact you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-6">
              {/* Row 1: Your Name & Phone Number (2 Columns on tablet/desktop) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
                {/* YOUR NAME */}
                <div>
                  <label className="block text-[11px] sm:text-sm font-bold uppercase tracking-wider text-[#FAF3DF] mb-1 sm:mb-2">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3.5 sm:px-5 py-2 sm:py-3.5 rounded-lg sm:rounded-2xl bg-[#FAF3DF] border border-[#FAF3DF] text-xs sm:text-sm text-[#083C2F] placeholder:text-[#083C2F]/50 focus:outline-none focus:ring-2 focus:ring-white transition-all font-medium"
                  />
                </div>

                {/* PHONE NUMBER */}
                <div>
                  <label className="block text-[11px] sm:text-sm font-bold uppercase tracking-wider text-[#FAF3DF] mb-1 sm:mb-2">
                    PHONE NUMBER *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+968 Phone number"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-3.5 sm:px-5 py-2 sm:py-3.5 rounded-lg sm:rounded-2xl bg-[#FAF3DF] border border-[#FAF3DF] text-xs sm:text-sm text-[#083C2F] placeholder:text-[#083C2F]/50 focus:outline-none focus:ring-2 focus:ring-white transition-all font-medium"
                  />
                </div>
              </div>

              {/* Row 2: EMAIL ADDRESS (OPTIONAL) */}
              <div>
                <label className="block text-[11px] sm:text-sm font-bold uppercase tracking-wider text-[#FAF3DF] mb-1 sm:mb-2">
                  EMAIL ADDRESS (OPTIONAL)
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-3.5 sm:px-5 py-2 sm:py-3.5 rounded-lg sm:rounded-2xl bg-[#FAF3DF] border border-[#FAF3DF] text-xs sm:text-sm text-[#083C2F] placeholder:text-[#083C2F]/50 focus:outline-none focus:ring-2 focus:ring-white transition-all font-medium"
                />
              </div>

              {/* Row 3: REQUIREMENT / MESSAGE */}
              <div>
                <label className="block text-[11px] sm:text-sm font-bold uppercase tracking-wider text-[#FAF3DF] mb-1 sm:mb-2">
                  REQUIREMENT / MESSAGE *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us about your project or requirements..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-3.5 sm:px-5 py-2 sm:py-3.5 rounded-lg sm:rounded-2xl bg-[#FAF3DF] border border-[#FAF3DF] text-xs sm:text-sm text-[#083C2F] placeholder:text-[#083C2F]/50 focus:outline-none focus:ring-2 focus:ring-white transition-all font-medium resize-none"
                />
              </div>

              {/* Submit Button (Full Width Solid Pill Matching Reference) */}
              <div className="pt-1 sm:pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 sm:py-4 rounded-full sm:rounded-2xl bg-[#FAF3DF] hover:bg-white text-[#083C2F] font-black text-xs sm:text-base tracking-wide shadow-md transition-all hover:scale-[1.008] active:scale-[0.99] cursor-pointer disabled:opacity-70 text-center"
                >
                  {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </section>
  );
}
