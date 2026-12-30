import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Nave from "@/components/home/nave";
import Footer from "@/components/home/footer";

const PIPE_JACKING_SECTIONS = [
  {
    number: "01",
    title: "Overview of Pipe Jacking",
    description:
      "Pipe jacking is a trenchless installation method where prefabricated concrete or steel pipes are hydraulically jacked through the ground from a launching shaft to a receiving shaft.",
  },
  {
    number: "02",
    title: "Scope of Work",
    description:
      "End-to-end execution covering shaft construction, hydraulic jacking setup, controlled face excavation, pipe jointing, lubrication, and final reinstatement.",
  },
  {
    number: "03",
    title: "Plant, Equipment & Materials",
    description:
      "High-capacity hydraulic jacking rigs, power packs, thrust rings, cutter heads, spoil removal skips, bentonite mixing plants, and certified jacking pipes.",
  },
  {
    number: "04",
    title: "Manpower Requirements",
    description:
      "Experienced project engineers, jacking operators, certified riggers, licensed surveyors, and safety supervisors dedicated to continuous shaft operations.",
  },
  {
    number: "05",
    title: "Pre-Construction Activities",
    description:
      "Geotechnical review, underground utility scanning, engineering method statements, and authority approvals prior to mobilization.",
  },
  {
    number: "06",
    title: "Site Preparation",
    description:
      "Fencing, traffic management, dewatering setup, and establishing safe laydown areas for pipes, cranes, and support equipment.",
  },
  {
    number: "07",
    title: "Launching & Receiving Shaft Construction",
    description:
      "Excavating and shoring reinforced launching and receiving shafts with thrust walls engineered to withstand full hydraulic jacking loads.",
  },
  {
    number: "08",
    title: "Installation of Pipe Jacking Equipment",
    description:
      "Lowering and aligning guide rails, main hydraulic jacks, thrust blocks, and laser guidance systems inside the launching shaft.",
  },
  {
    number: "09",
    title: "Pipe Jacking Operation",
    description:
      "Advancing the lead shield and product pipes incrementally under controlled hydraulic thrust while maintaining face stability.",
  },
  {
    number: "10",
    title: "Pipe Jointing & Installation",
    description:
      "Lowering subsequent pipe sections into the shaft, fitting elastomeric seals and packer rings, and aligning joints for watertight integrity.",
  },
  {
    number: "11",
    title: "Excavated Material Removal",
    description:
      "Continuous removal of excavated spoil from the face to the surface via slurry pumps, augers, or muck skips for approved disposal.",
  },
  {
    number: "12",
    title: "Bentonite Lubrication",
    description:
      "Injecting bentonite slurry around the exterior pipe annulus to reduce skin friction and lower required jacking forces over long drives.",
  },
  {
    number: "13",
    title: "Line & Level Monitoring",
    description:
      "Real-time laser target tracking and continuous survey checks to maintain strict horizontal and vertical alignment tolerances.",
  },
  {
    number: "14",
    title: "Breakthrough at Receiving Shaft",
    description:
      "Controlled entry of the jacking shield into the receiving shaft, followed by shield recovery and final pipeline inspection.",
  },
  {
    number: "15",
    title: "Annular Grouting & Reinstatement",
    description:
      "Filling the external annulus with cementitious grout, sealing shaft interfaces, backfilling, and restoring surface areas to original condition.",
  },
];

export default function PipeJackingPage() {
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
              src="/images/services/pipe-jacking-hero.webp"
              alt="Pipe Jacking Solutions"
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
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.08] text-[#FAF3DF]">
                Pipe Jacking
                <br />
                Solutions
              </h1>

              <div className="w-16 h-1 bg-[#FAF3DF] my-4 rounded-full" />

              <h2 className="text-base sm:text-lg font-bold text-white">
                Introduction
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-white/85 leading-relaxed">
                Mantech provides trenchless underground pipeline installation
                solutions using pipe jacking technology, designed to minimize
                surface disruption and maintain existing infrastructure.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 bg-[#FAF3DF] hover:bg-white text-[#083C2F] font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-md transition-all"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 15 Technical Sections */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {PIPE_JACKING_SECTIONS.map((sec) => (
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
                Planning a Pipe Jacking Project?
              </h3>
              <p className="mt-1.5 text-sm text-[#FAF3DF]/80 max-w-xl">
                Connect with our engineering team to discuss shaft design, pipe
                diameters, and project timelines.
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
