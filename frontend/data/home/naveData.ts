export interface NavItem {
  label: string;
  href: string;
  isActive?: boolean;
}

export interface NavData {
  logo: {
    src: string;
    alt: string;
    text: string;
  };
  centerBrand: {
    title: string;
    subtitle: string;
    href: string;
  };
  links: NavItem[];
  cta: {
    label: string;
    href: string;
  };
}

export const navData: NavData = {
  logo: {
    src: "/images/logo/logo-clean.png",
    alt: "MANTECH Trenchless Solutions",
    text: "MANTECH",
  },
  centerBrand: {
    title: "MANTECH OMAN",
    subtitle: "TRENCHLESS • INFRASTRUCTURE • SOLUTIONS",
    href: "#oman",
  },
  links: [
    { label: "HOME", href: "#home", isActive: true },
    { label: "ABOUT US", href: "#about" },
    { label: "STATEMENTS", href: "#statements" },
    { label: "ASSET", href: "#assets" },
    { label: "PROJECTS", href: "#projects" },
    { label: "MAJOR PROJECTS", href: "#major-projects" },
    { label: "CONTACT", href: "#contact" },
  ],
  cta: {
    label: "GET A QUOTE",
    href: "#contact",
  },
};

export default navData;