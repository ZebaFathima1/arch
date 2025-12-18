"use client";

import React from "react";

export default function DiffOverlay() {
  return (
    <div className="diff-overlay" aria-hidden>
      <style jsx>{`
        .diff-overlay {
          position: absolute;
          inset: 12% 14%;
          z-index: 1;
          pointer-events: none;
          mix-blend-mode: overlay;
          opacity: 0.08;
          background-image: repeating-linear-gradient(
            180deg,
            rgba(10, 160, 150, 0.04) 0px,
            rgba(10, 160, 150, 0.04) 8px,
            rgba(2, 30, 35, 0) 8px,
            rgba(2, 30, 35, 0) 16px
          );
          border-radius: 12px;
          filter: blur(4px) saturate(110%);
          animation: diffMove 10s linear infinite;
        }

        @keyframes diffMove {
          0% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-12px) scale(1.01);
          }
          100% {
            transform: translateY(0px) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
