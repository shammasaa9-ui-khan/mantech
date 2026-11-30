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
        className="fixed bottom-8 right-5 sm:bottom-10 sm:right-8 z-50 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-[68px] md:h-[68px] rounded-full transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)] group"
      >
        <span className="relative w-full h-full block">
          <Image
            src="/images/app.webp"
            alt="WhatsApp Chat"
            fill
            sizes="(max-width: 640px) 56px, 68px"
            priority
            className="object-contain select-none pointer-events-none group-hover:brightness-105 transition-all"
          />
        </span>
      </a>
    </aside>
  );
}
