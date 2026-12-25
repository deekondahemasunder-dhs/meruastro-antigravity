"use client";

import React from "react";

interface LoadingStateProps {
  title?: string;
  subtitle?: string;
  badge?: string;
}

export function LoadingState({
  title = "Preparing your cosmic blueprint.",
  subtitle = "Assembling your personalized frontend report preview with your chosen language and Kundali chart layout.",
  badge = "FRONTEND PREVIEW MODE",
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF7F2]/96 backdrop-blur-sm px-4"
    >
      <div className="w-full max-w-lg text-center">
        {/* Minimal celestial orbit animation */}
        <div className="relative mx-auto mb-7 h-28 w-28 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-champagne/45 animate-orbit">
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-primary" />
          </div>
          <div className="absolute inset-3.5 rounded-full border border-dashed border-champagne/60 animate-orbit-reverse">
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-champagne" />
          </div>
          <div className="relative h-11 w-11 rounded-full bg-peach-soft border border-champagne-soft flex items-center justify-center animate-pulse-gentle">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="12" cy="7" r="2.2" fill="#E94B29" />
              <path
                d="M5 17.5L12 7L19 17.5H5Z"
                stroke="#282420"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <span className="inline-flex items-center rounded-full border border-champagne-soft bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary-deep mb-4">
          {badge}
        </span>

        <h2 className="font-editorial text-[28px] sm:text-[32px] leading-tight text-foreground">
          {title}
        </h2>
        <p className="text-[14px] sm:text-[15px] text-muted mt-2.5 max-w-md mx-auto leading-relaxed">
          {subtitle}
        </p>

        {/* Warm skeleton preview cards */}
        <div className="mt-8 grid grid-cols-3 gap-3 max-w-sm mx-auto" aria-hidden="true">
          <div className="h-16 rounded-[12px] skeleton-warm border border-border/60" />
          <div className="h-16 rounded-[12px] skeleton-warm border border-border/60" />
          <div className="h-16 rounded-[12px] skeleton-warm border border-border/60" />
        </div>
        <div className="mt-3 max-w-sm mx-auto h-10 rounded-[12px] skeleton-warm border border-border/60" aria-hidden="true" />
      </div>
    </div>
  );
}
