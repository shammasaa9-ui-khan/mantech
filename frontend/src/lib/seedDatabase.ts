import connectToDatabase from "@/lib/mongodb";
import Project from "@/models/Project";
import Asset from "@/models/Asset";
import Statement from "@/models/Statement";
import Faq from "@/models/Faq";
import Testimonial from "@/models/Testimonial";
import SiteContent from "@/models/SiteContent";

import { hddProjectsData, pipeJackingProjectsData } from "@/data/projects/projectData";
import { statementsData, statementsHeaderData } from "@/data/statements/statementData";

const REAL_ASSETS_SEED = [
  {
    number: "01",
    title: "Ditch Witch JT4020 Mach 1",
    category: "HEAVY DRILLING MACHINERY",
    filterGroup: "Drilling Machinery",
    description:
      "High-thrust horizontal directional drilling rig equipped for complex geological formations and long-distance crossings.",
    image: "/images/assets/asset-1.webp",
  },
  {
    number: "02",
    title: "Ditch Witch JT4020 AT",
    category: "HEAVY DRILLING MACHINERY",
    filterGroup: "Drilling Machinery",
    description:
      "All-terrain horizontal directional drilling system engineered for hard rock and challenging ground conditions.",
    image: "/images/assets/asset-2.webp",
  },
  {
    number: "03",
    title: "Ditch Witch JT3020 All Terrain",
    category: "HEAVY DRILLING MACHINERY",
    filterGroup: "Drilling Machinery",
    description:
      "Versatile mid-size all-terrain directional drill delivering high torque and precision in urban and rocky strata.",
    image: "/images/assets/asset-3.webp",
  },
  {
    number: "04",
    title: "HDPE Butt Fusion Welding Machine",
    category: "PIPELINE INSTALLATION UNITS",
    filterGroup: "Pipeline Equipment",
    description:
      "Hydraulic butt fusion welding system for high-integrity, leak-free HDPE pipeline jointing up to large diameters.",
    image: "/images/assets/asset-4.webp",
  },
  {
    number: "05",
    title: "HDD Drilling Bits & Reamers",
    category: "SITE PREPARATION & EARTHWORKS",
    filterGroup: "Excavation",
    description:
      "Heavy-duty rock bits, tri-cone cutters, and hole-opening reamers built for maximum penetration and durability.",
    image: "/images/assets/asset-5.webp",
  },
  {
    number: "06",
    title: "Mincon Hard Rock HDD System",
    category: "HEAVY DRILLING MACHINERY",
    filterGroup: "Drilling Machinery",
    description:
      "Pneumatic DTH hammer and hard-rock directional drilling assembly for extreme bedrock crossings.",
    image: "/images/assets/asset-6.webp",
  },
  {
    number: "07",
    title: "Drilling Fluid Mixing System",
    category: "FLUID MANAGEMENT & RECYCLING",
    filterGroup: "Mud Recycling",
    description:
      "High-capacity Ditch Witch bentonite mud mixing and fluid management plant for clean, eco-friendly operations.",
    image: "/images/assets/asset-7.webp",
  },
  {
    number: "08",
    title: "FS P-Scan Digital Guidance System",
    category: "NAVIGATION & PRECISION TOOLS",
    filterGroup: "Pipeline Equipment",
    description:
      "Advanced electromagnetic walk-over locating and telemetry system for millimeter-precise bore tracking.",
    image: "/images/assets/asset-8.webp",
  },
  {
    number: "09",
    title: "HDD Hole Openers & Reamers",
    category: "SITE PREPARATION & EARTHWORKS",
    filterGroup: "Excavation",
    description:
      "Heavy-duty fluted and barrel reamers engineered for efficient borehole enlargement and pullback stability.",
    image: "/images/assets/asset-9.webp",
  },
];
import { faqData, faqHeaderData } from "@/data/home/faqData";
import { testimonialsData, testimonialsHeaderData } from "@/data/home/testimonialsData";
import { aboutData } from "@/data/home/aboutData";
import { aboutPageData } from "@/data/about/aboutpageData";
import { projectsData as servicesData, projectsHeaderData as servicesHeaderData } from "@/data/home/what-we-doData";
import { contactData } from "@/data/contact/contactData";
import { statusData } from "@/data/home/statusData";

export async function ensureSeeded(force = false) {
  await connectToDatabase();

  if (!force) {
    const initialized = await SiteContent.findOne({ key: "_initialized" }).lean();
    if (initialized) {
      return {};
    }
  }

  const results: Record<string, number> = {};

  // 1. Projects
  const projCount = await Project.countDocuments();
  if (force || projCount === 0) {
    if (force) await Project.deleteMany({});
    const hddDocs = hddProjectsData.map((p, idx) => ({
      slNo: p.slNo || idx + 1,
      title: p.title,
      scope: p.scope,
      client: p.client,
      contractor: p.contractor,
      duration: p.duration,
      certificate: p.certificate || "YES",
      category: "HDD",
      isMajor: idx < 5,
      status: p.duration.includes("TILL DATE") ? "Ongoing" : "Completed",
    }));
    const pipeDocs = pipeJackingProjectsData.map((p, idx) => ({
      slNo: p.slNo || idx + 1,
      title: p.title,
      scope: p.scope,
      client: p.client,
      contractor: p.contractor,
      duration: p.duration,
      certificate: p.certificate || "YES",
      category: "PIPE JACKING",
      isMajor: false,
      status: p.duration.includes("TILL DATE") ? "Ongoing" : "Completed",
    }));
    const docs = [...hddDocs, ...pipeDocs];
    await Project.insertMany(docs);
    results.projects = docs.length;
  }

  // 2. Assets (sync real Ditch Witch fleet if empty or still using old placeholder names)
  const assetCount = await Asset.countDocuments();
  const hasOldPlaceholder = await Asset.exists({ title: "HDD Mega Drilling Rigs" });
  if (force || assetCount === 0 || hasOldPlaceholder) {
    await Asset.deleteMany({});
    const docs = REAL_ASSETS_SEED.map((a) => ({
      ...a,
      specs: [],
    }));
    await Asset.insertMany(docs);
    results.assets = docs.length;
  }

  // 3. Statements
  const stmtCount = await Statement.countDocuments();
  if (force || stmtCount === 0) {
    if (force) await Statement.deleteMany({});
    const docs = statementsData.map((s, idx) => ({
      slug: s.id,
      title: s.title,
      order: idx + 1,
      intro: s.intro || "",
      bullets: s.bullets || [],
      subsections: s.subsections || [],
      outro: s.outro || "",
    }));
    await Statement.insertMany(docs);
    results.statements = docs.length;
  }

  // 4. FAQs
  const faqCount = await Faq.countDocuments();
  if (force || faqCount === 0) {
    if (force) await Faq.deleteMany({});
    const docs = faqData.map((f, idx) => ({
      question: f.question,
      answer: f.answer,
      order: idx + 1,
      isActive: true,
    }));
    await Faq.insertMany(docs);
    results.faqs = docs.length;
  }

  // 5. Testimonials
  const testCount = await Testimonial.countDocuments();
  if (force || testCount === 0) {
    if (force) await Testimonial.deleteMany({});
    const docs = testimonialsData.map((t, idx) => ({
      brand: t.brand,
      brandIcon: t.brandIcon,
      headline: t.headline,
      quote: t.quote,
      author: t.author,
      role: t.role,
      image: t.image,
      order: idx + 1,
    }));
    await Testimonial.insertMany(docs);
    results.testimonials = docs.length;
  }

  // 6. SiteContent sections
  const defaults: Array<{ key: string; data: unknown }> = [
    {
      key: "home_status",
      data: statusData,
    },
    {
      key: "services",
      data: { header: servicesHeaderData, items: servicesData },
    },
    { key: "about_home", data: aboutData },
    { key: "about_page", data: aboutPageData },
    {
      key: "statements_header",
      data: statementsHeaderData,
    },
    {
      key: "faq_header",
      data: faqHeaderData,
    },
    {
      key: "testimonials_header",
      data: testimonialsHeaderData,
    },
    { key: "contact_info", data: contactData },
    {
      key: "how_we_serve",
      data: {
        eyebrow: "HOW WE SERVE",
        heading: "Precision Engineering. Built for every project.",
        subtitle:
          "We deliver dependable Horizontal Directional Drilling (HDD) and trenchless solutions with high standards of safety, quality control, and timely execution.",
        steps: [
          {
            num: "01",
            title: "Understand Your Requirements",
            desc: "We assess your site conditions, crossing length, pipe diameter, and utility specifications to plan the right trenchless HDD approach.",
          },
          {
            num: "02",
            title: "Deploy the Right Fleet",
            desc: "We mobilize high-tonnage Ditch Witch rigs, DigiTrak guidance systems, and closed-loop mud recycling units tailored to your terrain.",
          },
          {
            num: "03",
            title: "Quality & Timely Execution",
            desc: "Every borehole and pipe pullback is executed with millimeter precision, strict safety compliance, and on-time project delivery.",
          },
          {
            num: "04",
            title: "Dedicated Support",
            desc: "From initial survey to final commissioning, our engineering team stays connected 24/7 to ensure a smooth and reliable operation.",
          },
        ],
      },
    },
    {
      key: "settings",
      data: {
        siteName: "MANTECH Engineering & Investment LLC",
        tagline: "Trenchless & HDD Infrastructure Solutions",
        adminEmail: "info@mantechoman.com",
        whatsappNumber: "+96872657373",
        maintenanceMode: false,
      },
    },
  ];

  for (const item of defaults) {
    const existing = await SiteContent.findOne({ key: item.key });
    if (force || !existing) {
      await SiteContent.findOneAndUpdate(
        { key: item.key },
        { key: item.key, data: item.data },
        { upsert: true, new: true }
      );
      results[item.key] = 1;
    }
  }

  await SiteContent.findOneAndUpdate(
    { key: "_initialized" },
    { key: "_initialized", data: { seeded: true, at: new Date().toISOString() } },
    { upsert: true, new: true }
  );

  return results;
}
