export interface TestimonialItem {
  id: number;
  brand: string;
  brandIcon: "spark" | "vivid" | "apex" | "crest";
  headline: string;
  quote: string;
  author: string;
  role: string;
  image: string;
}

export interface TestimonialsHeaderData {
  title: string;
  subtitle: string;
}

export const testimonialsHeaderData: TestimonialsHeaderData = {
  title: "Hear from Brands That Trust Us",
  subtitle:
    "Our clients' success stories showcase the value we bring to every project. Here's what they have to say about working with us.",
};

export const testimonialsData: TestimonialItem[] = [
  {
    id: 1,
    brand: "Apex Infrastructure",
    brandIcon: "apex",
    headline: "Unrivaled Technical Competency",
    quote:
      "Executing deep directional crossings under high-density infrastructure required pinpoint accuracy. Mantech delivered ahead of deadline with world-class professionalism.",
    author: "Marcus Vance",
    role: "Chief Operations Officer",
    image: "/images/testimonials/client-executive-2.webp",
  },
  {
    id: 2,
    brand: "Spark Utilities",
    brandIcon: "spark",
    headline: "Exceeded All Expectations!",
    quote:
      "From start to finish, the team delivered exceptional service. The technical precision and execution brought our vision to life and surpassed anything we imagined.",
    author: "Alexander Wright",
    role: "Chief Executive Officer",
    image: "/images/testimonials/client-executive-1.webp",
  },
  {
    id: 3,
    brand: "Vivid Engineering",
    brandIcon: "vivid",
    headline: "Reliable and Innovative Partner",
    quote:
      "They understood our engineering needs perfectly and executed everything seamlessly with zero downtime. We couldn't be happier with the results and safety standards.",
    author: "Julian Hayes",
    role: "Infrastructure Director",
    image: "/images/testimonials/client-executive-2.webp",
  },
  {
    id: 4,
    brand: "Crest Global",
    brandIcon: "crest",
    headline: "Flawless Execution & Heavy Fleet Support",
    quote:
      "Their specialized machinery and rapid mobilization made a complex multi-kilometer pipeline project run like clockwork. A trusted, top-tier partner.",
    author: "Elena Rostova",
    role: "Project Director",
    image: "/images/testimonials/client-executive-1.webp",
  },
];
