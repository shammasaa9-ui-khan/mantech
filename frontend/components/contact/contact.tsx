"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Navigation,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { contactData } from "@/data/contact/contactData";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    service: "",
    email: "",
    newsletter: false,
    description: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email) return;
    setIsSubmitted(true);
    setFormData({
      firstName: "",
      lastName: "",
      service: "",
      email: "",
      newsletter: false,
      description: "",
    });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const { branchCard } = contactData;

  return (
    <div className="w-full bg-[#FAF3DF] text-[#083C2F] select-none">
      {/* ========================================================= */}
      {/* 1. EDITORIAL CONTACT SECTION (Contact Us + Underline Form) */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-28 sm:pt-32 pb-16 sm:pb-20">
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-[#083C2F] leading-none">
          {contactData.heading}
        </h1>

        <div className="mt-8 sm:mt-10 rounded-2xl border border-[#083C2F]/15 bg-[#FAF3DF] shadow-lg p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Meta Info */}
          <div className="lg:col-span-3 space-y-6 text-xs sm:text-sm text-[#083C2F]/80 font-medium">
            <div>
              <p className="text-[#083C2F] font-semibold">{contactData.location}</p>
              <p className="mt-0.5">{contactData.year}</p>
            </div>

            <div>
              <p className="text-[#083C2F] font-semibold">{contactData.hoursTitle}</p>
              <p className="mt-0.5">{contactData.hoursDays}</p>
              <p>{contactData.hoursTime}</p>
            </div>
          </div>

          {/* Right Underline Form */}
          <div className="lg:col-span-9">
            {isSubmitted ? (
              <div className="py-10 px-6 rounded-2xl border border-[#083C2F]/20 bg-white/60 flex flex-col items-center text-center">
                <CheckCircle2 className="w-10 h-10 text-[#083C2F] mb-3" />
                <h3 className="text-xl font-bold text-[#083C2F]">
                  Message Sent Successfully!
                </h3>
                <p className="mt-1.5 text-sm text-[#083C2F]/75 max-w-md">
                  Thank you for contacting MANTECH. Our engineering team will get
                  back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#083C2F] mb-3">
                    Name (required)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs text-[#083C2F]/70 mb-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({ ...formData, firstName: e.target.value })
                        }
                        className="w-full bg-transparent border-b border-[#083C2F]/40 focus:border-[#083C2F] py-2 text-sm text-[#083C2F] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#083C2F]/70 mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                        className="w-full bg-transparent border-b border-[#083C2F]/40 focus:border-[#083C2F] py-2 text-sm text-[#083C2F] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#083C2F]/70 mb-1">
                    Service
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-[#083C2F]/40 focus:border-[#083C2F] py-2 text-sm text-[#083C2F] focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="">Select a service</option>
                    {contactData.services.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#083C2F] mb-1">
                    Email (required)
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-[#083C2F]/40 focus:border-[#083C2F] py-2 text-sm text-[#083C2F] focus:outline-none transition-colors"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs text-[#083C2F]/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.newsletter}
                    onChange={(e) =>
                      setFormData({ ...formData, newsletter: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#083C2F] rounded-full cursor-pointer"
                  />
                  <span>Sign up for news and updates</span>
                </label>

                <div>
                  <label className="block text-xs text-[#083C2F]/70 mb-1">
                    Project description
                  </label>
                  <textarea
                    rows={2}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-[#083C2F]/40 focus:border-[#083C2F] py-2 text-sm text-[#083C2F] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-[#083C2F] hover:bg-[#052920] text-[#FAF3DF] font-bold text-xs sm:text-sm px-8 py-3 rounded-full shadow-md hover:scale-103 active:scale-95 transition-all cursor-pointer"
                  >
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>
          </div>

          {/* Right Column: Embedded Google Map */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[360px] w-full rounded-2xl overflow-hidden border border-[#FAF3DF]/30 shadow-[0_0_45px_rgba(250,243,223,0.08)] bg-[#041D15]">
              <iframe
                title="MANTECH Location - Al Maabela, Seeb, Muscat, Oman"
                src="https://www.google.com/maps?q=Al+Maabela,+Seeb,+Muscat,+Oman&output=embed"
                className="w-full h-full min-h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. BRANCH / OFFICE CONTACT SHOWCASE (Logo Left + Card Right) */}
      {/* ========================================================= */}
      <section className="relative w-full bg-gradient-to-br from-[#02100B] via-[#05261D] to-[#083C2F] text-[#FAF3DF] py-16 sm:py-20 lg:py-24 overflow-hidden">
        {/* Subtle diagonal ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 bg-[#FAF3DF]/5 rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 bg-[#FAF3DF]/5 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Glowing Branch Contact Card */}
          <div className="lg:col-span-6">
            <div className="h-full w-full rounded-2xl bg-[#041D15]/85 backdrop-blur-md text-[#FAF3DF] p-6 sm:p-8 shadow-[0_0_45px_rgba(250,243,223,0.08)] border border-[#FAF3DF]/30 flex flex-col justify-between">
          {/* Top Badge */}
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FAF3DF]/15 border border-[#FAF3DF]/25 text-[10px] font-extrabold uppercase tracking-widest text-[#FAF3DF]">
            {branchCard.badge}
          </span>

          {/* Company / Branch Name */}
          <h2 className="mt-4 text-xl sm:text-2xl font-black text-white leading-snug pb-4 border-b border-[#FAF3DF]/15">
            {branchCard.name}
          </h2>

          {/* Contact Details */}
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-[#FAF3DF]/15 border border-[#FAF3DF]/20 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-[#FAF3DF]" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#FAF3DF]/65">
                  Contact Number
                </p>
                <a
                  href={branchCard.phoneHref}
                  className="text-sm sm:text-base font-extrabold text-white hover:underline"
                >
                  {branchCard.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-[#FAF3DF]/15 border border-[#FAF3DF]/20 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-[#FAF3DF]" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#FAF3DF]/65">
                  Email Address
                </p>
                <a
                  href={branchCard.emailHref}
                  className="text-sm sm:text-base font-extrabold text-white hover:underline"
                >
                  {branchCard.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-[#FAF3DF]/15 border border-[#FAF3DF]/20 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-[#FAF3DF]" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#FAF3DF]/65">
                  Location / Address
                </p>
                <p className="text-sm font-bold text-white leading-snug">
                  {branchCard.address}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-[#FAF3DF]/15 border border-[#FAF3DF]/20 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-[#FAF3DF]" />
              </div>
              <p className="text-sm font-bold text-white">{branchCard.hours}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <a
              href={branchCard.phoneHref}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#FAF3DF] hover:bg-white text-[#083C2F] font-bold text-xs transition-all shadow-sm cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Office</span>
            </a>

            <a
              href={branchCard.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20BA5C] text-white font-bold text-xs transition-all shadow-sm cursor-pointer"
            >
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="mt-3 flex justify-center">
            <a
              href={branchCard.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 py-2.5 px-6 rounded-xl border border-[#FAF3DF]/25 hover:border-[#FAF3DF]/50 bg-[#FAF3DF]/5 hover:bg-[#FAF3DF]/10 text-[#FAF3DF] font-bold text-xs transition-all cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Navigation className="w-3.5 h-3.5" />
                <span>Google Maps Directions</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 opacity-75" />
            </a>
          </div>
          </div>
          </div>

          {/* Right Column: Embedded Google Map */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[360px] w-full rounded-2xl overflow-hidden border border-[#FAF3DF]/30 shadow-[0_0_45px_rgba(250,243,223,0.08)] bg-[#041D15]">
              <iframe
                title="MANTECH Location - Al Maabela, Seeb, Muscat, Oman"
                src="https://www.google.com/maps?q=Al+Maabela,+Seeb,+Muscat,+Oman&output=embed"
                className="w-full h-full min-h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
