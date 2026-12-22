
// import { aboutPageData } from "@/data/aboutpageData";

import { aboutPageData } from "@/data/about/aboutpageData";

export default function MissionVision() {
  const { mission, vision } = aboutPageData;

  const items = [mission, vision];

  return (
    <section className="py-20 bg-gray-950 text-white">
      <div className="container mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {items.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10
              bg-white/5 p-8 md:p-10"
            >
              <span className="text-teal-400 font-semibold tracking-widest">
                {item.label}
              </span>

              <h2 className="mt-5 text-3xl font-bold">
                {item.title}
              </h2>

              <p className="mt-5 text-gray-300 leading-8">
                {item.description}
              </p>

              {"details" in item && typeof item.details === "string" && (
                <p className="mt-4 text-gray-400 leading-8">
                  {item.details}
                </p>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
