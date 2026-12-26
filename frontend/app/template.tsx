"use client";

import React from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-roll-wrapper">
      <style jsx global>{`
        @keyframes textRollDown {
          0% {
            opacity: 0;
            transform: translateY(-24px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .page-roll-wrapper main > *:not(header):not(nav),
        .page-roll-wrapper > div > *:not(header):not(nav) {
          animation: textRollDown 0.45s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }
      `}</style>
      {children}
    </div>
  );
}
