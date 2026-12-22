import Image from "next/image";
import { aboutPageData } from "@/data/about/aboutpageData";

export default function AboutPage() {
  const { about } = aboutPageData;

  return (
    <section className="w-full py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7">
            <span className="text-teal-600 font-semibold tracking-widest">
              {about.label}
            </span>

            <h1 className="mt-4 text-4xl md:text-5xl font-bold">
              {about.title}
            </h1>

            <div className="mt-8 space-y-5 text-gray-600 leading-8">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Column: Side Image */}
          {about.image && (
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg lg:max-w-none h-[320px] sm:h-[360px] lg:h-[400px] rounded-2xl overflow-hidden shadow-xl border border-[#083C2F]/15 bg-[#083C2F]/5">
                <Image
                  src={about.image}
                  alt={about.imageAlt || about.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
