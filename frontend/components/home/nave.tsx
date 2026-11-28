"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { navData } from "@/data/home/naveData";

export default function Nave() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 ${
        mobileMenuOpen ? "z-[80]" : isScrolled ? "z-[70]" : "z-50"
      } flex justify-center pointer-events-none transition-all duration-300 ease-out`}
    >
      {/* Dynamic Navbar: Curved on Mobile Hero, Flat on Desktop, Curved Green Bar on Scroll */}
      <div
        className={`w-full pointer-events-auto transition-all duration-300 ease-out ${
          isScrolled
            ? "max-w-[95%] sm:max-w-6xl xl:max-w-7xl mt-2 sm:mt-3 rounded-2xl bg-[#083C2F]/95 backdrop-blur-md shadow-xl shadow-black/20 border border-[#FAF3DF]/20 px-4 sm:px-6 lg:px-8 py-1.5 sm:py-2 text-[#FAF3DF]"
            : "max-w-full mt-0 rounded-b-2xl sm:rounded-b-3xl md:rounded-none bg-white lg:bg-[#FAF3DF] shadow-sm md:shadow-none border-none px-4 sm:px-6 lg:px-10 xl:px-12 py-2.5 sm:py-3 text-[#083C2F]"
        }`}
      >
        <div
          className={`flex items-center justify-between w-full transition-all duration-300 ${
            isScrolled ? "h-12 sm:h-14" : "h-14 sm:h-16 lg:h-18"
          }`}
        >
          
          {/* 1. LEFT: Brand Logo (Maintained constant previous size & authentic colors) */}
          <Link href="/" className="shrink-0 flex items-center group py-1 pr-3 xl:pr-5">
            <div className="relative flex items-center h-9 sm:h-11 md:h-12 w-auto transition-all duration-300">
              <Image
                src={isScrolled ? "/images/logo/logo-light.png" : navData.logo.src}
                alt={navData.logo.alt}
                width={220}
                height={75}
                unoptimized
                priority
                className="object-contain h-full w-auto transition-transform group-hover:scale-102"
              />
            </div>
          </Link>

          {/* Left Vertical Divider */}
          <div
            className={`hidden lg:block h-6 w-[1px] shrink-0 mr-3 xl:mr-5 transition-colors duration-300 ${
              isScrolled ? "bg-[#FAF3DF]/25" : "bg-[#083C2F]/20"
            }`}
          />

          {/* 2. CENTER: Linear Nav Items */}
          <nav className="hidden lg:flex items-center space-x-3.5 xl:space-x-5 flex-1 justify-center">
            {/* HOME */}
            <Link
              href="/"
              className={`relative text-xs xl:text-sm font-bold tracking-wider uppercase pb-1.5 cursor-pointer whitespace-nowrap transition-colors duration-300 ${
                isScrolled ? "text-[#FAF3DF]" : "text-[#083C2F]"
              }`}
            >
              <span>HOME</span>
              <span
                className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full transition-colors duration-300 ${
                  isScrolled ? "bg-[#FAF3DF]" : "bg-[#083C2F]"
                }`}
              />
            </Link>

            {/* ABOUT US */}
            <Link
              href="#about"
              className={`text-xs xl:text-sm font-bold tracking-wider uppercase pb-1.5 cursor-pointer whitespace-nowrap transition-colors duration-300 ${
                isScrolled ? "text-[#FAF3DF]/85 hover:text-white" : "text-[#083C2F] hover:opacity-75"
              }`}
            >
              ABOUT US
            </Link>

            {/* STATEMENTS */}
            <Link
              href="#statements"
              className={`text-xs xl:text-sm font-bold tracking-wider uppercase pb-1.5 cursor-pointer whitespace-nowrap transition-colors duration-300 ${
                isScrolled ? "text-[#FAF3DF]/85 hover:text-white" : "text-[#083C2F] hover:opacity-75"
              }`}
            >
              STATEMENTS
            </Link>

            {/* ASSET */}
            <Link
              href="#asset"
              className={`text-xs xl:text-sm font-bold tracking-wider uppercase pb-1.5 cursor-pointer whitespace-nowrap transition-colors duration-300 ${
                isScrolled ? "text-[#FAF3DF]/85 hover:text-white" : "text-[#083C2F] hover:opacity-75"
              }`}
            >
              ASSET
            </Link>

            {/* CENTER BRAND TITLE: MANTECH OMAN (Only visible at start, hidden when scrolled/moving) */}
            {!isScrolled && (
              <Link
                href="#oman"
                className="px-2 xl:px-4 pb-0.5 cursor-pointer transition-transform hover:scale-103 shrink-0 flex items-center animate-in fade-in duration-300"
              >
                <span className="font-sans text-2xl sm:text-3xl lg:text-[30px] xl:text-[36px] 2xl:text-[40px] font-bold tracking-[0.02em] text-[#083C2F] uppercase leading-none hover:opacity-85 transition-opacity whitespace-nowrap">
                  MANTECH OMAN
                </span>
              </Link>
            )}

            {/* PROJECTS */}
            <Link
              href="#projects"
              className={`text-xs xl:text-sm font-bold tracking-wider uppercase pb-1.5 cursor-pointer whitespace-nowrap transition-colors duration-300 ${
                isScrolled ? "text-[#FAF3DF]/85 hover:text-white" : "text-[#083C2F] hover:opacity-75"
              }`}
            >
              PROJECTS
            </Link>

            {/* MAJOR PROJECTS */}
            <Link
              href="#major-projects"
              className={`text-xs xl:text-sm font-bold tracking-wider uppercase pb-1.5 cursor-pointer whitespace-nowrap transition-colors duration-300 ${
                isScrolled ? "text-[#FAF3DF]/85 hover:text-white" : "text-[#083C2F] hover:opacity-75"
              }`}
            >
              MAJOR PROJECTS
            </Link>

            {/* CONTACT */}
            <Link
              href="#contact"
              className={`text-xs xl:text-sm font-bold tracking-wider uppercase pb-1.5 cursor-pointer whitespace-nowrap transition-colors duration-300 ${
                isScrolled ? "text-[#FAF3DF]/85 hover:text-white" : "text-[#083C2F] hover:opacity-75"
              }`}
            >
              CONTACT
            </Link>
          </nav>

          {/* Right Vertical Divider */}
          <div
            className={`hidden lg:block h-6 w-[1px] shrink-0 ml-3 xl:ml-5 transition-colors duration-300 ${
              isScrolled ? "bg-[#FAF3DF]/25" : "bg-[#083C2F]/20"
            }`}
          />

          {/* 3. RIGHT: CTA Button */}
          <div className="flex items-center pl-3 xl:pl-5 shrink-0">
            <Link
              href={navData.cta.href}
              className={`hidden sm:inline-flex items-center gap-1.5 font-bold text-xs tracking-wider px-5 py-2.5 rounded-full uppercase transition-all duration-200 shadow-sm hover:scale-103 cursor-pointer shrink-0 whitespace-nowrap ${
                isScrolled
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
              className={`lg:hidden p-1.5 transition-colors cursor-pointer ${
                isScrolled ? "text-[#FAF3DF]" : "text-[#083C2F]"
              }`}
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
          <div
            className={`lg:hidden mt-3 pt-4 pb-4 border rounded-2xl p-4 shadow-xl animate-in slide-in-from-top-2 duration-200 ${
              isScrolled
                ? "bg-[#083C2F] text-[#FAF3DF] border-[#FAF3DF]/20"
                : "bg-[#FAF3DF] text-[#083C2F] border-[#083C2F]/15"
            }`}
          >
            <nav className="flex flex-col space-y-3">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-bold tracking-wider py-1 uppercase ${
                  isScrolled ? "text-[#FAF3DF]" : "text-[#083C2F]"
                }`}
              >
                HOME
              </Link>
              <Link
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold tracking-wider py-1 uppercase opacity-90 hover:opacity-100"
              >
                ABOUT US
              </Link>
              <Link
                href="#statements"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold tracking-wider py-1 uppercase opacity-90 hover:opacity-100"
              >
                STATEMENTS
              </Link>
              <Link
                href="#asset"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold tracking-wider py-1 uppercase opacity-90 hover:opacity-100"
              >
                ASSET
              </Link>
              {!isScrolled && (
                <Link
                  href="#oman"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-sans text-xl sm:text-2xl font-bold tracking-[0.03em] py-2 uppercase hover:opacity-80"
                >
                  MANTECH OMAN
                </Link>
              )}
              <Link
                href="#projects"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold tracking-wider py-1 uppercase opacity-90 hover:opacity-100"
              >
                PROJECTS
              </Link>
              <Link
                href="#major-projects"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold tracking-wider py-1 uppercase opacity-90 hover:opacity-100"
              >
                MAJOR PROJECTS
              </Link>
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold tracking-wider py-1 uppercase opacity-90 hover:opacity-100"
              >
                CONTACT
              </Link>

              {/* Mobile CTA */}
              <div className={`pt-3 border-t ${isScrolled ? "border-[#FAF3DF]/20" : "border-[#083C2F]/15"}`}>
                <Link
                  href={navData.cta.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full inline-flex items-center justify-center gap-2 font-bold py-2.5 rounded-full text-xs uppercase tracking-wider shadow-md ${
                    isScrolled
                      ? "bg-[#FAF3DF] text-[#083C2F]"
                      : "bg-[#083C2F] text-white"
                  }`}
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