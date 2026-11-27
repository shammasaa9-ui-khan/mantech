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
  tag: "ABOUT US",
  titlePrimary: "The Best HDD Professionals With",
  highlightYear: "20 Years",
  titleSecondary: "of Experience",
  paragraphs: [
    "ManTech Trading and Contracting is a leading horizontal directional drilling (HDD) company in Qatar, Specializing in trenchless technology for efficient underground construction, Managed With over 20 years of experienced Professionals in Horizontal Directional Drilling (HDD) services in Qatar.",
    "We offer advanced HDD solutions using state of the art equipment to minimize environmental disruption. Our expert team delivers cost effective and efficient HDD services that reduce road damage, pollution, and traffic congestion, offering a sustainable alternative to traditional open cut construction methods.",
    "As demand for trenchless services in Qatar grows, ManTech is committed to delivering high quality and eco friendly drilling solutions to meet the evolving needs of the industry.",
  ],
  image: "/images/about/light.png",
  imageAlt: "ManTech Horizontal Directional Drilling (HDD) Trenchless Engineering",
  stats: [
    { value: "20+", label: "Years Experience" },
    { value: "100%", label: "Eco-Friendly HDD" },
    { value: "24/7", label: "Trenchless Support" },
  ],
};

export default aboutData;
