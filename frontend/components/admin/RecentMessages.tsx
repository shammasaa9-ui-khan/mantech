"use client";

import React from "react";
import Link from "next/link";
import { Mail, ArrowUpRight, MessageSquare, CheckCircle2 } from "lucide-react";

export interface ContactMessageItem {
  id: string | number;
  name: string;
  email: string;
  subject?: string;
  message?: string;
  is_read?: boolean;
  created_at?: string;
}

interface RecentMessagesProps {
  messages: ContactMessageItem[];
  isLoading?: boolean;
}

export default function RecentMessages({
  messages,
  isLoading = false,
}: RecentMessagesProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
            <Mail className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Recent Contact Messages</h2>
            <p className="text-xs text-slate-500">
              Customer inquiries submitted through website forms
            </p>
          </div>
        </div>
        <Link
          href="/admin/messages"
          className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:text-teal-700"
        >
          View all
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Content */}
      <div className="mt-4 flex-1">
        {isLoading ? (
          <div className="space-y-3 py-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-12 w-full animate-pulse rounded-lg bg-slate-100"
              />
            ))}
          </div>
        ) : messages && messages.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="group flex items-start justify-between py-3 transition-colors hover:bg-slate-50/60"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 font-semibold text-xs">
                    {msg.name?.charAt(0)?.toUpperCase() || "M"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {msg.name}
                      </h3>
                      {!msg.is_read && (
                        <span className="rounded bg-amber-500/10 px-1.5 py-0.2 text-[10px] font-semibold text-amber-700">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">{msg.email}</p>
                    {msg.subject && (
                      <p className="mt-1 line-clamp-1 text-xs font-medium text-slate-700">
                        {msg.subject}
                      </p>
                    )}
                  </div>
                </div>

                <span className="text-[11px] text-slate-400 shrink-0">
                  {msg.created_at
                    ? new Date(msg.created_at).toLocaleDateString()
                    : "Just now"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          /* Clean Empty State */
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-10 px-4 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400 shadow-2xs">
              <MessageSquare className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-slate-800">
              No contact inquiries yet
            </h3>
            <p className="mt-1 max-w-xs text-xs text-slate-500">
              When visitors submit questions or project inquiries via the MANTECH website, they will appear here.
            </p>
            <div className="mt-4 flex items-center gap-1.5 text-xs text-teal-700 font-medium">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Inbox ready to receive inquiries
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
