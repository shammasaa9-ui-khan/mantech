export interface ContactData {
  heading: string;
  location: string;
  year: string;
  hoursTitle: string;
  hoursDays: string;
  hoursTime: string;
  services: string[];
  branchCard: {
    badge: string;
    name: string;
    phone: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    address: string;
    hours: string;
    whatsappHref: string;
    mapsHref: string;
  };
}

export const contactData: ContactData = {
  heading: "Contact Us",
  location: "Al Maabela, Seeb, Muscat, Oman",
  year: "2026",
  hoursTitle: "Office hours",
  hoursDays: "Sunday - Thursday",
  hoursTime: "8:00 AM - 5:00 PM",
  services: [
    "Horizontal Directional Drilling (HDD)",
    "Pipeline & Utility Crossings",
    "Microtunneling Support",
    "HDPE Pipe Welding",
    "Equipment & Fleet Inquiry",
  ],
  branchCard: {
    badge: "MANTECH — MUSCAT, OMAN",
    name: "MANTECH Engineering & Investment LLC",
    phone: "+968 7265 73 73",
    phoneHref: "tel:+96872657373",
    email: "info@mantechoman.com",
    emailHref: "mailto:info@mantechoman.com",
    address: "Al Maabela, Seeb, Muscat, Sultanate of Oman",
    hours: "Sun - Thu: 8:00 AM - 5:00 PM",
    whatsappHref: "https://wa.me/96872657373",
    mapsHref: "https://maps.google.com/?q=Al+Maabela+Seeb+Muscat+Oman",
  },
};

export default contactData;
