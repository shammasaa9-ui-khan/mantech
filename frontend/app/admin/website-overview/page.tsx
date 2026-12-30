"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Home,
  Plus,
  Pencil,
  Trash2,
  Save,
  X,
  CheckCircle2,
  HelpCircle,
  MessageSquareQuote,
  Wrench,
  BarChart3,
  Info,
  Layers,
  Mail,
  ArrowRight,
  Loader2,
} from "lucide-react";
import ImageUploadField from "@/components/admin/ImageUploadField";

interface StatusItem {
  id: number;
  value: string;
  label: string;
}

interface ServiceItem {
  id: number;
  title: string;
  category: string;
  overview: string;
  contractor: string;
  image: string;
}

interface AboutHomeData {
  tag: string;
  titlePrimary: string;
  highlightYear: string;
  paragraphs: string[];
  image: string;
}

interface FaqDoc {
  _id: string;
  question: string;
  answer: string;
  order: number;
}

interface TestimonialDoc {
  _id: string;
  brand: string;
  brandIcon: string;
  headline: string;
  quote: string;
  author: string;
  role: string;
  image: string;
}

type HomeSectionTab =
  | "status"
  | "what_we_do"
  | "about_home"
  | "assets_link"
  | "faqs"
  | "testimonials"
  | "inquiry_link";

const SECTION_TABS: Array<{
  key: HomeSectionTab;
  num: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { key: "status", num: "01", label: "Status Stats", icon: BarChart3 },
  { key: "what_we_do", num: "02", label: "What We Do", icon: Wrench },
  { key: "about_home", num: "03", label: "About Mantech", icon: Info },
  { key: "assets_link", num: "04", label: "Major Assets", icon: Layers },
  { key: "faqs", num: "05", label: "FAQs", icon: HelpCircle },
  { key: "testimonials", num: "06", label: "Testimonials", icon: MessageSquareQuote },
  { key: "inquiry_link", num: "07", label: "Direct Inquiry", icon: Mail },
];

export default function AdminHomeSectionsPage() {
  const [activeTab, setActiveTab] = useState<HomeSectionTab>("status");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // 01 Status Stats
  const [statusItems, setStatusItems] = useState<StatusItem[]>([]);

  // 02 What We Do
  const [servicesHeader, setServicesHeader] = useState({
    tag: "WHAT WE DO",
    heading: "Specialist services. Engineered with precision.",
  });
  const [services, setServices] = useState<ServiceItem[]>([]);

  // 03 About Home
  const [aboutHome, setAboutHome] = useState<AboutHomeData>({
    tag: "ABOUT MANTECH",
    titlePrimary: "Building the future,",
    highlightYear: "beneath the surface.",
    paragraphs: [],
    image: "/images/about/light.webp",
  });

  // 05 FAQs
  const [faqs, setFaqs] = useState<FaqDoc[]>([]);
  const [faqModal, setFaqModal] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FaqDoc | null>(null);
  const [faqForm, setFaqForm] = useState({ question: "", answer: "", order: 1 });

  // 06 Testimonials
  const [testimonials, setTestimonials] = useState<TestimonialDoc[]>([]);
  const [testModal, setTestModal] = useState(false);
  const [editingTest, setEditingTest] = useState<TestimonialDoc | null>(null);
  const [testForm, setTestForm] = useState({
    brand: "",
    brandIcon: "apex",
    headline: "",
    quote: "",
    author: "",
    role: "",
    image: "/images/testimonials/client-executive-1.webp",
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const loadAll = async () => {
    try {
      const [contentRes, faqRes, testRes] = await Promise.all([
        fetch("/api/admin/content"),
        fetch("/api/admin/faqs"),
        fetch("/api/admin/testimonials"),
      ]);
      const contentJson = await contentRes.json();
      if (contentJson.success && contentJson.data) {
        if (Array.isArray(contentJson.data.home_status)) {
          setStatusItems(contentJson.data.home_status);
        }
        if (contentJson.data.services) {
          setServicesHeader(
            contentJson.data.services.header || {
              tag: "WHAT WE DO",
              heading: "Specialist services. Engineered with precision.",
            }
          );
          setServices(contentJson.data.services.items || []);
        }
        if (contentJson.data.about_home) {
          setAboutHome(contentJson.data.about_home);
        }
      }
      const faqJson = await faqRes.json();
      if (faqJson.success) setFaqs(faqJson.data || []);

      const testJson = await testRes.json();
      if (testJson.success) setTestimonials(testJson.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      void loadAll();
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const saveContentKey = async (key: string, data: unknown, label: string) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, data }),
      });
      if (res.ok) showToast(`${label} saved!`);
    } finally {
      setSaving(false);
    }
  };

  const saveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingFaq ? `/api/admin/faqs/${editingFaq._id}` : "/api/admin/faqs";
    const method = editingFaq ? "PATCH" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(faqForm),
    });
    if (res.ok) {
      setFaqModal(false);
      showToast(editingFaq ? "FAQ updated!" : "FAQ added!");
      void loadAll();
    }
  };

  const deleteFaq = async (id: string) => {
    if (!confirm("Delete this FAQ?")) return;
    await fetch(`/api/admin/faqs/${id}`, { method: "DELETE" });
    showToast("FAQ deleted.");
    void loadAll();
  };

  const saveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingTest
      ? `/api/admin/testimonials/${editingTest._id}`
      : "/api/admin/testimonials";
    const method = editingTest ? "PATCH" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(testForm),
    });
    if (res.ok) {
      setTestModal(false);
      showToast(editingTest ? "Testimonial updated!" : "Testimonial added!");
      void loadAll();
    }
  };

  const deleteTestimonial = async (id: string) => {
    if (!confirm("Delete this testimonial?")) return;
    await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    showToast("Testimonial deleted.");
    void loadAll();
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-[#083C2F] px-4 py-3 text-xs font-bold text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[#52BD7E]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Page Heading */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <Home className="h-5 w-5 text-[#083C2F]" />
          Home Page Sections
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Manage all Home page sections separately (excluding Hero section)
        </p>
      </div>

      {/* Clear Numbered Section Selector */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
        {SECTION_TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex flex-col items-start rounded-2xl border p-3 text-left transition-all ${
                isActive
                  ? "border-[#083C2F] bg-[#083C2F] text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#083C2F]/40"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={`text-[10px] font-extrabold tracking-wider ${
                    isActive ? "text-[#52BD7E]" : "text-slate-400"
                  }`}
                >
                  SECTION {tab.num}
                </span>
                <tab.icon
                  className={`h-3.5 w-3.5 ${
                    isActive ? "text-white" : "text-slate-400"
                  }`}
                />
              </div>
              <span className="mt-1.5 text-xs font-bold leading-tight">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="h-56 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      ) : (
        <>
          {/* 01: Status Stats Banner */}
          {activeTab === "status" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E7C6B]">
                    Section 01 · Home Page
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Status Stats Banner
                  </h3>
                  <p className="text-slate-500 mt-0.5">
                    The 4 highlight numbers shown right below the Hero banner
                  </p>
                </div>
                <button
                  onClick={() =>
                    saveContentKey("home_status", statusItems, "Status Stats")
                  }
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 font-bold text-white"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  Save Stats
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {statusItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3"
                  >
                    <span className="text-[10px] font-bold text-slate-400">
                      Stat #{idx + 1}
                    </span>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Value
                      </label>
                      <input
                        type="text"
                        value={item.value}
                        onChange={(e) => {
                          const next = [...statusItems];
                          next[idx] = { ...item, value: e.target.value };
                          setStatusItems(next);
                        }}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-extrabold text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Label
                      </label>
                      <input
                        type="text"
                        value={item.label}
                        onChange={(e) => {
                          const next = [...statusItems];
                          next[idx] = { ...item, label: e.target.value };
                          setStatusItems(next);
                        }}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 02: What We Do (Specialist Services) */}
          {activeTab === "what_we_do" && (
            <div className="space-y-4 text-xs">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E7C6B]">
                      Section 02 · Home Page
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900">
                      What We Do (Specialist Services)
                    </h3>
                  </div>
                  <button
                    onClick={() =>
                      saveContentKey(
                        "services",
                        { header: servicesHeader, items: services },
                        "What We Do Services"
                      )
                    }
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 font-bold text-white"
                  >
                    <Save className="h-4 w-4" />
                    Save Services
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Section Tag
                    </label>
                    <input
                      type="text"
                      value={servicesHeader.tag}
                      onChange={(e) =>
                        setServicesHeader({ ...servicesHeader, tag: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Main Heading
                    </label>
                    <input
                      type="text"
                      value={servicesHeader.heading}
                      onChange={(e) =>
                        setServicesHeader({ ...servicesHeader, heading: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-2"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {services.map((srv, idx) => (
                  <div
                    key={srv.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
                  >
                    <span className="text-[10px] font-bold text-[#0E7C6B]">
                      {srv.category}
                    </span>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Service Title
                      </label>
                      <input
                        type="text"
                        value={srv.title}
                        onChange={(e) => {
                          const next = [...services];
                          next[idx] = { ...srv, title: e.target.value };
                          setServices(next);
                        }}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 font-bold text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Overview
                      </label>
                      <textarea
                        rows={3}
                        value={srv.overview}
                        onChange={(e) => {
                          const next = [...services];
                          next[idx] = { ...srv, overview: e.target.value };
                          setServices(next);
                        }}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-600"
                      />
                    </div>
                    <ImageUploadField
                      label="Service Image (WebP)"
                      value={srv.image}
                      onChange={(url) => {
                        const next = [...services];
                        next[idx] = { ...srv, image: url };
                        setServices(next);
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 03: About Mantech (Home Section) */}
          {activeTab === "about_home" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E7C6B]">
                    Section 03 · Home Page
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900">
                    About Mantech (Home Section)
                  </h3>
                  <p className="text-slate-500 mt-0.5">
                    The dark green &ldquo;Building the future, beneath the surface.&rdquo; section on the Home page
                  </p>
                </div>
                <button
                  onClick={() =>
                    saveContentKey("about_home", aboutHome, "About Mantech Home")
                  }
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 font-bold text-white"
                >
                  <Save className="h-4 w-4" />
                  Save About Section
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Eyebrow Tag
                  </label>
                  <input
                    type="text"
                    value={aboutHome.tag}
                    onChange={(e) =>
                      setAboutHome({ ...aboutHome, tag: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Primary Title
                  </label>
                  <input
                    type="text"
                    value={aboutHome.titlePrimary}
                    onChange={(e) =>
                      setAboutHome({ ...aboutHome, titlePrimary: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Highlighted Subtitle
                  </label>
                  <input
                    type="text"
                    value={aboutHome.highlightYear}
                    onChange={(e) =>
                      setAboutHome({ ...aboutHome, highlightYear: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Paragraphs (one per line)
                </label>
                <textarea
                  rows={4}
                  value={(aboutHome.paragraphs || []).join("\n")}
                  onChange={(e) =>
                    setAboutHome({
                      ...aboutHome,
                      paragraphs: e.target.value.split("\n"),
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>

              <ImageUploadField
                label="Section Image (Auto-converts to WebP)"
                value={aboutHome.image}
                onChange={(url) => setAboutHome({ ...aboutHome, image: url })}
              />
            </div>
          )}

          {/* 04: Major Assets Link */}
          {activeTab === "assets_link" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E7C6B]">
                  Section 04 · Home Page
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                  Major Assets Carousel
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  The Home page Major Assets carousel pulls directly from your Assets fleet list.
                </p>
              </div>
              <Link
                href="/admin/assets"
                className="inline-flex items-center gap-2 rounded-xl bg-[#083C2F] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0E7C6B]"
              >
                Manage Assets Fleet
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}

          {/* 05: Frequently Asked Questions */}
          {activeTab === "faqs" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E7C6B]">
                    Section 05 · Home Page
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Frequently Asked Questions ({faqs.length})
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setEditingFaq(null);
                    setFaqForm({ question: "", answer: "", order: faqs.length + 1 });
                    setFaqModal(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white"
                >
                  <Plus className="h-4 w-4" />
                  Add FAQ
                </button>
              </div>

              <div className="space-y-3">
                {faqs.map((f) => (
                  <div
                    key={f._id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900">
                        {f.question}
                      </h4>
                      <p className="mt-1 text-xs text-slate-600">{f.answer}</p>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        onClick={() => {
                          setEditingFaq(f);
                          setFaqForm({
                            question: f.question,
                            answer: f.answer,
                            order: f.order,
                          });
                          setFaqModal(true);
                        }}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteFaq(f._id)}
                        className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 06: Testimonials */}
          {activeTab === "testimonials" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E7C6B]">
                    Section 06 · Home Page
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Hear from Brands That Trust Us ({testimonials.length})
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setEditingTest(null);
                    setTestForm({
                      brand: "",
                      brandIcon: "apex",
                      headline: "",
                      quote: "",
                      author: "",
                      role: "",
                      image: "/images/testimonials/client-executive-1.webp",
                    });
                    setTestModal(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white"
                >
                  <Plus className="h-4 w-4" />
                  Add Testimonial
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {testimonials.map((t) => (
                  <div
                    key={t._id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-[#0E7C6B]">
                          {t.brand}
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-900">
                          {t.headline}
                        </h4>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => {
                            setEditingTest(t);
                            setTestForm({
                              brand: t.brand,
                              brandIcon: t.brandIcon,
                              headline: t.headline,
                              quote: t.quote,
                              author: t.author,
                              role: t.role,
                              image: t.image,
                            });
                            setTestModal(true);
                          }}
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteTestimonial(t._id)}
                          className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <p className="text-xs font-bold text-slate-800">
                      {t.author}{" "}
                      <span className="font-normal text-slate-500">
                        • {t.role}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 07: Direct Inquiry Link */}
          {activeTab === "inquiry_link" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E7C6B]">
                  Section 07 · Home Page
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                  Direct Inquiry Form Submissions
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  All submissions from the Home page Direct Inquiry form and Ask Us FAQ form are saved directly to your Inquiries Inbox.
                </p>
              </div>
              <Link
                href="/admin/messages"
                className="inline-flex items-center gap-2 rounded-xl bg-[#083C2F] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0E7C6B]"
              >
                Open Inquiries Inbox
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </>
      )}

      {/* FAQ Modal */}
      {faqModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">
                {editingFaq ? "Edit FAQ" : "Add FAQ"}
              </h3>
              <button onClick={() => setFaqModal(false)}>
                <X className="h-4 w-4 text-slate-400" />
              </button>
            </div>
            <form onSubmit={saveFaq} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Question *</label>
                <input
                  required
                  value={faqForm.question}
                  onChange={(e) =>
                    setFaqForm({ ...faqForm, question: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Answer *</label>
                <textarea
                  required
                  rows={4}
                  value={faqForm.answer}
                  onChange={(e) =>
                    setFaqForm({ ...faqForm, answer: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setFaqModal(false)}
                  className="rounded-xl border px-4 py-2 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white"
                >
                  Save FAQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Testimonial Modal */}
      {testModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">
                {editingTest ? "Edit Testimonial" : "Add Testimonial"}
              </h3>
              <button onClick={() => setTestModal(false)}>
                <X className="h-4 w-4 text-slate-400" />
              </button>
            </div>
            <form onSubmit={saveTestimonial} className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Brand Name *</label>
                  <input
                    required
                    value={testForm.brand}
                    onChange={(e) =>
                      setTestForm({ ...testForm, brand: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Headline *</label>
                  <input
                    required
                    value={testForm.headline}
                    onChange={(e) =>
                      setTestForm({ ...testForm, headline: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Quote *</label>
                <textarea
                  required
                  rows={3}
                  value={testForm.quote}
                  onChange={(e) =>
                    setTestForm({ ...testForm, quote: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Author *</label>
                  <input
                    required
                    value={testForm.author}
                    onChange={(e) =>
                      setTestForm({ ...testForm, author: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Role</label>
                  <input
                    value={testForm.role}
                    onChange={(e) =>
                      setTestForm({ ...testForm, role: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>
              <ImageUploadField
                label="Client Photo (Auto-converts to WebP)"
                value={testForm.image}
                onChange={(url) => setTestForm({ ...testForm, image: url })}
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setTestModal(false)}
                  className="rounded-xl border px-4 py-2 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white"
                >
                  Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
