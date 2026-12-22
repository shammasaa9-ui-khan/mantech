import { ClipboardCheck, Compass, Truck, Headphones } from "lucide-react";

const STEPS = [
  {
    num: "01",
    icon: ClipboardCheck,
    title: "Understand Your Requirements",
    desc: "We assess your site conditions, crossing length, pipe diameter, and utility specifications to plan the right trenchless HDD approach.",
  },
  {
    num: "02",
    icon: Compass,
    title: "Deploy the Right Fleet",
    desc: "We mobilize high-tonnage Ditch Witch rigs, DigiTrak guidance systems, and closed-loop mud recycling units tailored to your terrain.",
  },
  {
    num: "03",
    icon: Truck,
    title: "Quality & Timely Execution",
    desc: "Every borehole and pipe pullback is executed with millimeter precision, strict safety compliance, and on-time project delivery.",
  },
  {
    num: "04",
    icon: Headphones,
    title: "Dedicated Support",
    desc: "From initial survey to final commissioning, our engineering team stays connected 24/7 to ensure a smooth and reliable operation.",
  },
];

export default function HowWeServe() {
  return (
    <section className="relative w-full bg-gradient-to-br from-[#02100B] via-[#05261D] to-[#083C2F] text-[#FAF3DF] py-16 sm:py-20 lg:py-24 overflow-hidden select-none">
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

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Top Tagline & Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1.5px] bg-[#FAF3DF]/70" />
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FAF3DF]/80">
              HOW WE SERVE
            </span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12]">
            <span className="block text-white">Precision Engineering.</span>
            <span className="block text-[#FAF3DF]">Built for every project.</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#FAF3DF]/80 leading-relaxed">
            We deliver dependable Horizontal Directional Drilling (HDD) and
            trenchless solutions with high standards of safety, quality control,
            and timely execution.
          </p>
        </div>

        {/* 4-Card Process Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="group relative rounded-lg border border-[#FAF3DF]/20 bg-[#083C2F]/60 hover:bg-[#083C2F]/90 hover:border-[#FAF3DF]/45 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-lg"
              >
                {/* Top Row: Number & Icon */}
                <div className="flex items-start justify-between">
                  <span className="text-xs font-extrabold tracking-widest text-[#FAF3DF]/75">
                    {step.num}
                  </span>
                  <div className="w-9 h-9 rounded-md border border-[#FAF3DF]/20 bg-[#FAF3DF]/5 flex items-center justify-center text-[#FAF3DF]/85 group-hover:text-white group-hover:border-[#FAF3DF]/40 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                {/* Bottom Content: Title & Description */}
                <div className="mt-12">
                  <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-[#FAF3DF]/75 leading-relaxed text-justify">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
