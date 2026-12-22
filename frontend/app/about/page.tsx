

import AboutHero from "@/components/about/abouthero";
import AboutPage from "@/components/about/aboutpage";
import HowWeServe from "@/components/about/how-we-serve";
import MissionVision from "@/components/about/mission-vision";

export default function Page() {
  return (
    <main>
      <AboutHero />
      <AboutPage />
      <MissionVision />
      <HowWeServe />
    </main>
  );
}
