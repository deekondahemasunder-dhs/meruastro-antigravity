"use client";

import React, { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { LANGUAGE_OPTIONS } from "@/lib/i18n";
import type { ReportLanguage } from "@/types/birth-details";

interface LanguageSelectorProps {
  value: ReportLanguage;
  onChange: (lang: ReportLanguage) => void;
  compact?: boolean;
}

export function LanguageSelector({
  value,
  onChange,
  compact = false,
}: LanguageSelectorProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current =
    LANGUAGE_OPTIONS.find((opt) => opt.code === value) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select display language"
        className={`inline-flex items-center gap-1.5 rounded-[10px] border border-border bg-white text-foreground hover:border-champagne transition-colors min-h-[40px] cursor-pointer ${
          compact ? "px-2.5 text-[13px]" : "px-3 text-[13px]"
        }`}
      >
        <Globe className="h-3.5 w-3.5 text-muted shrink-0" aria-hidden="true" />
        <span className="font-medium whitespace-nowrap">{current.nativeLabel}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-muted transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Available languages"
          className="absolute right-0 mt-2 w-44 rounded-[12px] border border-border bg-white p-1.5 z-50"
          style={{ boxShadow: "var(--shadow-dropdown)" }}
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = option.code === value;
            return (
              <button
                key={option.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-selected text-primary-deep font-semibold"
                    : "text-foreground hover:bg-peach-soft/60"
                }`}
              >
                <span className="flex flex-col leading-tight">
                  <span>{option.nativeLabel}</span>
                  {option.code !== "en" && (
                    <span className="text-[11px] text-muted font-normal">
                      {option.englishLabel}
                    </span>
                  )}
                </span>
                {isSelected && (
                  <Check className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
