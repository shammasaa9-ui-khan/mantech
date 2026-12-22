import { aboutPageData } from "@/data/about/aboutpageData";

export default function MissionVision() {
  const { mission, vision } = aboutPageData;

  return (
    <section className="relative w-full overflow-hidden select-none">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* LEFT HALF: MISSION (Dark Forest Green #083C2F) */}
        <div className="relative bg-[#083C2F] text-[#FAF3DF] px-6 sm:px-10 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-center overflow-hidden">
          {/* Subtle spaced square grid pattern */}
          <div className="pointer-events-none absolute inset-0 p-4 sm:p-6 grid grid-cols-6 gap-3 sm:gap-4 opacity-20">
            {Array.from({ length: 24 }).map((_, idx) => (
              <div
                key={idx}
                className={`aspect-square rounded-md ${
                  idx % 3 === 0
                    ? "bg-[#FAF3DF]/20"
                    : idx % 2 === 0
                      ? "bg-black/20"
                      : "bg-[#FAF3DF]/10"
                }`}
              />
            ))}
          </div>

          <div className="relative z-10 max-w-lg">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#FAF3DF]">
              MISSION
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FAF3DF]/70">
              {mission.title}
            </p>

            <p className="mt-6 text-sm sm:text-base text-[#FAF3DF]/90 leading-relaxed text-justify">
              {mission.description}
            </p>

            {mission.details && (
              <p className="mt-4 text-sm sm:text-base text-[#FAF3DF]/80 leading-relaxed text-justify">
                {mission.details}
              </p>
            )}
          </div>
        </div>

        {/* RIGHT HALF: VISION (Off-White / Cream #FAF3DF) */}
        <div className="relative bg-[#FAF3DF] text-[#083C2F] px-6 sm:px-10 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-center md:items-end overflow-hidden">
          {/* Subtle spaced square grid pattern */}
          <div className="pointer-events-none absolute inset-0 p-4 sm:p-6 grid grid-cols-6 gap-3 sm:gap-4 opacity-25">
            {Array.from({ length: 24 }).map((_, idx) => (
              <div
                key={idx}
                className={`aspect-square rounded-md ${
                  idx % 3 === 0
                    ? "bg-[#083C2F]/15"
                    : idx % 2 === 0
                      ? "bg-[#083C2F]/8"
                      : "bg-[#083C2F]/12"
                }`}
              />
            ))}
          </div>

          {/* Interlocking puzzle tabs along the center seam (desktop) */}
          <div className="hidden md:block pointer-events-none absolute top-0 bottom-0 left-0 -translate-x-1/2 w-10 z-20">
            <div className="absolute top-[16%] left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#FAF3DF]" />
            <div className="absolute top-[42%] left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#083C2F]" />
            <div className="absolute top-[68%] left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#FAF3DF]" />
          </div>

          <div className="relative z-10 max-w-lg md:text-right">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#083C2F]">
              VISION
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#083C2F]/70">
              {vision.title}
            </p>

            <p className="mt-6 text-sm sm:text-base text-[#083C2F]/90 leading-relaxed text-justify md:text-right">
              {vision.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
