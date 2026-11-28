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
  tag: "RECENT PROJECTS",
  heading: "BUILT TO LAST",
  viewAllText: "VIEW ALL PROJECTS",
  viewAllLink: "#projects",
};

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: "FLOW LINES IN DUKHAN OIL FIELD",
    category: "OIL & GAS INFRASTRUCTURE",
    overview: 'Installation of 24" & 12" CS Pipe by method of HDD',
    location: "Marmul & Fahud - Oman",
    contractor: "Petroleum Development Oman (PDO)",
    length: "750 Mtr",
    image: "/images/projects/project1.png",
    tag: "OIL & GAS",
  },
  {
    id: 2,
    title: "ASHGHAL NEW ORBITAL HIGHWAY",
    category: "HIGHWAY & ROAD INFRASTRUCTURE",
    overview: "Installation of 2x300mm, 2x160mm & 12x110 mm HDPE by method of HDD",
    location: "Batinah Expressway, Oman",
    contractor: "Ministry of Transport / Galfar",
    length: "840 Mtr",
    image: "/images/projects/project2.png",
    tag: "HIGHWAY",
  },
  {
    id: 3,
    title: "KAHRAMAA ELECTRIC DISTRIBUTION",
    category: "POWER & UTILITY NETWORKS",
    overview: "Installation of 2x160mm, 1x300mm & 4x160 mm HDPE by method of HDD",
    location: "Greater Muscat, Oman",
    contractor: "Nama Distribution & Electricity",
    length: "1,200 Mtr",
    image: "/images/projects/project3.png",
    tag: "POWER",
  },
];

export default projectsData;
