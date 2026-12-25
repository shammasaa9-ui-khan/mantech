import { aboutPageData } from "@/data/about/aboutpageData";

export default function MissionVision() {
  const { mission, vision } = aboutPageData;

  return (
    <section className="w-full bg-[#FAF3DF] text-[#083C2F] py-16 sm:py-20 select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* LEFT BOX: MISSION */}
          <div className="rounded-2xl border border-[#083C2F]/15 bg-white/75 shadow-lg p-8 sm:p-10 flex flex-col justify-start">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#083C2F]">
              MISSION
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#083C2F]/70">
              {mission.title}
            </p>

            <p className="mt-6 text-sm sm:text-base text-[#083C2F]/90 leading-relaxed text-justify">
              {mission.description}
            </p>
          </div>

          {/* RIGHT BOX: VISION */}
          <div className="rounded-2xl border border-[#083C2F]/15 bg-white/75 shadow-lg p-8 sm:p-10 flex flex-col justify-start">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#083C2F]">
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
