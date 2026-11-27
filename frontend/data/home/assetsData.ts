export interface AssetItem {
  id: number;
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface AssetsHeaderData {
  tag: string;
  heading: string;
  subtitle?: string;
}

export const assetsHeaderData: AssetsHeaderData = {
  tag: "MAJOR ASSETS",
  heading: "Asset Information",
  subtitle:
    "Cutting-edge horizontal directional drilling machinery, specialized trenchless equipment, and precision engineering fleet.",
};

export const assetsData: AssetItem[] = [
  {
    id: 1,
    number: "01",
    title: "HDD Mega Drilling Rigs",
    category: "HEAVY DRILLING MACHINERY",
    description:
      "High-thrust horizontal directional drilling rigs equipped for complex geological formations and long-distance crossings.",
    image: "/images/assets/m1.png",
  },
  {
    id: 2,
    number: "02",
    title: "Mud Recycling Units",
    category: "FLUID MANAGEMENT & RECYCLING",
    description:
      "Eco-friendly closed-loop bentonite mud mixing and recycling plants for clean and efficient operations.",
    image: "/images/assets/m2.png",
  },
  {
    id: 3,
    number: "03",
    title: "High-Tonnage Pipe Pullers",
    category: "PIPELINE INSTALLATION UNITS",
    description:
      "High-capacity hydraulic pulling spread, barrel reamers, and heavy-duty swivels for large diameter pipes.",
    image: "/images/assets/m3.png",
  },
  {
    id: 4,
    number: "04",
    title: "Heavy Excavation Fleet",
    category: "SITE PREPARATION & EARTHWORKS",
    description:
      "Heavy tracked excavators, support vehicles, and trenchers tailored for urban and desert terrain.",
    image: "/images/assets/m4.png",
  },
  {
    id: 5,
    number: "05",
    title: "Digital Guidance Systems",
    category: "NAVIGATION & PRECISION TOOLS",
    description:
      "Advanced digitrak steering tool locators and electromagnetic guidance systems for sub-millimeter precision.",
    image: "/images/assets/m5.png",
  },
  {
    id: 6,
    number: "06",
    title: "High-Pressure Pumping Spread",
    category: "SLURRY & PRESSURE SYSTEMS",
    description:
      "High-pressure triplex mud pumps delivering continuous flow for deep bore lubrication and spoils removal.",
    image: "/images/assets/m6.png",
  },
  {
    id: 7,
    number: "07",
    title: "Downhole Reaming Tools",
    category: "DOWNHOLE DRILLING TOOLS",
    description:
      "Fluted, fly-cutter, and hole opener reamers designed for rocky, clay, and mixed ground strata.",
    image: "/images/assets/m7.png",
  },
  {
    id: 8,
    number: "08",
    title: "Pipeline Handling Spread",
    category: "SPECIALIZED PIPELINE RIGS",
    description:
      "Pipe rollers, side-booms, and fusion welding machines for continuous seamless pipeline pullback.",
    image: "/images/assets/m8.png",
  },
  {
    id: 9,
    number: "09",
    title: "Heavy Haulage Fleet",
    category: "SITE SUPPORT & LOGISTICS",
    description:
      "Lowbed trailers, mobile generator power spreads, and rapid deployment field maintenance workshops.",
    image: "/images/assets/m9.png",
  },
];

export default assetsData;
