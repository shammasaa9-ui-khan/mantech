"use client";

import React, { useEffect, useState } from "react";
import {
  FolderGit2,
  Plus,
  Search,
  Pencil,
  Trash2,
  Award,
  X,
  CheckCircle2,
  Loader2,
} from "lucide-react";

interface ProjectDoc {
  _id: string;
  slNo: number;
  title: string;
  scope: string;
  client: string;
  contractor: string;
  duration: string;
  certificate: string;
  category: string;
  isMajor: boolean;
  status: string;
}

const emptyForm = {
  slNo: 1,
  title: "",
  scope: "",
  client: "",
  contractor: "",
  duration: "",
  certificate: "YES",
  category: "HDD",
  isMajor: false,
  status: "Completed",
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | "HDD" | "PIPE JACKING">("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/projects");
      const json = await res.json();
      if (json.success) setProjects(json.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      void loadProjects();
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm, slNo: projects.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (p: ProjectDoc) => {
    setEditingId(p._id);
    setForm({
      slNo: p.slNo,
      title: p.title,
      scope: p.scope,
      client: p.client,
      contractor: p.contractor,
      duration: p.duration,
      certificate: p.certificate,
      category: p.category || "HDD",
      isMajor: Boolean(p.isMajor),
      status: p.status || "Completed",
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId
        ? `/api/admin/projects/${editingId}`
        : "/api/admin/projects";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (json.success) {
        setModalOpen(false);
        showToast(editingId ? "Project updated!" : "Project added!");
        loadProjects();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Project deleted.");
      loadProjects();
    }
  };

  const toggleMajor = async (p: ProjectDoc) => {
    const res = await fetch(`/api/admin/projects/${p._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isMajor: !p.isMajor }),
    });
    if (res.ok) {
      showToast(p.isMajor ? "Removed from Major Projects" : "Marked as Major Project");
      loadProjects();
    }
  };

  const filtered = projects.filter((p) => {
    const cat = (p.category || "HDD").toUpperCase();
    const matchesCat = categoryFilter === "ALL" || cat === categoryFilter;
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.client.toLowerCase().includes(search.toLowerCase()) ||
      p.contractor.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-xs font-bold text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <FolderGit2 className="h-5 w-5 text-teal-600" />
            Projects &amp; Experience
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage Ongoing &amp; Completed HDD Projects displayed on the website
          </p>
        </div>

        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-teal-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add New Project
        </button>
      </div>

      {/* Category Filter + Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { key: "ALL", label: "All Projects" },
              { key: "HDD", label: "HDD Projects" },
              { key: "PIPE JACKING", label: "Pipe Jacking Projects" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setCategoryFilter(tab.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                categoryFilter === tab.key
                  ? "bg-[#083C2F] text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by project title, client, or contractor..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="max-h-[calc(100vh-280px)] overflow-auto">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 z-10 border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-600 backdrop-blur-sm">
              <tr>
                <th className="px-4 py-3.5">Sl.No</th>
                <th className="px-4 py-3.5">Project No. &amp; Title</th>
                <th className="px-4 py-3.5">Scope</th>
                <th className="px-4 py-3.5">Client</th>
                <th className="px-4 py-3.5">Main Contractor</th>
                <th className="px-4 py-3.5">Start - End Date</th>
                <th className="px-4 py-3.5">Cert.</th>
                <th className="px-4 py-3.5">Major</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={9} className="px-4 py-10 text-center text-slate-400">
                    Loading projects...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-10 text-center text-slate-400">
                    No projects found.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3.5 font-bold text-slate-700">{p.slNo}</td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900 max-w-xs">
                      {p.title}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 max-w-xs">{p.scope}</td>
                    <td className="px-4 py-3.5 text-slate-700">{p.client}</td>
                    <td className="px-4 py-3.5 text-slate-700">{p.contractor}</td>
                    <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">{p.duration}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          p.certificate === "YES"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {p.certificate}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        onClick={() => toggleMajor(p)}
                        title="Toggle Major Project"
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold border transition-colors ${
                          p.isMajor
                            ? "bg-teal-50 text-teal-700 border-teal-200"
                            : "bg-slate-50 text-slate-400 border-slate-200 hover:text-slate-600"
                        }`}
                      >
                        <Award className="h-3 w-3" />
                        {p.isMajor ? "Major" : "Standard"}
                      </button>
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <button
                        onClick={() => openEdit(p)}
                        className="mr-1.5 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-teal-600"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base font-extrabold text-slate-900">
                {editingId ? "Edit Project" : "Add New Project"}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4 text-xs">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Sl.No</label>
                  <input
                    type="number"
                    value={form.slNo}
                    onChange={(e) => setForm({ ...form, slNo: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Project No. &amp; Title *</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Type</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                  >
                    <option value="HDD">HDD</option>
                    <option value="PIPE JACKING">PIPE JACKING</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Brief Scope of Works</label>
                <textarea
                  rows={2}
                  value={form.scope}
                  onChange={(e) => setForm({ ...form, scope: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Client</label>
                  <input
                    type="text"
                    value={form.client}
                    onChange={(e) => setForm({ ...form, client: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Main Contractor</label>
                  <input
                    type="text"
                    value={form.contractor}
                    onChange={(e) => setForm({ ...form, contractor: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Start - End Date</label>
                  <input
                    type="text"
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    placeholder="01/04/2026 - TILL DATE"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Completion Certificate</label>
                  <select
                    value={form.certificate}
                    onChange={(e) => setForm({ ...form, certificate: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                  >
                    <option value="YES">YES</option>
                    <option value="NO">NO</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
                  >
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2 pt-1 font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={form.isMajor}
                  onChange={(e) => setForm({ ...form, isMajor: e.target.checked })}
                  className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                />
                Highlight as Major Project (Flagship Contract)
              </label>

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
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2 font-bold text-white hover:bg-teal-700 disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {editingId ? "Save Changes" : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
