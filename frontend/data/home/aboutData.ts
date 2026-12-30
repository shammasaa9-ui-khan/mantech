export interface AboutData {
  tag: string;
  titlePrimary: string;
  highlightYear: string;
  titleSecondary: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  stats?: {
    label: string;
    value: string;
  }[];
}

export const aboutData: AboutData = {
  tag: "ABOUT MANTECH",
  titlePrimary: "Building the future,",
  highlightYear: "beneath the surface.",
  titleSecondary: "",
  paragraphs: [
    "Mantech Engineering & Investment LLC is an Oman-based engineering and infrastructure company focused on specialized underground utility installation and trenchless construction solutions.",
    "With management experience and a dedicated technical team, we support infrastructure projects through HDD and Pipe Jacking methodologies, modern equipment and a commitment to safe, reliable project delivery.",
  ],
  image: "/images/about/light.webp",
  imageAlt: "ManTech Horizontal Directional Drilling (HDD) Trenchless Engineering",
  stats: [
    { value: "HDD", label: "CORE EXPERTISE" },
    { value: "02", label: "CORE TECHNOLOGIES" },
    { value: "OM", label: "OMAN BASED" },
    { value: "QA", label: "QATAR PROJECT EXPERIENCE" },
  ],
};

export default aboutData;
