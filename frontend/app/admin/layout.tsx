"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#09090b] text-zinc-100 antialiased font-sans selection:bg-[#00B2A9]/30 selection:text-white">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0 h-full p-2 sm:p-3 lg:p-4">
        <div className="relative flex flex-1 flex-col min-h-0 overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl">
          {/* Subtle ambient top-right green glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[#00B2A9]/10 blur-3xl"
          />

          <Header
            onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
          />

          <main className="admin-dark-shell relative z-10 flex-1 overflow-y-auto bg-white text-slate-900 p-4 sm:p-6 lg:p-7">
            <div className="mx-auto max-w-7xl">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
