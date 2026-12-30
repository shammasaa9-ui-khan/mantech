export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  overview: string;
  location: string;
  contractor: string;
  length: string;
  image: string;
  iconName?: string;
  tag?: string;
}

export interface ProjectsHeaderData {
  tag: string;
  heading: string;
  viewAllText: string;
  viewAllLink: string;
}

export const projectsHeaderData: ProjectsHeaderData = {
  tag: "WHAT WE DO",
  heading: "Specialist services. Engineered with precision.",
  viewAllText: "VIEW ALL PROJECTS",
  viewAllLink: "#projects",
};

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: "Horizontal Directional Drilling",
    category: "01 / HDD",
    overview:
      "Controlled underground pipeline and utility installation for road crossings, cable ducts and infrastructure corridors.",
    location: "Oman & Qatar",
    contractor: "EXPLORE HDD",
    length: "HDD",
    image: "/images/what-we-do/service-1.webp",
    tag: "HDD",
  },
  {
    id: 2,
    title: "Pipe Jacking",
    category: "02 / PIPE JACKING",
    overview:
      "Hydraulic installation of underground pipelines from launching shafts to receiving shafts with controlled excavation.",
    location: "Oman & Qatar",
    contractor: "EXPLORE PIPE JACKING",
    length: "PIPE JACKING",
    image: "/images/what-we-do/service-2.webp",
    tag: "PIPE JACKING",
  },
  {
    id: 3,
    title: "Thrust Boring",
    category: "03 / TRENCHLESS",
    overview:
      "Trenchless service offering for underground crossings. Project-specific scope and technical details to be confirmed.",
    location: "Oman & Qatar",
    contractor: "ENQUIRE",
    length: "TRENCHLESS",
    image: "/images/what-we-do/service-3.webp",
    tag: "TRENCHLESS",
  },
];

export default projectsData;
