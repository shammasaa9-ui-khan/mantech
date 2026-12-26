export interface StatementSubsection {
  heading?: string;
  text: string;
}

export interface StatementSection {
  id: string;
  title: string;
  intro?: string;
  bullets?: string[];
  subsections?: StatementSubsection[];
  outro?: string;
}

export const statementsHeaderData = {
  eyebrow: "STATEMENTS",
  heading: "Method Statements",
  introduction:
    "Comprehensive operational procedures, site preparation, and trenchless execution standards for Horizontal Directional Drilling (HDD).",
};

export const statementsData: StatementSection[] = [
  {
    id: "site-survey",
    title: "Site Survey",
    intro:
      "Prior to the commencement of any works, a survey will be carried out by the CONTRACTOR/SUBCONTRACTOR to ascertain the levels and existing site conditions. CONTRACTOR/SUBCONTRACTOR shall likewise confirm the location of underground utilities as per the given drawings of the authorities concerned.",
    subsections: [
      {
        heading: "Expose Underground Utilities",
        text: "Any underground services shall be marked (highlighted) and precisely identified (depth, kind of pipe, dia. of pipe) specifying the exact location, depth & sizes. Before and after the HDD activities it should be checked/validated by the surveyor and the data of existing utilities on site if the value indicated on the approved drawing is correct versus the actual site condition of said existing utilities.",
      },
      {
        heading: "Bore Planning",
        text: "After getting all utility data and the exact bore length, the bore path drawing will be prepared to obtain the proper inclination and target depth.",
      },
      {
        heading: "Pit Excavation",
        text: "A clear space of at least 3 meters wide shall be maintained on all sides of the excavated area and shall be properly barricaded with hard plastic barriers if required. This area will be properly coordinated with other contractors on site (if any). Excavated material shall be placed at least 1.5 meters away from the excavation. Stringing must not obstruct the paths, road, track, or accessway. Installation of traffic sign boards along the pipeline areas, adequate lighting facilities for night work, and full-time Safety Officer presence shall be maintained.",
      },
      {
        heading: "Monitor the Project",
        text: "The site engineer will monitor the progress of works in each stage of execution and report to the management.",
      },
      {
        heading: "Site Mobilization and Set up",
        text: "Arrangement of all related drilling equipment on-site location requires a work site area of approximately 100 square meters. The drilling rig main frame will be positioned on the designated drill centreline of the crossing. The position of entry to start drilling will have been previously surveyed and approved.",
      },
    ],
  },
  {
    id: "hdd-sequence",
    title: "HDD Construction Sequence Details",
    intro:
      "The following sequence of activities has been summarized for the site preparation, drilling, and installation works involved in the present HDD pipeline crossing. Mobilize HDD Rig spread and auxiliary equipment to the work area and setup including anchor blocks for rig anchoring. Setup the bentonite mixing system to form part of the setup of the entire rig spread.",
    bullets: [
      "Prepare and set out a survey system at the entry section and at the exit area.",
      "Calibration of steering tools.",
      'Execute the pilot hole with a 6.1/2" downhole drill head considering hard strata and the drill bit to punch out at the designed exit point.',
      "Connect rock master reaming tool, conduct borehole reaming pass in reverse mode until reamer emerges at the entry point.",
      "Perform borehole cleaning and passes with a rock master reaming tool as required.",
      "Disconnect reaming tool and hook up the pipeline section.",
      "Place the pipeline section on roller supports (or on the ground with the aid of side booms or excavator), aligned with the HDD borehole.",
      "Connect the pre-fabricated pipeline section to the HDD rig via PPA, and pull the head and the drill string.",
      "Install the pipeline section by pulling inside the bore-hole until the pull head reaches the pre-defined position at the HDD exit pit allowing for subsequent tie-in operations to commence.",
    ],
  },
  {
    id: "guided-pilot-hole",
    title: "The Guided Pilot Hole",
    intro:
      "The first step in the HDD installation is to drill a guided pilot hole that delivers the drill bit and bore head to the surface at the specified entry point to the exit point. This pilot head is designed in such a way that it can be steered horizontally or vertically based on the requirement of drill path design.",
    subsections: [
      {
        text: "To drill in the soil the rotating drilling head has to cut a micro tunnel into the soil supported by a high-pressure jet of bentonite slurry (jet assembly). The drilled soil material flows back into the start pit transported by the drilling mud. To follow the designed drill run, the drilling tools are equipped with a transmitter, which gives permanent information about depth, distance, inclination, and direction.",
      },
      {
        text: "For long distance drilling like river crossings, highway crossings, or under buildings where radio detection cannot be used, a Wireline Steering Tool is installed behind the drill head. All information about depth, distance, inclination, and azimuth is sent from downhole to a computer. The size of the pilot hole is approx. 150 mm and the mudflow is approx. 35-40 Gallons per Min.",
      },
    ],
  },
  {
    id: "reaming-pilot-hole",
    title: "Reaming The Pilot Hole",
    intro:
      "Reaming is a process to enlarge the pilot hole to a suitable diameter for the product pipeline. The reaming operation consists of using an appropriate tool (Ring Cutter, Blade, Barrel, Hard Rock, Tri Barrel, or Snake Cutter) to open the pilot hole to a slightly larger diameter than the carrier pipeline.",
    subsections: [
      {
        text: "Generally, the reamer is attached to the drill string on the bank opposite the drilling rig, rotated, and pulled back through the pilot hole. A large quantity of slurry is pumped into the hole to maintain the integrity and flush out the cuttings.",
      },
      {
        text: "The pull-back operation involves pulling the entire pipeline length in one segment back through the drilling mud along the reamed-hole pathway. Proper pipe handling, cradling, bending minimization, surface inspection, and welding procedures need to be followed.",
      },
    ],
  },
  {
    id: "pipe-pulling",
    title: "Pipe Pulling",
    intro:
      "The pipe is connected to the reamer with a towing head and a swivel. The swivel prevents any translation of the reamer's rotation into the pipe string, allowing for a smooth pull into the drilled hole from the exit side rollers toward the entry side drilling rig.",
  },
];
