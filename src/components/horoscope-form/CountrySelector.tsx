"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { ChevronDown, Search, Check } from "lucide-react";
import { COUNTRIES } from "@/data/locations";
import type { CountryOption } from "@/types/birth-details";

interface CountrySelectorProps {
  value: string;
  onChange: (country: CountryOption) => void;
  error?: string;
}

export function CountrySelector({
  value,
  onChange,
  error,
}: CountrySelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected =
    COUNTRIES.find((c) => c.code === value) ?? COUNTRIES[0];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.dialCode.includes(q)
    );
  }, [search]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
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
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setSearch("");
    }
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full items-center justify-between h-[48px] rounded-[10px] border bg-input-bg px-3 text-left text-[14.5px] text-foreground transition-colors cursor-pointer ${
          error
            ? "border-[#C73519]"
            : open
              ? "border-primary bg-white"
              : "border-border hover:border-champagne"
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <span className="text-[18px] leading-none" aria-hidden="true">
            {selected.flag}
          </span>
          <span className="truncate font-medium">{selected.name}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 text-muted shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 mt-1.5 rounded-[12px] border border-border bg-white p-2 z-50"
          style={{ boxShadow: "var(--shadow-dropdown)" }}
        >
          <div className="relative mb-1.5">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country..."
              className="w-full h-[38px] rounded-[8px] border border-border bg-input-bg pl-8 pr-3 text-[13.5px] text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary"
            />
          </div>
          <ul
            role="listbox"
            aria-label="Countries"
            className="max-h-52 overflow-y-auto space-y-0.5"
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-3 text-[13px] text-muted text-center">
                No matching countries found.
              </li>
            ) : (
              filtered.map((country) => {
                const isSelected = country.code === selected.code;
                return (
                  <li key={country.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onChange(country);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-[13.5px] transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-selected text-primary-deep font-semibold"
                          : "text-foreground hover:bg-peach-soft/60"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="text-[16px]" aria-hidden="true">
                          {country.flag}
                        </span>
                        <span className="truncate">{country.name}</span>
                      </span>
                      {isSelected && (
                        <Check className="h-3.5 w-3.5 text-primary shrink-0" />
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
