import { aboutPageData } from "@/data/about/aboutpageData";

export default function MissionVision() {
  const { mission, vision } = aboutPageData;

  return (
    <section className="relative w-full overflow-hidden select-none">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* LEFT HALF: MISSION (Dark Green Gradient with Architectural Grid) */}
        <div className="relative bg-gradient-to-br from-[#02100B] via-[#05261D] to-[#083C2F] text-[#FAF3DF] px-6 sm:px-10 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-start overflow-hidden">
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

          <div className="relative z-10 max-w-lg">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#FAF3DF]">
              MISSION
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FAF3DF]/75">
              {mission.title}
            </p>

            <p className="mt-6 text-sm sm:text-base text-[#FAF3DF]/90 leading-relaxed text-justify">
              {mission.description}
            </p>
          </div>
        </div>

        {/* RIGHT HALF: VISION (Plain Off-White #FAF3DF) */}
        <div className="bg-[#FAF3DF] text-[#083C2F] px-6 sm:px-10 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-start">
          <div className="max-w-lg">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#083C2F]">
              VISION
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#083C2F]/70">
              {vision.title}
            </p>

            <p className="mt-6 text-sm sm:text-base text-[#083C2F]/90 leading-relaxed text-justify">
              {vision.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
