"use client";

import React from "react";
import type { GenderOption } from "@/types/birth-details";

interface GenderSelectorProps {
  value: GenderOption;
  onChange: (value: GenderOption) => void;
}

const GENDER_OPTIONS: Array<{ value: Exclude<GenderOption, "">; label: string }> = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
  { value: "prefer_not_to_say", label: "Prefer not to specify" },
];

export function GenderSelector({ value, onChange }: GenderSelectorProps) {
  return (
    <div
      className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
      role="radiogroup"
      aria-label="Gender (optional)"
    >
      {GENDER_OPTIONS.map((opt) => {
        const selected = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(selected ? "" : opt.value)}
            className={`inline-flex items-center justify-center rounded-[10px] border px-3.5 min-h-[44px] text-[13px] font-medium transition-all duration-150 cursor-pointer ${
              selected
                ? "bg-selected border-primary text-primary-deep font-semibold"
                : "bg-input-bg border-border text-foreground hover:border-champagne hover:bg-[#FFF9F4]"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
