export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface FaqHeaderData {
  tag: string;
  titlePrefix: string;
  titleMain: string;
  subtitle?: string;
  formHeader: string;
  submitButtonText: string;
}

export const faqHeaderData: FaqHeaderData = {
  tag: "QUESTIONS / ANSWERS",
  titlePrefix: "Frequently",
  titleMain: "Asked Questions",
  subtitle:
    "Have questions about our horizontal directional drilling, pipeline installations, or trenchless engineering services in Oman? Explore our common inquiries or reach out directly to our engineering team.",
  formHeader: "Any Questions? Ask Us!!",
  submitButtonText: "SUBMIT QUESTIONS",
};

export const faqData: FaqItem[] = [
  {
    id: 1,
    question: "How We Become Best Among Others?",
    answer:
      "Mantech combines high-tonnage drilling rigs, certified trenchless engineering specialists, and millimeter-precise DigiTrak guidance systems. We execute complex crossings across rocky and urban strata with zero surface disruption and 100% adherence to Oman and regional utility standards.",
  },
  {
    id: 2,
    question: "Why Choose Us For Your Projects?",
    answer:
      "With over 8 years of proven track record across Petroleum Development Oman (PDO), Nama, and major GCC contractors, we deliver rapid mobilization, unmatched safety compliance, and robust heavy fleet machinery capable of handling pipes up to 1600mm diameter.",
  },
  {
    id: 3,
    question: "What We Offer To You?",
    answer:
      "We provide end-to-end Horizontal Directional Drilling (HDD), pipe ramming, microtunneling support, closed-loop bentonite mud recycling, downhole reaming, and specialized turnkey utility crossings for gas, water, electric, and telecom networks.",
  },
  {
    id: 4,
    question: "How We Provide Services For You?",
    answer:
      "From initial geotechnical survey and profile borehole design through pilot bore execution, multi-stage hole opening, and final pipeline pullback, our certified engineers monitor operations 24/7 with real-time pressure and mud density telemetry.",
  },
  {
    id: 5,
    question: "Are We Affordable To Hire?",
    answer:
      "Trenchless technology eliminates costly road closures, pavement reinstatement, and prolonged traffic detours. Our optimized tooling and fast turnaround save up to 40% in total project cost compared to traditional open-cut excavation.",
  },
];
