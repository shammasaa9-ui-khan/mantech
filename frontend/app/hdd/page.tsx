import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Nave from "@/components/home/nave";
import Footer from "@/components/home/footer";

const HDD_SECTIONS = [
  {
    number: "1",
    title: "HDD Overview",
    image: "/images/projects/service-1.jpg",
    description:
      "Horizontal Directional Drilling (HDD) is a steerable trenchless method for installing underground pipelines, conduits, and cables with minimal surface disruption.",
  },
  {
    number: "2",
    title: "HDD Construction Sequence",
    image: "/images/services/hdd-diagram.jpg",
    description:
      "Every crossing follows a disciplined engineering sequence—from site survey and pilot bore to progressive reaming, swabbing, and final product pipe pullback.",
  },
  {
    number: "3",
    title: "Site Preparation",
    image: "/images/projects/service-2.jpg",
    description:
      "Clearing, grading, and establishing entry and exit workspaces, mud containment pits, and safe access routes for heavy drilling and support equipment.",
  },
  {
    number: "4",
    title: "Site Inspection",
    image: "/images/projects/service-3.jpg",
    description:
      "Comprehensive pre-construction walkthroughs, underground utility scanning, geotechnical verification, and safety clearance checks.",
  },
  {
    number: "5",
    title: "Site Mobilization & Setup",
    image: "/images/assets/asset-1.jpg",
    description:
      "Transporting and positioning the HDD rig, mud mixing plant, vacuum trucks, and power units at the designated entry and exit pads.",
  },
  {
    number: "6",
    title: "Equipment Deployment",
    image: "/images/assets/asset-2.jpg",
    description:
      "Rigging drill rods, downhole tooling, bentonite slurry pumps, and fluid recycling systems calibrated for the specific ground conditions.",
  },
  {
    number: "7",
    title: "Survey Tools",
    image: "/images/assets/asset-8.jpg",
    description:
      "High-precision walk-over and wireline electromagnetic guidance systems used to monitor pitch, roll, depth, and azimuth in real time.",
  },
  {
    number: "8",
    title: "Pilot Hole Drilling",
    image: "/images/assets/asset-3.jpg",
    description:
      "Drilling a small-diameter steerable pilot bore from the entry pit to the exit pit along the engineered profile while avoiding existing utilities.",
  },
  {
    number: "9",
    title: "Reaming Process",
    image: "/images/assets/asset-5.jpg",
    description:
      "Enlarging the pilot bore in one or more back-reaming passes using rock or barrel reamers until the borehole reaches 1.25x–1.5x the product pipe diameter.",
  },
  {
    number: "10",
    title: "Clean Pass / Swab Pass",
    image: "/images/assets/asset-9.jpg",
    description:
      "Running a dedicated cleaning pass through the enlarged borehole to remove residual cuttings and condition the drilling fluid prior to pullback.",
  },
  {
    number: "11",
    title: "Pipeline Fabrication & Positioning",
    image: "/images/assets/asset-4.jpg",
    description:
      "Butt-fusing HDPE or welding steel pipe strings on the exit side, performing hydro-testing/NDT, and staging rollers for smooth entry.",
  },
  {
    number: "12",
    title: "Pipeline Pullback Process",
    image: "/images/assets/asset-6.jpg",
    description:
      "Attaching the product pipe via a swivel and reamer assembly and pulling it continuously into the conditioned borehole under controlled tension.",
  },
  {
    number: "13",
    title: "Drilling Logs",
    image: "/images/assets/asset-8.jpg",
    description:
      "Continuous recording of bore depth, inclination, annular pressure, mud viscosity, and pullback forces for as-built engineering documentation.",
  },
  {
    number: "14",
    title: "Drilling Fluid Control",
    image: "/images/assets/asset-7.jpg",
    description:
      "Closed-loop bentonite/polymer mud formulation, solids control, and annular pressure management to stabilize the borehole and prevent frac-outs.",
  },
  {
    number: "15",
    title: "Contingency & Spill Response",
    image: "/images/projects/service-1.jpg",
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

          {/* Hero Banner */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#083C2F]/15 min-h-[380px] sm:min-h-[440px] flex items-center">
            <Image
              src="/images/services/hdd-diagram.jpg"
              alt="Horizontal Directional Drilling Solutions"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-right"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#083C2F] via-[#083C2F]/85 to-transparent"
            />

            <div className="relative z-10 max-w-xl p-7 sm:p-10 lg:p-12 text-white">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.08]">
                Horizontal
                <br />
                Directional
                <br />
                Drilling <span className="text-[#FFD600]">Solutions</span>
              </h1>

              <div className="w-16 h-1 bg-[#FFD600] my-4 rounded-full" />

              <h2 className="text-base sm:text-lg font-bold text-white">
                Introduction
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-white/85 leading-relaxed">
                We specialize in trenchless pipeline and underground utility
                installation using advanced Horizontal Directional Drilling
                technology.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 bg-[#FFD600] hover:bg-[#f2ca00] text-[#083C2F] font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-md transition-all"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 15 Technical Sections */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {HDD_SECTIONS.map((sec) => (
              <div
                key={sec.number}
                className="bg-white rounded-xl border border-[#083C2F]/12 p-4 sm:p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4 sm:gap-5"
              >
                <div className="relative w-28 h-24 sm:w-36 sm:h-28 rounded-lg overflow-hidden shrink-0 bg-[#FAF3DF]">
                  <Image
                    src={sec.image}
                    alt={sec.title}
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#083C2F] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                      {sec.number}
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold text-[#0B1F1D] leading-snug">
                      {sec.title}
                    </h2>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#083C2F]/75 leading-relaxed line-clamp-3">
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
