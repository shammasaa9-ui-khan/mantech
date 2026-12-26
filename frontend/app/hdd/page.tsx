import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Nave from "@/components/home/nave";
import Footer from "@/components/home/footer";

const HDD_SECTIONS = [
  {
    number: "01",
    title: "HDD Overview",
    description:
      "Horizontal Directional Drilling (HDD) is a steerable trenchless method for installing underground pipelines, conduits, and cables along a prescribed bore path with minimal surface disruption.",
  },
  {
    number: "02",
    title: "HDD Construction Sequence",
    description:
      "Every crossing follows a disciplined engineering sequence—from site survey and pilot bore to progressive reaming, swabbing, and final product pipe pullback.",
  },
  {
    number: "03",
    title: "Site Preparation",
    description:
      "Clearing, grading, and establishing entry and exit workspaces, mud containment pits, and safe access routes for heavy drilling and support equipment.",
  },
  {
    number: "04",
    title: "Site Inspection",
    description:
      "Comprehensive pre-construction walkthroughs, underground utility scanning, geotechnical verification, and safety clearance checks.",
  },
  {
    number: "05",
    title: "Site Mobilization & Setup",
    description:
      "Transporting and positioning the HDD rig, mud mixing plant, vacuum trucks, and power units at the designated entry and exit pads.",
  },
  {
    number: "06",
    title: "Equipment Deployment",
    description:
      "Rigging drill rods, downhole tooling, bentonite slurry pumps, and fluid recycling systems calibrated for the specific ground conditions.",
  },
  {
    number: "07",
    title: "Survey Tools",
    description:
      "High-precision walk-over and wireline electromagnetic guidance systems used to monitor pitch, roll, depth, and azimuth in real time.",
  },
  {
    number: "08",
    title: "Pilot Hole Drilling",
    description:
      "Drilling a small-diameter steerable pilot bore from the entry pit to the exit pit along the engineered profile while avoiding existing utilities.",
  },
  {
    number: "09",
    title: "Reaming Process",
    description:
      "Enlarging the pilot bore in one or more back-reaming passes using rock or barrel reamers until the borehole reaches 1.25x–1.5x the product pipe diameter.",
  },
  {
    number: "10",
    title: "Clean Pass / Swab Pass",
    description:
      "Running a dedicated cleaning pass through the enlarged borehole to remove residual cuttings and condition the drilling fluid prior to pullback.",
  },
  {
    number: "11",
    title: "Pipeline Fabrication & Positioning",
    description:
      "Butt-fusing HDPE or welding steel pipe strings on the exit side, performing hydro-testing/NDT, and staging rollers for smooth entry.",
  },
  {
    number: "12",
    title: "Pipeline Pullback Process",
    description:
      "Attaching the product pipe via a swivel and reamer assembly and pulling it continuously into the conditioned borehole under controlled tension.",
  },
  {
    number: "13",
    title: "Drilling Logs",
    description:
      "Continuous recording of bore depth, inclination, annular pressure, mud viscosity, and pullback forces for as-built engineering documentation.",
  },
  {
    number: "14",
    title: "Drilling Fluid Control",
    description:
      "Closed-loop bentonite/polymer mud formulation, solids control, and annular pressure management to stabilize the borehole and prevent frac-outs.",
  },
  {
    number: "15",
    title: "Contingency & Spill Response",
    description:
      "On-site vacuum recovery units, containment berms, and rapid-response protocols to immediately manage any inadvertent fluid returns.",
  },
];

export default function HddPage() {
  return (
    <div className="min-h-screen w-full bg-[#FAF3DF] text-[#083C2F] flex flex-col">
      <Nave />

      <main className="flex-1 pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B7A69] hover:text-[#083C2F] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Services</span>
          </Link>

          {/* Header */}
          <div className="max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-7 h-[2px] bg-[#0B7A69]" />
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0B7A69]">
                01 / HORIZONTAL DIRECTIONAL DRILLING
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1F1D] mt-3 leading-[1.08]">
              Horizontal Directional Drilling Solutions
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#083C2F]/80 leading-relaxed">
              We specialize in trenchless pipeline and underground utility
              installation using advanced Horizontal Directional Drilling
              technology.
            </p>
          </div>

          {/* Diagram / Hero Image */}
          <div className="mt-8 sm:mt-10 rounded-2xl overflow-hidden border border-[#083C2F]/15 bg-white shadow-lg">
            <div className="relative w-full aspect-[16/8] sm:aspect-[16/7]">
              <Image
                src="/images/services/hdd-diagram.jpg"
                alt="Horizontal Directional Drilling Process Diagram"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
          </div>

          {/* 15 Technical Sections */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {HDD_SECTIONS.map((sec) => (
              <div
                key={sec.number}
                className="bg-white rounded-xl border border-[#083C2F]/12 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-extrabold tracking-widest text-[#0B7A69]">
                      {sec.number}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#0B7A69]/70" />
                  </div>
                  <h2 className="text-lg font-extrabold text-[#0B1F1D] leading-snug">
                    {sec.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#083C2F]/75 leading-relaxed">
                    {sec.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 sm:mt-16 rounded-2xl bg-[#083C2F] text-[#FAF3DF] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-black">
                Planning an HDD Crossing?
              </h3>
              <p className="mt-1.5 text-sm text-[#FAF3DF]/80 max-w-xl">
                Connect with our engineering team to discuss bore profiles,
                ground conditions, and project timelines.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center gap-2 bg-[#FAF3DF] hover:bg-white text-[#083C2F] font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition-all"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
