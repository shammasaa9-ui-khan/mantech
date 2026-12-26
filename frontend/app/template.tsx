"use client";

import React from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-[pageRollDown_0.45s_cubic-bezier(0.22,1,0.36,1)_both]">
      <style jsx global>{`
        @keyframes pageRollDown {
          0% {
            opacity: 0;
            transform: translateY(-28px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      {children}
    </div>
  );
}
