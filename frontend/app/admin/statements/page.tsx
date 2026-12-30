"use client";

import React, { useEffect, useState } from "react";
import {
  Quote,
  Plus,
  Pencil,
  Trash2,
  X,
  CheckCircle2,
  Loader2,
} from "lucide-react";

interface Subsection {
  heading?: string;
  text: string;
}

interface StatementDoc {
  _id: string;
  slug: string;
  title: string;
  order: number;
  intro?: string;
  bullets?: string[];
  subsections?: Subsection[];
  outro?: string;
}

export default function AdminStatementsPage() {
  const [statements, setStatements] = useState<StatementDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [order, setOrder] = useState(1);
  const [intro, setIntro] = useState("");
  const [bulletsText, setBulletsText] = useState("");
  const [subsections, setSubsections] = useState<Subsection[]>([]);
  const [outro, setOutro] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/statements");
      const json = await res.json();
      if (json.success) setStatements(json.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      void load();
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setTitle("");
    setOrder(statements.length + 1);
    setIntro("");
    setBulletsText("");
    setSubsections([]);
    setOutro("");
    setModalOpen(true);
  };

  const openEdit = (s: StatementDoc) => {
    setEditingId(s._id);
    setTitle(s.title);
    setOrder(s.order || 1);
    setIntro(s.intro || "");
    setBulletsText((s.bullets || []).join("\n"));
    setSubsections(s.subsections || []);
    setOutro(s.outro || "");
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title,
        order,
        intro,
        bullets: bulletsText
          .split("\n")
          .map((b) => b.trim())
          .filter(Boolean),
        subsections: subsections.filter((sub) => sub.text.trim()),
        outro,
      };
      const url = editingId
        ? `/api/admin/statements/${editingId}`
        : "/api/admin/statements";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setModalOpen(false);
        showToast(editingId ? "Statement updated!" : "Statement added!");
        load();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this statement section?")) return;
    const res = await fetch(`/api/admin/statements/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Statement deleted.");
      load();
    }
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-xs font-bold text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Quote className="h-5 w-5 text-teal-600" />
            Statements &amp; Operational SOPs
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage Site Survey, HDD Construction Sequence, Pilot Hole, Reaming &amp; Pipe Pulling statements
          </p>
        </div>

        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-teal-700"
        >
          <Plus className="h-4 w-4" />
          Add Statement
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-white border border-slate-200" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {statements.map((s) => (
            <div
              key={s._id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600">
                    Section #{s.order}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                    {s.title}
                  </h3>
                  {s.intro && (
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2">{s.intro}</p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-slate-500">
                    {s.subsections && s.subsections.length > 0 && (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold">
                        {s.subsections.length} Subsections
                      </span>
                    )}
                    {s.bullets && s.bullets.length > 0 && (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold">
                        {s.bullets.length} Bullet Points
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => openEdit(s)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s._id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base font-extrabold text-slate-900">
                {editingId ? "Edit Statement" : "Add Statement"}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4 text-xs">
              <div className="grid grid-cols-4 gap-3">
                <div className="col-span-3">
                  <label className="block font-bold text-slate-700 mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Order</label>
                  <input
                    type="number"
                    value={order}
                    onChange={(e) => setOrder(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Introduction Paragraph</label>
                <textarea
                  rows={3}
                  value={intro}
                  onChange={(e) => setIntro(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Bullet Points (one per line)
                </label>
                <textarea
                  rows={4}
                  value={bulletsText}
                  onChange={(e) => setBulletsText(e.target.value)}
                  placeholder="Enter each bullet point on a new line..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-700">Subsections</label>
                  <button
                    type="button"
                    onClick={() => setSubsections([...subsections, { heading: "", text: "" }])}
                    className="text-xs font-bold text-teal-600 hover:underline"
                  >
                    + Add Subsection
                  </button>
                </div>
                {subsections.map((sub, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 p-3 space-y-2 bg-slate-50/50">
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={sub.heading || ""}
                        onChange={(e) => {
                          const next = [...subsections];
                          next[idx] = { ...sub, heading: e.target.value };
                          setSubsections(next);
                        }}
                        placeholder="Subsection heading..."
                        className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold"
                      />
                      <button
                        type="button"
                        onClick={() => setSubsections(subsections.filter((_, i) => i !== idx))}
                        className="text-rose-500 hover:text-rose-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={sub.text}
                      onChange={(e) => {
                        const next = [...subsections];
                        next[idx] = { ...sub, text: e.target.value };
                        setSubsections(next);
                      }}
                      placeholder="Subsection content..."
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Closing / Outro Paragraph</label>
                <textarea
                  rows={2}
                  value={outro}
                  onChange={(e) => setOutro(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2 font-bold text-white hover:bg-teal-700"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {editingId ? "Save Changes" : "Create Statement"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
