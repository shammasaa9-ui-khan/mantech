export interface HeroSlide {
  id: number;
  tagline: string;
  titleWhite: string;
  titleAccent: string;
  description: string;
  primaryBtn: {
    label: string;
    href: string;
  };
  secondaryBtn: {
    label: string;
    href: string;
  };
  desktopImage: string;
  mobileImage: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    tagline: "HEAVY CONSTRUCTION. SOLID FUTURES.",
    titleWhite: "WE BUILD",
    titleAccent: "WHAT MATTERS",
    description:
      "MANTECH delivers end-to-end heavy construction, structural steel fabrication, and engineering solutions with unmatched strength, precision, and commitment.",
    primaryBtn: {
      label: "OUR SERVICES",
      href: "#services",
    },
    secondaryBtn: {
      label: "VIEW PROJECTS",
      href: "#projects",
    },
    desktopImage: "/images/hero/hero1.webp",
    mobileImage: "/images/hero/mb1.webp",
  },
  {
    id: 2,
    tagline: "PRECISION ENGINEERING & EXCELLENCE",
    titleWhite: "SHAPING THE",
    titleAccent: "FUTURE SKYLINE",
    description:
      "Transforming ambitious architectural concepts into enduring landmarks through world-class engineering, structural integrity, and dedicated craft.",
    primaryBtn: {
      label: "OUR SERVICES",
      href: "#services",
    },
    secondaryBtn: {
      label: "VIEW PROJECTS",
      href: "#projects",
    },
    desktopImage: "/images/hero/hero2.webp",
    mobileImage: "/images/hero/mb2.webp",
  },
  {
    id: 3,
    tagline: "UNCOMPROMISED SAFETY & COMMITMENT",
    titleWhite: "ADVANCED",
    titleAccent: "INFRASTRUCTURE",
    description:
      "Delivering complex industrial, commercial, and heavy structural developments on time and within budget, adhering to global safety benchmarks.",
    primaryBtn: {
      label: "OUR SERVICES",
      href: "#services",
    },
    secondaryBtn: {
      label: "VIEW PROJECTS",
      href: "#projects",
    },
    desktopImage: "/images/hero/hero3.webp",
    mobileImage: "/images/hero/mb3.webp",
  },
  {
    id: 4,
    tagline: "MODERN INDUSTRIAL FABRICATION",
    titleWhite: "ENGINEERED FOR",
    titleAccent: "ENDURANCE",
    description:
      "Setting new standards across steel fabrication, plant construction, and high-performance structural systems with state-of-the-art technology.",
    primaryBtn: {
      label: "OUR SERVICES",
      href: "#services",
    },
    secondaryBtn: {
      label: "VIEW PROJECTS",
      href: "#projects",
    },
    desktopImage: "/images/hero/hero4.webp",
    mobileImage: "/images/hero/mb4.webp",
  },
  {
    id: 5,
    tagline: "RELIABILITY THROUGH GENERATIONS",
    titleWhite: "BUILT WITH",
    titleAccent: "STRENGTH & PRIDE",
    description:
      "From foundational earthworks to massive structural superstructures, MANTECH stands as your trusted partner in industrial heavy construction.",
    primaryBtn: {
      label: "OUR SERVICES",
      href: "#services",
    },
    secondaryBtn: {
      label: "VIEW PROJECTS",
      href: "#projects",
    },
    desktopImage: "/images/hero/hero5.webp",
    mobileImage: "/images/hero/mb5.webp",
  },
];

export default heroSlides;
