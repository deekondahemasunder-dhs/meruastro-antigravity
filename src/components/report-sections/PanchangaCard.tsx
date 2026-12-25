"use client";

import React, { useState } from "react";
import { Sun, Moon, Sparkles, Compass, Clock, ChevronDown } from "lucide-react";
import type { PanchangaItem } from "@/types/horoscope-report";

const ICONS: Record<
  PanchangaItem["key"],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  vara: Sun,
  tithi: Moon,
  nakshatra: Sparkles,
  yoga: Compass,
  karana: Clock,
};

export function PanchangaCard({ item }: { item: PanchangaItem }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = ICONS[item.key];

  return (
    <div className="rounded-[14px] border border-border bg-white overflow-hidden transition-colors hover:border-champagne">
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-peach-soft border border-champagne-soft text-primary">
              <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                {item.label}
              </p>
              <p className="text-[12px] text-muted-light">{item.sanskritTerm}</p>
            </div>
          </div>
        </div>

        <p className="font-editorial text-[21px] text-foreground leading-snug mt-3.5">
          {item.value}
        </p>
        <p className="text-[13px] text-muted mt-1.5 leading-relaxed">
          {item.summary}
        </p>

        {item.ruler && (
          <p className="text-[11.5px] font-medium text-primary-deep mt-2">
            {item.ruler}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="no-print flex w-full items-center justify-between px-4 sm:px-5 py-2.5 border-t border-border/70 bg-[#FCF9F5] text-[12px] font-medium text-muted hover:text-foreground transition-colors cursor-pointer"
      >
        <span>Traditional explanation</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${
            expanded ? "rotate-180 text-primary" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {expanded && (
        <div className="px-4 sm:px-5 py-3.5 border-t border-border/70 bg-peach-soft/30 text-[13px] text-muted leading-relaxed">
          {item.traditionalDetail}
        </div>
      )}
    </div>
  );
}
