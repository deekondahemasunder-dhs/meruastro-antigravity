"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { DashaPeriod } from "@/types/horoscope-report";

interface DashaTimelineProps {
  birthBalance: string;
  currentMahadasha: string;
  currentAntardasha: string;
  periods: DashaPeriod[];
}

export function DashaTimeline({
  birthBalance,
  currentMahadasha,
  currentAntardasha,
  periods,
}: DashaTimelineProps) {
  const [expandedId, setExpandedId] = useState<string | null>("budha");

  return (
    <div className="space-y-4">
      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-[12px] border border-border bg-peach-soft/45 p-4">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted">
            Current Mahadasha
          </p>
          <p className="font-editorial text-[19px] text-foreground mt-1">
            {currentMahadasha}
          </p>
        </div>
        <div className="rounded-[12px] border border-border bg-peach-soft/45 p-4">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted">
            Current Antardasha
          </p>
          <p className="font-editorial text-[19px] text-foreground mt-1">
            {currentAntardasha}
          </p>
        </div>
        <div className="rounded-[12px] border border-border bg-white p-4">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted">
            Birth Dasha Balance
          </p>
          <p className="text-[13px] font-medium text-foreground mt-1.5 leading-snug">
            {birthBalance}
          </p>
        </div>
      </div>

      {/* Expandable Timeline Cards */}
      <div className="space-y-3">
        {periods.map((period) => {
          const isOpen = expandedId === period.id;
          return (
            <div
              key={period.id}
              className={`rounded-[14px] border overflow-hidden transition-colors ${
                period.isCurrent
                  ? "border-primary/50 bg-[#FFFDFB]"
                  : "border-border bg-white"
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : period.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-4 sm:px-5 py-4 text-left cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-editorial text-[19px] text-foreground leading-tight">
                      {period.sanskritPlanet}
                    </span>
                    {period.isCurrent && (
                      <span className="rounded-full bg-selected border border-primary/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-primary-deep">
                        Sample Current
                      </span>
                    )}
                    <span className="text-[12px] text-muted">
                      · {period.duration}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-muted mt-1">
                    {period.startDate} — {period.endDate}
                  </p>
                  {typeof period.progressPercent === "number" && (
                    <div className="mt-2.5 max-w-md">
                      <div className="h-1.5 w-full rounded-full bg-peach-soft overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${period.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <ChevronDown
                  className={`h-4 w-4 text-muted shrink-0 transition-transform duration-150 ${
                    isOpen ? "rotate-180 text-primary" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-border/70 bg-[#FCF9F5] space-y-3">
                  <p className="text-[13px] text-muted leading-relaxed">
                    {period.themeNote}
                  </p>
                  {period.subPeriods && period.subPeriods.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {period.subPeriods.map((sub) => (
                        <div
                          key={sub.planet}
                          className={`rounded-[10px] border px-3 py-2 text-[12.5px] ${
                            sub.isCurrent
                              ? "border-primary/45 bg-selected text-primary-deep"
                              : "border-border bg-white text-foreground"
                          }`}
                        >
                          <p className="font-semibold">{sub.planet}</p>
                          <p className="text-[11px] opacity-80 mt-0.5">
                            {sub.startDate} — {sub.endDate}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
