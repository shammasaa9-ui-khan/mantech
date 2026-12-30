"use client";

import React, { useEffect, useState } from "react";
import { Settings, Save, RefreshCw, CheckCircle2, Loader2 } from "lucide-react";

interface ContactInfoData {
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

export default function AdminSettingsPage() {
  const [contact, setContact] = useState<ContactInfoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/content?key=contact_info");
        const json = await res.json();
        if (json.success && json.data) setContact(json.data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "contact_info", data: contact }),
      });
      if (res.ok) showToast("Contact & Branch settings saved!");
    } finally {
      setSaving(false);
    }
  };

  const handleSeed = async (force: boolean) => {
    if (
      force &&
      !confirm("Reset all website sections (Projects, Assets, Statements, FAQs, Testimonials, About, Contact) to default values?")
    ) {
      return;
    }
    setSyncing(true);
    try {
      const res = await fetch("/api/admin/seed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ force }),
      });
      const json = await res.json();
      if (json.success) showToast(json.message);
    } finally {
      setSyncing(false);
    }
  };

  if (loading) {
    return <div className="h-64 animate-pulse rounded-2xl bg-white border border-slate-200" />;
  }

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-xs font-bold text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      <div>
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <Settings className="h-5 w-5 text-teal-600" />
          Contact Details &amp; Portal Settings
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Manage Contact Us page details, office hours, Google Maps &amp; WhatsApp links, and database sync
        </p>
      </div>

      {contact && (
        <form
          onSubmit={handleSaveContact}
          className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-5 text-xs"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900">
              Company Contact &amp; Branch Information
            </h3>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              Save Settings
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Company Legal Name</label>
              <input
                type="text"
                value={contact.branchCard.name}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    branchCard: { ...contact.branchCard, name: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Branch Badge</label>
              <input
                type="text"
                value={contact.branchCard.badge}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    branchCard: { ...contact.branchCard, badge: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
              <input
                type="text"
                value={contact.branchCard.phone}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    branchCard: {
                      ...contact.branchCard,
                      phone: e.target.value,
                      phoneHref: `tel:${e.target.value.replace(/\s+/g, "")}`,
                    },
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={contact.branchCard.email}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    branchCard: {
                      ...contact.branchCard,
                      email: e.target.value,
                      emailHref: `mailto:${e.target.value}`,
                    },
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Office Hours</label>
              <input
                type="text"
                value={contact.branchCard.hours}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    branchCard: { ...contact.branchCard, hours: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Full Address</label>
            <input
              type="text"
              value={contact.branchCard.address}
              onChange={(e) =>
                setContact({
                  ...contact,
                  location: e.target.value,
                  branchCard: { ...contact.branchCard, address: e.target.value },
                })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-bold text-slate-700 mb-1">WhatsApp Link</label>
              <input
                type="text"
                value={contact.branchCard.whatsappHref}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    branchCard: { ...contact.branchCard, whatsappHref: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Google Maps Link</label>
              <input
                type="text"
                value={contact.branchCard.mapsHref}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    branchCard: { ...contact.branchCard, mapsHref: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Contact Form Service Options (one per line)
            </label>
            <textarea
              rows={4}
              value={contact.services.join("\n")}
              onChange={(e) =>
                setContact({ ...contact, services: e.target.value.split("\n") })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
        </form>
      )}

      {/* Database Sync */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900">
            MongoDB Content Sync &amp; Reset
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Sync missing default website data into MongoDB or reset all sections to factory defaults.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleSeed(false)}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`} />
            Sync Missing Data
          </button>
          <button
            onClick={() => handleSeed(true)}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
          >
            Reset to Defaults
          </button>
        </div>
      </div>
    </div>
  );
}
