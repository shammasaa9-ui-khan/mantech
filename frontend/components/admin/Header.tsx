"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Bell, User } from "lucide-react";

interface HeaderProps {
  onToggleSidebar: () => void;
  title?: string;
  subtitle?: string;
}

export default function Header({
  onToggleSidebar,
  title,
  subtitle,
}: HeaderProps) {
  const pathname = usePathname();
  const [adminUser, setAdminUser] = useState<{
    name: string;
    email: string;
  } | null>(null);
  const [unreadCount, setUnreadCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/auth/me")
      .then((res) => res.json())
      .then((json) => {
        if (active && json.success && json.user) {
          setAdminUser(json.user);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const loadUnread = () => {
      fetch("/api/dashboard/stats")
        .then((res) => res.json())
        .then((json) => {
          if (active && json.success && json.data) {
            setUnreadCount(Number(json.data.unreadMessages || 0));
          }
        })
        .catch(() => {});
    };
    loadUnread();
    const interval = setInterval(loadUnread, 30000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [pathname]);
  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-white/10 bg-[#09090b] px-4 sm:px-6 lg:px-7">
      {/* Left: Mobile Toggle & Welcome Message */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="rounded-xl border border-white/15 bg-[#083C2F] p-2 text-zinc-200 hover:text-white lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {title || (
              <>
                Welcome, <span className="text-[#00B2A9]">Admin</span>
              </>
            )}
          </h1>
          <p className="hidden text-xs text-zinc-400 sm:block">
            {subtitle || "Here's your MANTECH website & operations overview"}
          </p>
        </div>
      </div>

      {/* Right: Circular Icon Buttons & Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <Link
          href="/admin/messages"
          title="Inquiries & Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111113] text-zinc-200 transition-colors hover:border-[#00B2A9] hover:text-white"
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#00B2A9] px-1 text-[10px] font-extrabold text-[#09090b] ring-2 ring-[#09090b]">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Link>

        <div className="hidden sm:flex items-center gap-2.5 rounded-full border border-white/15 bg-[#111113] py-1.5 pl-1.5 pr-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#083C2F] text-white font-bold">
            <User className="h-4 w-4" />
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold text-white leading-tight">
              {adminUser?.name || "Super Admin"}
            </p>
            <p className="text-[10px] text-zinc-400 leading-tight">
              {adminUser?.email || "Loading..."}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
