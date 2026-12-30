"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Home,
  FileText,
  Quote,
  Layers,
  FolderGit2,
  Award,
  Mail,
  Settings,
  ExternalLink,
  LogOut,
  X,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const navigationItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Home", href: "/admin/website-overview", icon: Home },
    { name: "About Us", href: "/admin/about", icon: FileText },
    { name: "Statements", href: "/admin/statements", icon: Quote },
    { name: "Assets", href: "/admin/assets", icon: Layers },
    { name: "Projects", href: "/admin/projects", icon: FolderGit2 },
    { name: "Major Projects", href: "/admin/major-projects", icon: Award },
    { name: "Inquiries", href: "/admin/messages", icon: Mail },
  ];

  const isSettingsActive = pathname?.startsWith("/admin/settings");

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container - Solid Black */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-64 flex-col bg-[#09090b] border-r border-white/10 text-zinc-300 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-20 items-center justify-between px-6">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
          >
            <Image
              src="/images/logo/logo-light.webp"
              alt="MANTECH Logo"
              width={130}
              height={36}
              className="h-8 w-auto object-contain"
              priority
            />
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          <nav className="space-y-1.5">
            {navigationItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/admin/dashboard" &&
                  pathname?.startsWith(item.href));

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => {
                    if (window.innerWidth < 1024) onClose();
                  }}
                  className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#083C2F] text-white font-semibold border border-[#00B2A9]/30 shadow-sm"
                      : "text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100"
                  }`}
                >
                  <item.icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive
                        ? "text-[#00B2A9]"
                        : "text-zinc-500 group-hover:text-zinc-200"
                    }`}
                  />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Links: Settings & Back to Website */}
        <div className="space-y-1.5 border-t border-white/[0.06] px-4 py-4">
          <Link
            href="/admin/settings"
            onClick={() => {
              if (window.innerWidth < 1024) onClose();
            }}
            className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
              isSettingsActive
                ? "bg-[#083C2F] text-white font-semibold border border-[#00B2A9]/30"
                : "text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100"
            }`}
          >
            <Settings className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-zinc-200" />
            <span>Settings</span>
          </Link>

          <Link
            href="/"
            className="group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-400 transition-all hover:bg-white/[0.04] hover:text-zinc-100"
          >
            <ExternalLink className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-zinc-200" />
            <span>Visit Website</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-rose-400 transition-all hover:bg-rose-500/10 hover:text-rose-300"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
