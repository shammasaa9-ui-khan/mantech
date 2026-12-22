import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Requirement() {
  return (
    <section className="w-full bg-[#FAF3DF] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 select-none">
      <div className="relative overflow-hidden max-w-5xl mx-auto rounded-2xl border border-[#FAF3DF]/20 bg-gradient-to-r from-[#02100B] via-[#05261D] to-[#083C2F] shadow-xl shadow-[#083C2F]/15 px-6 sm:px-12 py-12 sm:py-16 text-center text-[#FAF3DF]">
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

        <div className="relative z-10">
        {/* Top Tagline with Side Lines */}
        <div className="flex items-center justify-center gap-3">
          <span className="w-8 h-[1.5px] bg-[#FAF3DF]/60" />
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-[#FAF3DF]">
            WORK WITH MANTECH
          </span>
          <span className="w-8 h-[1.5px] bg-[#FAF3DF]/60" />
        </div>

        {/* Main Heading */}
        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#FAF3DF]">
          Have a Requirement?
        </h2>

        {/* Subtitle */}
        <p className="mt-4 text-sm sm:text-base text-[#FAF3DF]/80 max-w-xl mx-auto leading-relaxed">
          Tell us what you need. Our engineering team can help you find the
          right HDD and trenchless solution for your project.
        </p>

        {/* CTA Button */}
        <div className="mt-8">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 bg-[#FAF3DF] hover:bg-white text-[#083C2F] font-bold text-xs sm:text-sm tracking-wide px-7 py-3.5 rounded-xl shadow-md hover:scale-103 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <span>Contact MANTECH</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        </div>
      </div>
    </section>
  );
}
