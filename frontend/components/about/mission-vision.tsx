import { aboutPageData } from "@/data/about/aboutpageData";

export default function MissionVision() {
  const { mission, vision } = aboutPageData;

  return (
    <section className="relative w-full overflow-hidden select-none">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* LEFT HALF: MISSION (Off-White Background #FAF3DF with Green Square Boxes) */}
        <div className="relative bg-[#FAF3DF] text-[#083C2F] px-6 sm:px-10 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-start overflow-hidden">
          {/* Subtle spaced green square grid pattern */}
          <div className="pointer-events-none absolute inset-0 p-4 sm:p-6 grid grid-cols-6 gap-3 sm:gap-4 opacity-40">
            {Array.from({ length: 24 }).map((_, idx) => (
              <div
                key={idx}
                className={`aspect-square rounded-md ${
                  idx % 3 === 0
                    ? "bg-[#083C2F]/18"
                    : idx % 2 === 0
                      ? "bg-[#083C2F]/10"
                      : "bg-[#083C2F]/14"
                }`}
              />
            ))}
          </div>

          <div className="relative z-10 max-w-lg">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#083C2F]">
              MISSION
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#083C2F]/70">
              {mission.title}
            </p>

            <p className="mt-6 text-sm sm:text-base text-[#083C2F]/90 leading-relaxed text-justify">
              {mission.description}
            </p>

            {mission.details && (
              <p className="mt-4 text-sm sm:text-base text-[#083C2F]/80 leading-relaxed text-justify">
                {mission.details}
              </p>
            )}
          </div>
        </div>

        {/* RIGHT HALF: VISION (Off-White / Cream #FAF3DF) */}
        <div className="relative bg-[#FAF3DF] text-[#083C2F] px-6 sm:px-10 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-start overflow-hidden">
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

          <div className="relative z-10 max-w-lg text-left">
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
