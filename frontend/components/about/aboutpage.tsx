
// import { aboutPageData } from "@/data/aboutpageData";

import { aboutPageData } from "@/data/about/aboutpageData";

export default function AboutPage() {
  const { about } = aboutPageData;

  return (
    <section className="w-full py-20">
      <div className="container mx-auto px-6">

        <div className="max-w-4xl">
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

      </div>
    </section>
  );
}
