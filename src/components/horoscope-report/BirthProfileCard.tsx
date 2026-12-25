import React from "react";
import type { BirthProfileMetric } from "@/types/horoscope-report";

function AstrologyIcon({ id }: { id: BirthProfileMetric["id"] }) {
  const stroke = "#E94B29";
  const accent = "#D39A6E";

  switch (id) {
    case "rashi":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
          <path
            d="M15.8 4.4A8.2 8.2 0 1 0 19.6 16a6.4 6.4 0 0 1-3.8-11.6Z"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="7" r="1" fill={accent} />
        </svg>
      );
    case "nakshatra":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
          <path
            d="M12 3.5 14 9.5l6 2-6 2-2 6-2-6-6-2 6-2 2-6Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11.5" r="1.3" fill={accent} />
        </svg>
      );
    case "pada":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke={accent} strokeWidth="1.4" />
          <path d="M12 4v8h8" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 4a8 8 0 0 1 8 8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.3" fill={stroke} />
        </svg>
      );
    case "lagna":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
          <path d="M4 16h16" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7 16a5 5 0 0 1 10 0" stroke={stroke} strokeWidth="1.6" />
          <path d="M12 6v2.2M6.8 9.2l1.6 1.5M17.2 9.2l-1.6 1.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "rashiLord":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
          <circle cx="12" cy="12" r="4" stroke={stroke} strokeWidth="1.6" />
          <circle cx="12" cy="12" r="8" stroke={accent} strokeWidth="1.3" strokeDasharray="2.5 3.5" />
          <circle cx="18.2" cy="7.2" r="1.4" fill={stroke} />
        </svg>
      );
    case "mahadasha":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="8.5" ry="4.5" transform="rotate(-24 12 12)" stroke={accent} strokeWidth="1.4" />
          <circle cx="12" cy="12" r="2.8" stroke={stroke} strokeWidth="1.6" />
          <circle cx="18.8" cy="8.5" r="1.4" fill={stroke} />
        </svg>
      );
  }
}

interface BirthProfileCardProps {
  metric: BirthProfileMetric;
  localizedLabel?: string;
}

export function BirthProfileCard({ metric, localizedLabel }: BirthProfileCardProps) {
  return (
    <div className="rounded-[14px] border border-champagne-soft/85 bg-white p-4 transition-colors hover:border-champagne">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
          {localizedLabel || metric.label}
        </span>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-peach-soft/80 border border-champagne-soft">
          <AstrologyIcon id={metric.id} />
        </span>
      </div>
      <p className="font-editorial text-[19px] sm:text-[20px] leading-snug text-foreground">
        {metric.value}
      </p>
      <p className="text-[11.5px] text-muted mt-1">{metric.subtitle}</p>
    </div>
  );
}
