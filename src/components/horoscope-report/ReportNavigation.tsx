"use client";

import React from "react";

export interface ReportSectionNavItem {
  id: string;
  label: string;
  shortLabel?: string;
}

interface ReportNavigationProps {
  items: ReportSectionNavItem[];
  activeId: string;
  title?: string;
  onSelect: (id: string) => void;
}

export function ReportNavigation({
  items,
  activeId,
  title = "Report Contents",
  onSelect,
}: ReportNavigationProps) {
  return (
    <>
      {/* Mobile horizontally scrollable tabs */}
      <div className="no-print lg:hidden sticky top-[60px] z-30 bg-background/95 backdrop-blur-sm border-b border-border -mx-4 px-4 sm:-mx-6 sm:px-6 mb-5">
        <nav
          aria-label={title}
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-2.5"
        >
          {items.map((item) => {
            const active = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors min-h-[38px] cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-selected text-primary-deep border border-primary/40 font-semibold"
                    : "bg-white text-muted border border-border hover:text-foreground"
                }`}
              >
                {item.shortLabel || item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Desktop sticky left TOC */}
      <aside className="no-print hidden lg:block w-[240px] shrink-0">
        <nav
          aria-label={title}
          className="sticky top-[88px] rounded-[16px] border border-border bg-white p-3"
        >
          <p className="px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted border-b border-border/70 mb-1.5">
            {title}
          </p>
          <ul className="space-y-0.5">
            {items.map((item, idx) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(item.id)}
                    className={`flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                      active
                        ? "bg-selected text-primary-deep font-semibold"
                        : "text-muted hover:bg-peach-soft/50 hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`text-[10.5px] tabular-nums shrink-0 ${
                        active ? "text-primary font-semibold" : "text-muted-light"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
