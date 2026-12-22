import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Requirement() {
  return (
    <section className="w-full bg-[#FAF3DF] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-5xl mx-auto rounded-2xl border border-[#083C2F]/15 bg-white/80 shadow-xl shadow-[#083C2F]/5 px-6 sm:px-12 py-12 sm:py-16 text-center">
        {/* Top Tagline with Side Lines */}
        <div className="flex items-center justify-center gap-3">
          <span className="w-8 h-[1.5px] bg-[#083C2F]/60" />
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-[#083C2F]">
            WORK WITH MANTECH
          </span>
          <span className="w-8 h-[1.5px] bg-[#083C2F]/60" />
        </div>

        {/* Main Heading */}
        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#083C2F]">
          Have a Requirement?
        </h2>

        {/* Subtitle */}
        <p className="mt-4 text-sm sm:text-base text-[#083C2F]/75 max-w-xl mx-auto leading-relaxed">
          Tell us what you need. Our engineering team can help you find the
          right HDD and trenchless solution for your project.
        </p>

        {/* CTA Button */}
        <div className="mt-8">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 bg-[#083C2F] hover:bg-[#052920] text-[#FAF3DF] font-bold text-xs sm:text-sm tracking-wide px-7 py-3.5 rounded-xl shadow-md hover:scale-103 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <span>Contact MANTECH</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
