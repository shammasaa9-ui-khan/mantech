"use client";

import React, { useEffect, useState } from "react";
import { FileText, Save, CheckCircle2, Loader2 } from "lucide-react";

interface AboutHomeData {
  tag: string;
  titlePrimary: string;
  highlightYear: string;
  paragraphs: string[];
  image: string;
}

interface AboutPageData {
  about: {
    label: string;
    title: string;
    paragraphs: string[];
  };
  vision: { label: string; title: string; description: string };
  mission: { label: string; title: string; description: string };
  managementExperience: { label: string; title: string; items: string[] };
  strengths: { label: string; title: string; items: string[] };
}

interface HowWeServeData {
  eyebrow: string;
  heading: string;
  subtitle: string;
  steps: Array<{ num: string; title: string; desc: string }>;
}

export default function AdminAboutPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [aboutHome, setAboutHome] = useState<AboutHomeData | null>(null);
  const [aboutPage, setAboutPage] = useState<AboutPageData | null>(null);
  const [howWeServe, setHowWeServe] = useState<HowWeServeData | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/content");
        const json = await res.json();
        if (json.success && json.data) {
          setAboutHome(json.data.about_home || null);
          setAboutPage(json.data.about_page || null);
          setHowWeServe(json.data.how_we_serve || null);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const saveSection = async (key: string, data: unknown, label: string) => {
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

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-44 animate-pulse rounded-2xl bg-white border border-slate-200" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-xs font-bold text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      <div>
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <FileText className="h-5 w-5 text-teal-600" />
          About Us, Mission, Vision &amp; Strengths
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Edit Home About section, Who We Are, Mission, Vision, Management Experience &amp; How We Serve
        </p>
      </div>

      {/* 1. Home About Section */}
      {aboutHome && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900">
              Home Page — About Mantech Section
            </h3>
            <button
              onClick={() => saveSection("about_home", aboutHome, "Home About")}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              Save
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Eyebrow Tag</label>
              <input
                type="text"
                value={aboutHome.tag}
                onChange={(e) => setAboutHome({ ...aboutHome, tag: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Primary Title</label>
              <input
                type="text"
                value={aboutHome.titlePrimary}
                onChange={(e) => setAboutHome({ ...aboutHome, titlePrimary: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Highlighted Subtitle</label>
              <input
                type="text"
                value={aboutHome.highlightYear}
                onChange={(e) => setAboutHome({ ...aboutHome, highlightYear: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Paragraphs (one per line)</label>
            <textarea
              rows={4}
              value={aboutHome.paragraphs.join("\n")}
              onChange={(e) =>
                setAboutHome({
                  ...aboutHome,
                  paragraphs: e.target.value.split("\n"),
                })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
        </div>
      )}

      {/* 2. About Page: Who We Are, Mission, Vision, Experience, Strengths */}
      {aboutPage && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-5 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900">
              About Page — Who We Are, Mission, Vision &amp; Strengths
            </h3>
            <button
              onClick={() => saveSection("about_page", aboutPage, "About Page")}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              Save All
            </button>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Who We Are — Heading</label>
            <input
              type="text"
              value={aboutPage.about.title}
              onChange={(e) =>
                setAboutPage({
                  ...aboutPage,
                  about: { ...aboutPage.about, title: e.target.value },
                })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 mb-3"
            />
            <label className="block font-bold text-slate-700 mb-1">Who We Are — Paragraphs (one per line)</label>
            <textarea
              rows={5}
              value={aboutPage.about.paragraphs.join("\n")}
              onChange={(e) =>
                setAboutPage({
                  ...aboutPage,
                  about: { ...aboutPage.about, paragraphs: e.target.value.split("\n") },
                })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 space-y-2">
              <label className="block font-bold text-slate-800">Mission Title</label>
              <input
                type="text"
                value={aboutPage.mission.title}
                onChange={(e) =>
                  setAboutPage({
                    ...aboutPage,
                    mission: { ...aboutPage.mission, title: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2"
              />
              <label className="block font-bold text-slate-800">Mission Description</label>
              <textarea
                rows={3}
                value={aboutPage.mission.description}
                onChange={(e) =>
                  setAboutPage({
                    ...aboutPage,
                    mission: { ...aboutPage.mission, description: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2"
              />
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 space-y-2">
              <label className="block font-bold text-slate-800">Vision Title</label>
              <input
                type="text"
                value={aboutPage.vision.title}
                onChange={(e) =>
                  setAboutPage({
                    ...aboutPage,
                    vision: { ...aboutPage.vision, title: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2"
              />
              <label className="block font-bold text-slate-800">Vision Description</label>
              <textarea
                rows={3}
                value={aboutPage.vision.description}
                onChange={(e) =>
                  setAboutPage({
                    ...aboutPage,
                    vision: { ...aboutPage.vision, description: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Management Experience Items (one per line)
              </label>
              <textarea
                rows={6}
                value={aboutPage.managementExperience.items.join("\n")}
                onChange={(e) =>
                  setAboutPage({
                    ...aboutPage,
                    managementExperience: {
                      ...aboutPage.managementExperience,
                      items: e.target.value.split("\n"),
                    },
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Our Strengths Items (one per line)
              </label>
              <textarea
                rows={6}
                value={aboutPage.strengths.items.join("\n")}
                onChange={(e) =>
                  setAboutPage({
                    ...aboutPage,
                    strengths: {
                      ...aboutPage.strengths,
                      items: e.target.value.split("\n"),
                    },
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. How We Serve */}
      {howWeServe && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900">
              How We Serve — 4 Process Steps
            </h3>
            <button
              onClick={() => saveSection("how_we_serve", howWeServe, "How We Serve")}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700"
            >
              <Save className="h-3.5 w-3.5" />
              Save
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {howWeServe.steps.map((step, idx) => (
              <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 space-y-2">
                <span className="font-bold text-teal-600">Step {step.num}</span>
                <input
                  type="text"
                  value={step.title}
                  onChange={(e) => {
                    const next = [...howWeServe.steps];
                    next[idx] = { ...step, title: e.target.value };
                    setHowWeServe({ ...howWeServe, steps: next });
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-bold"
                />
                <textarea
                  rows={2}
                  value={step.desc}
                  onChange={(e) => {
                    const next = [...howWeServe.steps];
                    next[idx] = { ...step, desc: e.target.value };
                    setHowWeServe({ ...howWeServe, steps: next });
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
