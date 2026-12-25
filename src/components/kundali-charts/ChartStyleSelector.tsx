"use client";

import React from "react";
import { Check } from "lucide-react";
import type { ChartStyle } from "@/types/birth-details";

interface ChartStyleSelectorProps {
  value: ChartStyle;
  onChange: (style: ChartStyle) => void;
}

function MiniatureSouth({ active }: { active: boolean }) {
  const stroke = active ? "#E94B29" : "#D39A6E";
  return (
    <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="5" fill="#FCFBF9" stroke={stroke} strokeWidth="1.6" />
      <line x1="17" y1="2" x2="17" y2="62" stroke={stroke} strokeWidth="1" />
      <line x1="47" y1="2" x2="47" y2="62" stroke={stroke} strokeWidth="1" />
      <line x1="2" y1="17" x2="62" y2="17" stroke={stroke} strokeWidth="1" />
      <line x1="2" y1="47" x2="62" y2="47" stroke={stroke} strokeWidth="1" />
      <line x1="32" y1="2" x2="32" y2="17" stroke={stroke} strokeWidth="1" />
      <line x1="32" y1="47" x2="32" y2="62" stroke={stroke} strokeWidth="1" />
      <line x1="2" y1="32" x2="17" y2="32" stroke={stroke} strokeWidth="1" />
      <line x1="47" y1="32" x2="62" y2="32" stroke={stroke} strokeWidth="1" />
      <rect x="17.5" y="17.5" width="29" height="29" fill={active ? "#FFF1E8" : "#FAF4ED"} />
      <line x1="17" y1="47" x2="23" y2="41" stroke={stroke} strokeWidth="1.2" />
    </svg>
  );
}

function MiniatureNorth({ active }: { active: boolean }) {
  const stroke = active ? "#E94B29" : "#D39A6E";
  return (
    <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="5" fill="#FCFBF9" stroke={stroke} strokeWidth="1.6" />
      <polygon points="32,2 47,17 32,32 17,17" fill={active ? "#FFF1E8" : "#FAF4ED"} />
      <line x1="2" y1="2" x2="62" y2="62" stroke={stroke} strokeWidth="1" />
      <line x1="62" y1="2" x2="2" y2="62" stroke={stroke} strokeWidth="1" />
      <polygon points="32,2 62,32 32,62 2,32" fill="none" stroke={stroke} strokeWidth="1.2" />
    </svg>
  );
}

function MiniatureEast({ active }: { active: boolean }) {
  const stroke = active ? "#E94B29" : "#D39A6E";
  return (
    <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="5" fill="#FCFBF9" stroke={stroke} strokeWidth="1.6" />
      <rect x="22.5" y="22.5" width="19" height="19" fill={active ? "#FFF1E8" : "#FAF4ED"} />
      <line x1="22" y1="2" x2="22" y2="62" stroke={stroke} strokeWidth="1" />
      <line x1="42" y1="2" x2="42" y2="62" stroke={stroke} strokeWidth="1" />
      <line x1="2" y1="22" x2="62" y2="22" stroke={stroke} strokeWidth="1" />
      <line x1="2" y1="42" x2="62" y2="42" stroke={stroke} strokeWidth="1" />
      <line x1="2" y1="2" x2="22" y2="22" stroke={stroke} strokeWidth="1" />
      <line x1="62" y1="2" x2="42" y2="22" stroke={stroke} strokeWidth="1" />
      <line x1="2" y1="62" x2="22" y2="42" stroke={stroke} strokeWidth="1" />
      <line x1="62" y1="62" x2="42" y2="42" stroke={stroke} strokeWidth="1" />
    </svg>
  );
}

const CHART_OPTIONS: Array<{
  id: ChartStyle;
  label: string;
  region: string;
}> = [
  { id: "south", label: "South Indian", region: "Fixed signs" },
  { id: "north", label: "North Indian", region: "Diamond houses" },
  { id: "east", label: "East Indian", region: "Bengali / Odia" },
];

export function ChartStyleSelector({
  value,
  onChange,
}: ChartStyleSelectorProps) {
  return (
    <div
      className="grid grid-cols-3 gap-2.5"
      role="radiogroup"
      aria-label="Choose your Kundali chart style"
    >
      {CHART_OPTIONS.map((option) => {
        const selected = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.id)}
            className={`relative flex flex-col items-center justify-center rounded-[12px] border px-2 py-3 text-center transition-all duration-200 min-h-[108px] cursor-pointer ${
              selected
                ? "bg-selected border-primary text-primary-deep shadow-[0_0_0_1px_rgba(233,75,41,0.18)]"
                : "bg-input-bg border-border text-foreground hover:border-champagne hover:bg-[#FFF9F4]"
            }`}
          >
            {selected && (
              <span
                aria-hidden="true"
                className="absolute top-2 right-2 inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary text-white"
              >
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
            )}
            <div className="mb-2">
              {option.id === "south" && <MiniatureSouth active={selected} />}
              {option.id === "north" && <MiniatureNorth active={selected} />}
              {option.id === "east" && <MiniatureEast active={selected} />}
            </div>
            <span
              className={`text-[12px] sm:text-[13px] font-semibold leading-tight ${
                selected ? "text-primary-deep" : "text-foreground"
              }`}
            >
              {option.label}
            </span>
            <span
              className={`text-[10.5px] mt-0.5 leading-tight hidden sm:block ${
                selected ? "text-primary-deep/80" : "text-muted"
              }`}
            >
              {option.region}
            </span>
          </button>
        );
      })}
    </div>
  );
}
