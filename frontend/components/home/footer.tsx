"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  ArrowUp,
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#083C2F] text-[#FAF3DF] overflow-hidden select-none">
      {/* Background ambient lighting and subtle texture */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#062F25] via-[#083C2F] to-[#0A4738] opacity-95 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#FAF3DF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#0DBAAE]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-6">
        {/* ========================================================= */}
        {/* MOBILE FOOTER VIEW (Strictly requested custom mobile order) */}
        {/* 1. Logo -> 2. Paragraph -> 3. Quick Links & Major Assets side-by-side -> 4. Get in Touch -> 5. Social Icons */}
        {/* ========================================================= */}
        <div className="flex flex-col space-y-7 pb-8 border-b border-[#FAF3DF]/15 md:hidden">
          
          {/* 1. Logo & Paragraph */}
          <div className="flex flex-col">
            <Link href="/" className="inline-block mb-3.5 group">
              <div className="relative w-44 h-12">
                <Image
                  src="/images/logo/logo-light.png"
                  alt="Mantech Trenchless Solutions"
                  fill
                  sizes="220px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-xs text-[#FAF3DF]/80 leading-relaxed font-normal">
              MANTECH ENGINEERING AND INVESTMENT LLC is a premier Horizontal Directional Drilling (HDD) and trenchless infrastructure specialist delivering cutting-edge underground utility solutions with precision, safety, and operational excellence across the Sultanate of Oman.
            </p>
          </div>

          {/* 2. Side-by-side: Quick Links & Major Assets */}
          <div className="grid grid-cols-2 gap-5 pt-1">
            {/* Quick Links */}
            <div className="flex flex-col">
              <h3 className="text-sm font-bold tracking-tight text-[#FAF3DF] mb-3">
                Quick Links
              </h3>
              <ul className="space-y-2 text-xs text-[#FAF3DF]/85 font-medium">
                <li>
                  <Link href="/" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>Home</span>
                  </Link>
                </li>
                <li>
                  <Link href="#about" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>About Us</span>
                  </Link>
                </li>
                <li>
                  <Link href="#statements" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>Statements</span>
                  </Link>
                </li>
                <li>
                  <Link href="#assets" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>Asset</span>
                  </Link>
                </li>
                <li>
                  <Link href="#projects" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>Projects</span>
                  </Link>
                </li>
                <li>
                  <Link href="#major-projects" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>Major Projects</span>
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>Contact</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Major Assets */}
            <div className="flex flex-col">
              <h3 className="text-sm font-bold tracking-tight text-[#FAF3DF] mb-3">
                Major Assets
              </h3>
              <ul className="space-y-2 text-xs text-[#FAF3DF]/85 font-medium">
                <li>
                  <Link href="#assets" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>Ditch Witch JT 4020</span>
                  </Link>
                </li>
                <li>
                  <Link href="#assets" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>Ditch Witch 4020 AT</span>
                  </Link>
                </li>
                <li>
                  <Link href="#assets" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>Ditch Witch 3020 AT</span>
                  </Link>
                </li>
                <li>
                  <Link href="#assets" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>HDPE Pipe Welding</span>
                  </Link>
                </li>
                <li>
                  <Link href="#assets" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>Drilling Fluid System</span>
                  </Link>
                </li>
                <li>
                  <Link href="#assets" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>Hdd40 Hard Rock</span>
                  </Link>
                </li>
                <li className="pt-0.5">
                  <Link href="#assets" className="inline-flex items-center gap-1.5 text-[#0DBAAE] hover:text-white font-bold">
                    <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                    <span>See More..</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* 3. Get In Touch */}
          <div className="flex flex-col pt-1">
            <h3 className="text-sm font-bold tracking-tight text-[#FAF3DF] mb-3">
              Get In Touch
            </h3>

            <div className="space-y-2.5 text-xs text-[#FAF3DF]/85 leading-relaxed font-normal">
              {/* Address */}
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FAF3DF] shrink-0 mt-0.5" />
                <p>
                  Al Maabela, Seeb, Muscat
                  <br />
                  Sultanate of Oman
                </p>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-2.5 pt-0.5">
                <Phone className="w-3.5 h-3.5 text-[#FAF3DF] shrink-0" />
                <a
                  href="tel:+96872657373"
                  className="hover:text-white transition-colors tracking-wide font-medium"
                >
                  +968 7265 73 73
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#FAF3DF] shrink-0" />
                <a
                  href="mailto:info@mantechoman.com"
                  className="hover:text-white transition-colors tracking-wide font-medium"
                >
                  info@mantechoman.com
                </a>
              </div>

              {/* CR NO & Website */}
              <div className="pt-1 text-[11px] text-[#FAF3DF]/75 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>CR NO: 1680318</span>
                <a
                  href="https://www.mantechoman.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-2"
                >
                  www.mantechoman.com
                </a>
              </div>
            </div>
          </div>

          {/* 4. Social Media Icons (Placed right below Get in Touch in responsive) */}
          <div className="pt-1">
            <div className="flex items-center gap-3">
              {/* WhatsApp */}
              <a
                href="https://wa.me/96872657373"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full border border-[#FAF3DF]/40 hover:border-white hover:bg-white/10 flex items-center justify-center text-[#FAF3DF] hover:text-white transition-all cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.301-.15-1.78-.877-2.056-.977-.275-.1-.476-.15-.677.15-.2.301-.776.977-.952 1.178-.175.2-.351.226-.652.075-.3-.15-1.267-.467-2.414-1.489-.893-.796-1.496-1.78-1.671-2.08-.176-.301-.019-.464.132-.614.136-.135.301-.351.451-.527.151-.175.2-.301.301-.501.101-.2.051-.376-.025-.527-.075-.15-.677-1.631-.927-2.233-.244-.587-.492-.507-.677-.517-.175-.01-.376-.01-.577-.01-.2 0-.526.075-.802.376-.276.301-1.053 1.028-1.053 2.508s1.078 2.91 1.228 3.111c.15.2 2.122 3.24 5.141 4.544.718.31 1.279.496 1.716.635.722.23 1.38.197 1.9.12.58-.087 1.78-.727 2.03-1.43.251-.702.251-1.304.176-1.43-.076-.125-.276-.201-.577-.351z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2.05 21.95l4.908-1.353A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2c-1.637 0-3.167-.504-4.437-1.368l-.318-.216-2.914.804.805-2.838-.235-.336A8.163 8.163 0 013.8 12c0-4.521 3.679-8.2 8.2-8.2s8.2 3.679 8.2 8.2-3.679 8.2-8.2 8.2z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full border border-[#FAF3DF]/40 hover:border-white hover:bg-white/10 flex items-center justify-center text-[#FAF3DF] hover:text-white transition-all cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full border border-[#FAF3DF]/40 hover:border-white hover:bg-white/10 flex items-center justify-center text-[#FAF3DF] hover:text-white transition-all cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-[#FAF3DF]/40 hover:border-white hover:bg-white/10 flex items-center justify-center text-[#FAF3DF] hover:text-white transition-all cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* ========================================================= */}
        {/* DESKTOP FOOTER VIEW (100% UNTOUCHED, exact current layout) */}
        {/* ========================================================= */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-8 sm:pb-10 border-b border-[#FAF3DF]/15">
          
          {/* Column 1: Logo + Related Paragraph + Social Icons (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <Link href="/" className="inline-block mb-3.5 group">
              <div className="relative w-44 sm:w-48 h-12 sm:h-14">
                <Image
                  src="/images/logo/logo-light.png"
                  alt="Mantech Trenchless Solutions"
                  fill
                  sizes="220px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-xs sm:text-[13px] text-[#FAF3DF]/80 leading-relaxed font-normal pr-0 lg:pr-4">
              MANTECH ENGINEERING AND INVESTMENT LLC is a premier Horizontal Directional Drilling (HDD) and trenchless infrastructure specialist delivering cutting-edge underground utility solutions with precision, safety, and operational excellence across the Sultanate of Oman.
            </p>

            {/* Social Icons in Circles */}
            <div className="flex items-center gap-2 mt-4">
              {/* WhatsApp */}
              <a
                href="https://wa.me/96872657373"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full border border-[#FAF3DF]/40 hover:border-white hover:bg-white/10 flex items-center justify-center text-[#FAF3DF] hover:text-white transition-all cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.301-.15-1.78-.877-2.056-.977-.275-.1-.476-.15-.677.15-.2.301-.776.977-.952 1.178-.175.2-.351.226-.652.075-.3-.15-1.267-.467-2.414-1.489-.893-.796-1.496-1.78-1.671-2.08-.176-.301-.019-.464.132-.614.136-.135.301-.351.451-.527.151-.175.2-.301.301-.501.101-.2.051-.376-.025-.527-.075-.15-.677-1.631-.927-2.233-.244-.587-.492-.507-.677-.517-.175-.01-.376-.01-.577-.01-.2 0-.526.075-.802.376-.276.301-1.053 1.028-1.053 2.508s1.078 2.91 1.228 3.111c.15.2 2.122 3.24 5.141 4.544.718.31 1.279.496 1.716.635.722.23 1.38.197 1.9.12.58-.087 1.78-.727 2.03-1.43.251-.702.251-1.304.176-1.43-.076-.125-.276-.201-.577-.351z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2.05 21.95l4.908-1.353A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2c-1.637 0-3.167-.504-4.437-1.368l-.318-.216-2.914.804.805-2.838-.235-.336A8.163 8.163 0 013.8 12c0-4.521 3.679-8.2 8.2-8.2s8.2 3.679 8.2 8.2-3.679 8.2-8.2 8.2z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full border border-[#FAF3DF]/40 hover:border-white hover:bg-white/10 flex items-center justify-center text-[#FAF3DF] hover:text-white transition-all cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full border border-[#FAF3DF]/40 hover:border-white hover:bg-white/10 flex items-center justify-center text-[#FAF3DF] hover:text-white transition-all cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-[#FAF3DF]/40 hover:border-white hover:bg-white/10 flex items-center justify-center text-[#FAF3DF] hover:text-white transition-all cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2 Cols) */}
          <div className="lg:col-span-2 flex flex-col justify-start">
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#FAF3DF] mb-3.5">
              Quick Links
            </h3>

            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-[13px] text-[#FAF3DF]/85 font-medium">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#statements"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>Statements</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#assets"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>Asset</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#projects"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>Projects</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#major-projects"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>Major Projects</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>Contact</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Major Assets (3 Cols) */}
          <div className="lg:col-span-3 flex flex-col justify-start">
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#FAF3DF] mb-3.5">
              Major Assets
            </h3>

            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-[13px] text-[#FAF3DF]/85 font-medium">
              <li>
                <Link
                  href="#assets"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>Ditch Witch JT 4020</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#assets"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>Ditch Witch 4020 AT</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#assets"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>Ditch Witch 3020 AT</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#assets"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>HDPE Pipe Welding Machine</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#assets"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>Drilling Fluid Mixing System</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#assets"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>Hdd40 Hard Rock Horizontal Direction Drilling System</span>
                </Link>
              </li>
              <li className="pt-0.5">
                <Link
                  href="#assets"
                  className="inline-flex items-center gap-1.5 text-[#0DBAAE] hover:text-white hover:translate-x-1 transition-all font-bold"
                >
                  <ChevronRight className="w-3 h-3 text-[#0DBAAE]" />
                  <span>See More..</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Get In Touch (3 Cols) */}
          <div className="lg:col-span-3 flex flex-col justify-start">
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#FAF3DF] mb-3.5">
              Get In Touch
            </h3>

            <div className="space-y-2.5 text-xs sm:text-[13px] text-[#FAF3DF]/85 leading-relaxed font-normal">
              {/* Address */}
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FAF3DF] shrink-0 mt-0.5" />
                <p>
                  Al Maabela, Seeb, Muscat
                  <br />
                  Sultanate of Oman
                </p>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-2.5 pt-0.5">
                <Phone className="w-3.5 h-3.5 text-[#FAF3DF] shrink-0" />
                <a
                  href="tel:+96872657373"
                  className="hover:text-white transition-colors tracking-wide font-medium"
                >
                  +968 7265 73 73
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#FAF3DF] shrink-0" />
                <a
                  href="mailto:info@mantechoman.com"
                  className="hover:text-white transition-colors tracking-wide font-medium"
                >
                  info@mantechoman.com
                </a>
              </div>

              {/* CR NO & Website */}
              <div className="pt-1 text-xs text-[#FAF3DF]/75 flex flex-col gap-1">
                <span>CR NO: 1680318</span>
                <a
                  href="https://www.mantechoman.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-2"
                >
                  www.mantechoman.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright, Developer Credit & Scroll to Top */}
        <div className="pt-4 sm:pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF3DF]/75">
          <p>© 2021 - 2026 Mantech. All Right Reserved.</p>

          <div className="flex items-center gap-4 sm:gap-6">
            <p className="font-medium">
              Developed By <span className="font-extrabold text-[#FAF3DF]">SEABRAND AI</span>
            </p>

            {/* Scroll-To-Top Button matching screenshot */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-8 h-8 sm:w-9 sm:h-9 bg-[#0DBAAE] hover:bg-[#178D7D] text-white flex items-center justify-center rounded transition-all duration-200 shadow-md active:scale-95 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
