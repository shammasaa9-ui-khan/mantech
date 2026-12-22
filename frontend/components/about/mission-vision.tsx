import { aboutPageData } from "@/data/about/aboutpageData";

export default function MissionVision() {
  const { mission, vision } = aboutPageData;

  return (
    <section className="relative w-full overflow-hidden select-none bg-[#FAF3DF]">
      {/* Full-bleed Interlocking Puzzle Mosaic Background (Green #083C2F & Off-White #FAF3DF) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Base Off-White / Cream Right Background */}
        <rect width="1200" height="600" fill="#FAF3DF" />

        {/* Right Side Off-White / Cream Mosaic Tiles */}
        <rect x="600" y="0" width="150" height="120" fill="#F2E8CC" />
        <rect x="750" y="0" width="150" height="120" fill="#FAF3DF" />
        <rect x="900" y="0" width="150" height="120" fill="#EFE4C4" />
        <rect x="1050" y="0" width="150" height="120" fill="#F7EED7" />

        <rect x="600" y="120" width="150" height="120" fill="#E8DBB8" />
        <rect x="750" y="120" width="150" height="120" fill="#F5ECD4" />
        <rect x="900" y="120" width="150" height="120" fill="#FAF3DF" />
        <rect x="1050" y="120" width="150" height="120" fill="#EDE1C0" />

        <rect x="600" y="240" width="150" height="120" fill="#FAF3DF" />
        <rect x="750" y="240" width="150" height="120" fill="#EFE4C4" />
        <rect x="900" y="240" width="150" height="120" fill="#F5ECD4" />
        <rect x="1050" y="240" width="150" height="120" fill="#FAF3DF" />

        <rect x="600" y="360" width="150" height="120" fill="#F2E8CC" />
        <rect x="750" y="360" width="150" height="120" fill="#E8DBB8" />
        <rect x="900" y="360" width="150" height="120" fill="#FAF3DF" />
        <rect x="1050" y="360" width="150" height="120" fill="#F2E8CC" />

        <rect x="600" y="480" width="150" height="120" fill="#FAF3DF" />
        <rect x="750" y="480" width="150" height="120" fill="#F2E8CC" />
        <rect x="900" y="480" width="150" height="120" fill="#E8DBB8" />
        <rect x="1050" y="480" width="150" height="120" fill="#EFE4C4" />

        {/* Left Side Stepped Green Mosaic Tiles */}
        {/* Row 1 (y: 0..120) */}
        <rect x="0" y="0" width="150" height="120" fill="#083C2F" />
        <rect x="150" y="0" width="150" height="120" fill="#0A4738" />
        <rect x="300" y="0" width="150" height="120" fill="#063126" />
        <rect x="450" y="0" width="95" height="120" fill="#0B503F" />

        {/* Row 2 (y: 120..240) */}
        <rect x="0" y="120" width="150" height="120" fill="#063126" />
        <rect x="150" y="120" width="150" height="120" fill="#083C2F" />
        <rect x="300" y="120" width="150" height="120" fill="#0B503F" />
        <rect x="450" y="120" width="180" height="120" fill="#0A4738" />

        {/* Row 3 (y: 240..360) */}
        <rect x="0" y="240" width="150" height="120" fill="#0A4738" />
        <rect x="150" y="240" width="150" height="120" fill="#0B503F" />
        <rect x="300" y="240" width="150" height="120" fill="#083C2F" />
        <rect x="450" y="240" width="85" height="120" fill="#063126" />

        {/* Row 4 (y: 360..480) */}
        <rect x="0" y="360" width="150" height="120" fill="#083C2F" />
        <rect x="150" y="360" width="150" height="120" fill="#063126" />
        <rect x="300" y="360" width="150" height="120" fill="#0A4738" />
        <rect x="450" y="360" width="210" height="120" fill="#083C2F" />

        {/* Row 5 (y: 480..600) */}
        <rect x="0" y="480" width="150" height="120" fill="#0B503F" />
        <rect x="150" y="480" width="150" height="120" fill="#0A4738" />
        <rect x="300" y="480" width="150" height="120" fill="#063126" />
        <rect x="450" y="480" width="165" height="120" fill="#0A4738" />

        {/* Interlocking Puzzle Tabs along the Stepped Seam */}
        <circle cx="545" cy="60" r="18" fill="#0B503F" />
        <circle cx="630" cy="180" r="18" fill="#0A4738" />
        <circle cx="535" cy="300" r="18" fill="#063126" />
        <circle cx="660" cy="420" r="18" fill="#083C2F" />
        <circle cx="615" cy="540" r="18" fill="#0A4738" />

        {/* Interlocking Cream Notches */}
        <circle cx="545" cy="180" r="16" fill="#083C2F" />
        <circle cx="710" cy="300" r="16" fill="#FAF3DF" />
        <circle cx="735" cy="420" r="16" fill="#FAF3DF" />
      </svg>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* LEFT: MISSION */}
          <div className="max-w-lg text-[#FAF3DF]">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#FAF3DF]">
              MISSION
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FAF3DF]/75">
              {mission.title}
            </p>

            <p className="mt-6 text-sm sm:text-base text-[#FAF3DF]/95 leading-relaxed text-justify">
              {mission.description}
            </p>

            {mission.details && (
              <p className="mt-4 text-sm sm:text-base text-[#FAF3DF]/85 leading-relaxed text-justify">
                {mission.details}
              </p>
            )}
          </div>

          {/* RIGHT: VISION */}
          <div className="max-w-lg md:ml-auto md:text-right text-[#083C2F]">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#083C2F]">
              VISION
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#083C2F]/75">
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
