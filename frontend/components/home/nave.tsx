"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { navData, NavItem } from "@/data/home/naveData";

const LEFT_NAV_LINKS = navData.links.slice(0, 3);
const RIGHT_NAV_LINKS = navData.links.slice(3);
const SCROLL_SECTIONS = ["#home", "#projects", "#about", "#assets", "#statements", "#contact"] as const;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function Nave() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#home");
  const showPill = isScrolled || pathname !== "/";
  const currentActiveHref =
    pathname === "/about" || pathname === "/assets" || pathname === "/contact"
      ? pathname
      : activeHref;
  const scrollRafRef = useRef<number | null>(null);
  const activeHrefRef = useRef<string>("#home");

  const updateActiveHref = useCallback((href: string) => {
    activeHrefRef.current = href;
    setActiveHref(href);
  }, []);

  const stopScrollAnimation = useCallback(() => {
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
      document.documentElement.style.scrollBehavior = "";
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const homeEl = document.getElementById("home");
      const heroThreshold = homeEl ? Math.max(homeEl.offsetHeight - 100, 300) : 550;
      setIsScrolled(y > heroThreshold);

      // Skip scroll-spy updates while programmatic smooth scroll is running
      if (scrollRafRef.current !== null) return;

      if (y < 120) {
        updateActiveHref("#home");
        return;
      }

      const probeY = y + (window.innerWidth >= 1024 ? 140 : 120);
      let matched: string = "#home";
      for (const selector of SCROLL_SECTIONS) {
        if (selector === "#home") continue;
        const el = document.getElementById(selector.slice(1));
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (probeY >= top) {
          matched = selector;
        }
      }

      // Preserve MAJOR PROJECTS highlight when user stays inside Projects section
      if (matched === "#projects" && activeHrefRef.current === "#major-projects") {
        return;
      }
      updateActiveHref(matched);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      stopScrollAnimation();
    };
  }, [stopScrollAnimation, updateActiveHref]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string, highlightHref?: string) => {
      if (!href.startsWith("#") || window.location.pathname !== "/") {
        setMobileMenuOpen(false);
        return;
      }

      e.preventDefault();
      setMobileMenuOpen(false);

      if (highlightHref) {
        updateActiveHref(highlightHref);
      } else if (navData.links.some((link) => link.href === href)) {
        updateActiveHref(href);
      }

      let targetY = 0;
      if (href !== "#home") {
        const targetEl = document.getElementById(href.slice(1));
        if (!targetEl) return;
        const navOffset = window.innerWidth >= 1024 ? 76 : 68;
        const rawTop = targetEl.getBoundingClientRect().top + window.scrollY - navOffset;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        targetY = Math.max(0, Math.min(rawTop, maxScroll));
      }

      window.history.pushState(null, "", href);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        stopScrollAnimation();
        window.scrollTo({ top: targetY, behavior: "auto" });
        return;
      }

      stopScrollAnimation();

      const startY = window.scrollY;
      const delta = targetY - startY;
      if (Math.abs(delta) < 2) {
        window.scrollTo(0, targetY);
        return;
      }

      const duration = Math.min(1000, Math.max(460, 380 + Math.abs(delta) * 0.18));
      const rootEl = document.documentElement;
      rootEl.style.scrollBehavior = "auto";

      const cancelOnUserInput = () => {
        stopScrollAnimation();
        window.removeEventListener("wheel", cancelOnUserInput);
        window.removeEventListener("touchstart", cancelOnUserInput);
      };
      window.addEventListener("wheel", cancelOnUserInput, { passive: true, once: true });
      window.addEventListener("touchstart", cancelOnUserInput, { passive: true, once: true });

      let startTime: number | null = null;
      const triggerArrivalAnimation = () => {
        if (href === "#home") return;
        const targetEl = document.getElementById(href.slice(1));
        if (!targetEl) return;
        targetEl.classList.remove("section-arrive");
        void targetEl.offsetWidth;
        targetEl.classList.add("section-arrive");
        window.setTimeout(() => {
          targetEl.classList.remove("section-arrive");
        }, 650);
      };

      const step = (timestamp: number) => {
        if (startTime === null) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        window.scrollTo(0, startY + delta * eased);

        if (progress < 1) {
          scrollRafRef.current = window.requestAnimationFrame(step);
        } else {
          scrollRafRef.current = null;
          rootEl.style.scrollBehavior = "";
          window.removeEventListener("wheel", cancelOnUserInput);
          window.removeEventListener("touchstart", cancelOnUserInput);
          triggerArrivalAnimation();
        }
      };

      scrollRafRef.current = window.requestAnimationFrame(step);
    },
    [stopScrollAnimation, updateActiveHref]
  );

  const resolveHref = useCallback(
    (href: string) => {
      if (href.startsWith("#") && pathname !== "/") {
        return `/${href}`;
      }
      return href;
    },
    [pathname]
  );

  const renderDesktopLink = (item: NavItem) => {
    const isActive = currentActiveHref === item.href;
    return (
      <Link
        key={item.href}
        href={resolveHref(item.href)}
        onClick={(e) => handleNavClick(e, item.href)}
        className={`group relative text-xs xl:text-sm font-bold tracking-wider uppercase pb-1.5 cursor-pointer whitespace-nowrap transition-colors duration-300 ${
          isActive
            ? showPill
              ? "text-[#FAF3DF]"
              : "text-[#083C2F]"
            : showPill
              ? "text-[#FAF3DF]/85 hover:text-white"
              : "text-[#083C2F] hover:opacity-75"
        }`}
      >
        <span className="relative block overflow-hidden leading-tight">
          <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
            {item.label}
          </span>
          <span
            aria-hidden="true"
            className="block absolute top-full left-0 transition-transform duration-300 ease-out group-hover:-translate-y-full"
          >
            {item.label}
          </span>
        </span>
        {isActive && (
          <span
            className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full transition-colors duration-300 ${
              showPill ? "bg-[#FAF3DF]" : "bg-[#083C2F]"
            }`}
          />
        )}
      </Link>
    );
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 ${
        mobileMenuOpen ? "z-[80]" : showPill ? "z-[70]" : "z-50"
      } flex justify-center pointer-events-none transition-all duration-300 ease-out`}
    >
      {/* Dynamic Navbar: Floating Rounded Green Pill on Mobile (Always like scrolled), Desktop dynamic */}
      <div
        className={`w-full pointer-events-auto transition-all duration-300 ease-out max-w-[95%] mt-2 rounded-2xl bg-[#083C2F]/80 backdrop-blur-xl shadow-xl shadow-black/25 border border-[#FAF3DF]/20 px-4 py-1.5 text-[#FAF3DF] ${
          showPill
            ? "sm:max-w-6xl xl:max-w-7xl sm:mt-3 sm:px-6 lg:px-8 sm:py-2"
            : "lg:max-w-full lg:mt-0 lg:rounded-none lg:bg-[#FAF3DF] lg:shadow-none lg:border-none lg:px-10 xl:px-12 lg:py-2.5 xl:py-3 lg:text-[#083C2F]"
        }`}
      >
        <div
          className={`flex items-center justify-between w-full transition-all duration-300 h-12 sm:h-14 ${
            showPill ? "" : "lg:h-18"
          }`}
        >
          {/* 1. LEFT: Brand Logo */}
          <Link
            href={resolveHref("#home")}
            onClick={(e) => handleNavClick(e, "#home")}
            className="shrink-0 flex items-center group py-1 pr-3 xl:pr-5 cursor-pointer"
          >
            <div className="relative flex items-center h-9 sm:h-11 md:h-12 w-auto transition-all duration-300">
              {/* Mobile (< lg): Light Logo */}
              <Image
                src="/images/logo/logo-light.webp"
                alt={navData.logo.alt}
                width={220}
                height={75}
                unoptimized
                priority
                className="object-contain h-full w-auto transition-transform group-hover:scale-102 lg:hidden"
              />
              {/* Desktop (>= lg): Dynamic based on showPill */}
              <Image
                src={showPill ? "/images/logo/logo-light.webp" : navData.logo.src}
                alt={navData.logo.alt}
                width={220}
                height={75}
                unoptimized
                priority
                className="object-contain h-full w-auto transition-transform group-hover:scale-102 hidden lg:block"
              />
            </div>
          </Link>

          {/* Left Vertical Divider */}
          <div
            className={`hidden lg:block h-6 w-[1px] shrink-0 mr-3 xl:mr-5 transition-colors duration-300 ${
              showPill ? "bg-[#FAF3DF]/25" : "bg-[#083C2F]/20"
            }`}
          />

          {/* 2. CENTER: Linear Nav Items */}
          <nav className="hidden lg:flex items-center space-x-3.5 xl:space-x-5 flex-1 justify-center">
            {LEFT_NAV_LINKS.map(renderDesktopLink)}

            {/* CENTER BRAND TITLE: MANTECH OMAN (Only visible at start on home, hidden when scrolled) */}
            {!showPill && (
              <Link
                href={navData.centerBrand.href}
                onClick={(e) => handleNavClick(e, navData.centerBrand.href, "#about")}
                className="px-2 xl:px-4 pb-0.5 cursor-pointer transition-transform hover:scale-103 shrink-0 flex items-center animate-in fade-in duration-300"
              >
                <span className="font-sans text-2xl sm:text-3xl lg:text-[36px] xl:text-[44px] 2xl:text-[48px] font-bold tracking-[0.02em] text-[#083C2F] uppercase leading-none hover:opacity-85 transition-opacity whitespace-nowrap">
                  {navData.centerBrand.title}
                </span>
              </Link>
            )}

            {RIGHT_NAV_LINKS.map(renderDesktopLink)}
          </nav>

          {/* Right Vertical Divider */}
          <div
            className={`hidden lg:block h-6 w-[1px] shrink-0 ml-3 xl:ml-5 transition-colors duration-300 ${
              showPill ? "bg-[#FAF3DF]/25" : "bg-[#083C2F]/20"
            }`}
          />

          {/* 3. RIGHT: CTA Button + Hamburger Toggle */}
          <div className="flex items-center pl-3 xl:pl-5 shrink-0">
            <Link
              href={resolveHref(navData.cta.href)}
              onClick={(e) => handleNavClick(e, navData.cta.href, "#contact")}
              className={`hidden sm:inline-flex items-center gap-1.5 font-bold text-xs tracking-wider px-5 py-2.5 rounded-full uppercase transition-all duration-200 shadow-sm hover:scale-103 cursor-pointer shrink-0 whitespace-nowrap ${
                showPill
                  ? "bg-[#FAF3DF] hover:bg-white text-[#083C2F]"
                  : "bg-[#083C2F] hover:bg-[#052920] text-white"
              }`}
            >
              <span>{navData.cta.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 transition-colors cursor-pointer text-[#FAF3DF]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 pt-3 pb-1 border-t border-[#FAF3DF]/15 animate-in slide-in-from-top-2 duration-200 bg-transparent text-[#FAF3DF]">
            <nav className="flex flex-col space-y-2.5 px-1">
              {navData.links.map((item, idx) => {
                const isActive = currentActiveHref === item.href;
                return (
                  <Link
                    key={item.href}
                    href={resolveHref(item.href)}
                    onClick={(e) => handleNavClick(e, item.href)}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className={`animate-nav-item flex items-center justify-between text-sm font-bold tracking-wider py-1.5 px-2 rounded-xl uppercase transition-all active:scale-98 ${
                      isActive
                        ? "text-[#FAF3DF] bg-white/10"
                        : "opacity-90 hover:opacity-100 hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FAF3DF]" />
                    )}
                  </Link>
                );
              })}

              {/* Mobile CTA */}
              <div
                style={{ animationDelay: `${navData.links.length * 45}ms` }}
                className="animate-nav-item pt-3 border-t border-[#FAF3DF]/20"
              >
                <Link
                  href={resolveHref(navData.cta.href)}
                  onClick={(e) => handleNavClick(e, navData.cta.href, "#contact")}
                  className="w-full inline-flex items-center justify-center gap-2 font-bold py-2.5 rounded-full text-xs uppercase tracking-wider shadow-md bg-[#FAF3DF] text-[#083C2F] hover:bg-white active:scale-98 transition-transform"
                >
                  <span>{navData.cta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
