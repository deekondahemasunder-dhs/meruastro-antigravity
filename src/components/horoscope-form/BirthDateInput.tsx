"use client";

import React, { useRef, useState, useEffect } from "react";
import { Calendar } from "lucide-react";

interface BirthDateInputProps {
  value: string; // DD/MM/YYYY
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  id?: string;
}

function formatAsDateMask(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
}

function toIsoDate(ddmmyyyy: string): string {
  const parts = ddmmyyyy.split("/");
  if (parts.length !== 3 || parts[2].length !== 4) return "";
  const [dd, mm, yyyy] = parts;
  return `${yyyy}-${mm}-${dd}`;
}

function fromIsoDate(iso: string): string {
  if (!iso) return "";
  const parts = iso.split("-");
  if (parts.length !== 3) return "";
  const [yyyy, mm, dd] = parts;
  return `${dd}/${mm}/${yyyy}`;
}

export function BirthDateInput({
  value,
  onChange,
  placeholder = "DD/MM/YYYY",
  error,
  id = "birth-date-input",
}: BirthDateInputProps) {
  const hiddenPickerRef = useRef<HTMLInputElement>(null);
  const [todayIso, setTodayIso] = useState<string>("");

  useEffect(() => {
    setTodayIso(new Date().toISOString().split("T")[0]);
  }, []);

  const openPicker = () => {
    const picker = hiddenPickerRef.current;
    if (!picker) return;
    if (typeof picker.showPicker === "function") {
      try {
        picker.showPicker();
        return;
      } catch {
        // Fallback click
      }
    }
    picker.click();
  };

  return (
    <div className="relative">
      <input
        id={id}
        type="text"
        inputMode="numeric"
        value={value}
        onChange={(e) => onChange(formatAsDateMask(e.target.value))}
        placeholder={placeholder}
        maxLength={10}
        aria-invalid={Boolean(error)}
        className={`w-full h-[48px] rounded-[10px] border bg-input-bg pl-3.5 pr-11 text-[15.5px] text-foreground placeholder:text-muted-light transition-colors focus:outline-none focus:bg-white ${
          error
            ? "border-[#C73519]"
            : "border-border hover:border-champagne focus:border-primary"
        }`}
      />
      <input
        ref={hiddenPickerRef}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        max={todayIso || undefined}
        min="1900-01-01"
        value={toIsoDate(value)}
        onChange={(e) => onChange(fromIsoDate(e.target.value))}
        className="sr-only"
      />
      <button
        type="button"
        onClick={openPicker}
        aria-label="Open date picker"
        className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-muted hover:text-primary-deep hover:bg-peach-soft/60 transition-colors cursor-pointer"
      >
        <Calendar className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
