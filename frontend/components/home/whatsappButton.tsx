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
        className="fixed bottom-8 right-5 sm:bottom-10 sm:right-8 z-50 flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-[84px] md:h-[84px] rounded-full transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)] group"
      >
        <span className="relative w-full h-full block">
          <Image
            src="/images/app.webp"
            alt="WhatsApp Chat"
            fill
            sizes="(max-width: 640px) 68px, 84px"
            priority
            className="object-contain select-none pointer-events-none group-hover:brightness-105 transition-all"
          />
        </span>
      </a>
    </aside>
  );
}
