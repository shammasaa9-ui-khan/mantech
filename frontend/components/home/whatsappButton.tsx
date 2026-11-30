"use client";

import React from "react";
import Image from "next/image";

export default function WhatsAppButton() {
  return (
    <aside aria-label="WhatsApp Support">
      <a
        href="https://wa.me/96872657373"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Mantech on WhatsApp"
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.25)] group"
      >
        <span className="relative w-full h-full block">
          <Image
            src="/images/app.webp"
            alt="WhatsApp Chat"
            fill
            sizes="(max-width: 640px) 48px, 56px"
            priority
            className="object-contain select-none pointer-events-none group-hover:brightness-105 transition-all"
          />
        </span>
      </a>
    </aside>
  );
}
