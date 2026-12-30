"use client";

import React, { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  CheckCircle2,
  Trash2,
  MessageSquare,
  ExternalLink,
} from "lucide-react";

interface InquiryDoc {
  _id: string;
  source: "contact" | "direct_inquiry" | "faq" | "quote";
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  newsletter: boolean;
  status: "new" | "read" | "replied" | "archived";
  isRead: boolean;
  createdAt: string;
}

const SOURCE_LABELS: Record<string, string> = {
  all: "All Sources",
  contact: "Contact Us Form",
  direct_inquiry: "Direct Inquiry",
  faq: "FAQ Question",
  quote: "Get a Quote",
};

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<InquiryDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [sourceFilter, setSourceFilter] = useState("all");
  const [selected, setSelected] = useState<InquiryDoc | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const loadMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/inquiries?source=${sourceFilter}`);
      const json = await res.json();
      if (json.success) setMessages(json.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      void loadMessages();
    }, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceFilter]);

  const updateStatus = async (id: string, status: string, isRead = true) => {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, isRead }),
    });
    if (res.ok) {
      showToast(`Marked as ${status}`);
      loadMessages();
      if (selected?._id === id) {
        setSelected({ ...selected, status: status as InquiryDoc["status"], isRead });
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this inquiry?")) return;
    const res = await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Inquiry deleted");
      if (selected?._id === id) setSelected(null);
      loadMessages();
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

      <div>
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <Mail className="h-5 w-5 text-teal-600" />
          Inquiries &amp; Contact Messages
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Unified inbox for Contact Us, Direct Inquiry, FAQ Questions &amp; Quote requests
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(SOURCE_LABELS).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setSourceFilter(key)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              sourceFilter === key
                ? "bg-teal-600 text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* List */}
        <div className="lg:col-span-5 space-y-2.5">
          {loading ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-400">
              Loading inquiries...
            </div>
          ) : messages.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
              <MessageSquare className="mx-auto h-8 w-8 text-slate-300 mb-2" />
              No inquiries received yet.
            </div>
          ) : (
            messages.map((m) => (
              <button
                key={m._id}
                onClick={() => {
                  setSelected(m);
                  if (!m.isRead) updateStatus(m._id, "read", true);
                }}
                className={`w-full text-left rounded-2xl border p-4 transition-all ${
                  selected?._id === m._id
                    ? "border-teal-500 bg-teal-50/30 shadow-xs"
                    : "border-slate-200/80 bg-white hover:border-teal-200"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-slate-900">
                    {m.name}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      m.status === "new"
                        ? "bg-amber-100 text-amber-800"
                        : m.status === "replied"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {m.status}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-700">
                    {SOURCE_LABELS[m.source] || m.source}
                  </span>
                  <span>•</span>
                  <span>{new Date(m.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="mt-2 text-xs text-slate-600 line-clamp-2">
                  {m.message}
                </p>
              </button>
            ))
          )}
        </div>

        {/* Detail Pane */}
        <div className="lg:col-span-7">
          {selected ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-5">
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-[10px] font-bold text-teal-700 border border-teal-200">
                    {SOURCE_LABELS[selected.source] || selected.source}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                    {selected.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Submitted on {new Date(selected.createdAt).toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => handleDelete(selected._id)}
                  className="rounded-xl border border-rose-200 p-2 text-rose-600 hover:bg-rose-50"
                  title="Delete Inquiry"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                {selected.email && (
                  <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3">
                    <Mail className="h-4 w-4 text-teal-600" />
                    <a
                      href={`mailto:${selected.email}`}
                      className="font-semibold text-slate-800 hover:text-teal-700"
                    >
                      {selected.email}
                    </a>
                  </div>
                )}
                {selected.phone && (
                  <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3">
                    <Phone className="h-4 w-4 text-teal-600" />
                    <a
                      href={`tel:${selected.phone}`}
                      className="font-semibold text-slate-800 hover:text-teal-700"
                    >
                      {selected.phone}
                    </a>
                  </div>
                )}
              </div>

              {selected.service && (
                <div className="text-xs">
                  <span className="font-bold text-slate-500">Requested Service: </span>
                  <span className="font-bold text-slate-900">{selected.service}</span>
                </div>
              )}

              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                {selected.message}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => updateStatus(selected._id, "replied", true)}
                    className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700"
                  >
                    Mark as Replied
                  </button>
                  <button
                    onClick={() => updateStatus(selected._id, "archived", true)}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Archive
                  </button>
                </div>

                <a
                  href={(() => {
                    const digits = (selected.phone || "").replace(/[^\d]/g, "");
                    const cleanPhone =
                      digits.length === 8 ? `968${digits}` : digits;
                    const text = [
                      `Dear ${selected.name},`,
                      "",
                      `Thank you for contacting *MANTECH Engineering & Investment LLC*${
                        selected.service ? ` regarding *${selected.service}*` : ""
                      }.`,
                      "",
                      "We have received your inquiry and our engineering team is reviewing your requirements. We would be glad to assist you with technical details, project scope, and next steps.",
                      "",
                      "Please let us know a convenient time for a brief discussion, or feel free to share any additional project specifications here.",
                      "",
                      "Best regards,",
                      "*MANTECH Engineering & Investment LLC*",
                      "Muscat, Sultanate of Oman",
                      "Tel: +968 7265 73 73 | info@mantechoman.com",
                    ].join("\n");
                    return cleanPhone
                      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
                      : `https://wa.me/?text=${encodeURIComponent(text)}`;
                  })()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => updateStatus(selected._id, "replied", true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#00B2A9]/40 bg-[#00B2A9]/15 px-4 py-2 text-xs font-bold text-[#52BD7E] hover:bg-[#00B2A9]/25 transition-colors"
                >
                  Reply via WhatsApp
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="flex h-72 items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white text-xs text-slate-400">
              Select an inquiry on the left to view full details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
