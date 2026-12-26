

import Nave from "@/components/home/nave";
import AboutHero from "@/components/about/abouthero";
import AboutPage from "@/components/about/aboutpage";
import HowWeServe from "@/components/about/how-we-serve";
import MissionVision from "@/components/about/mission-vision";
import ExperienceStrengths from "@/components/about/ExperienceStrengths";
import Requirement from "@/components/about/Requirement";
import Footer from "@/components/home/footer";

export default function Page() {
  return (
    <main>
      <Nave />
      <AboutHero />
      <AboutPage />
      <MissionVision />
      <ExperienceStrengths />
      <HowWeServe />
      <Requirement />
      <Footer />
    </main>
  );
}
