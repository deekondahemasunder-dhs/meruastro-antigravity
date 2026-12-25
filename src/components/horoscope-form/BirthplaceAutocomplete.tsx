"use client";

import React, { useState, useRef, useEffect } from "react";
import { MapPin, Loader2, AlertCircle, SearchX } from "lucide-react";
import { searchBirthplacesApi } from "@/lib/api/horoscope-client";
import type { BirthplaceSuggestion } from "@/types/birth-details";

interface BirthplaceAutocompleteProps {
  query: string;
  countryCode: string;
  selectedPlace: BirthplaceSuggestion | null;
  placeholder?: string;
  helperText?: string;
  error?: string;
  onQueryChange: (value: string) => void;
  onSelectPlace: (place: BirthplaceSuggestion) => void;
}

export function BirthplaceAutocomplete({
  query,
  countryCode,
  selectedPlace,
  placeholder = "Start typing your birthplace",
  helperText,
  error,
  onQueryChange,
  onSelectPlace,
}: BirthplaceAutocompleteProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [results, setResults] = useState<BirthplaceSuggestion[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const requestIdRef = useRef(0);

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
    if (!open) return;
    const reqId = ++requestIdRef.current;
    setLoading(true);
    setFetchError(null);

    const timer = setTimeout(async () => {
      try {
        const list = await searchBirthplacesApi(query, countryCode);
        if (requestIdRef.current === reqId) {
          setResults(list);
          setLoading(false);
        }
      } catch (err) {
        if (requestIdRef.current === reqId) {
          setFetchError(
            err instanceof Error
              ? err.message
              : "Could not load suggestions. Please try again."
          );
          setResults([]);
          setLoading(false);
        }
      }
    }, 120);

    return () => clearTimeout(timer);
  }, [query, countryCode, open]);

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <MapPin
          className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls="birthplace-suggestions-listbox"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onQueryChange(e.target.value);
            if (!open) setOpen(true);
          }}
          placeholder={placeholder}
          className={`w-full h-[48px] rounded-[10px] border bg-input-bg pl-10 pr-10 text-[15.5px] text-foreground placeholder:text-muted-light transition-colors focus:outline-none focus:bg-white ${
            error
              ? "border-[#C73519]"
              : open
                ? "border-primary bg-white"
                : "border-border hover:border-champagne"
          }`}
        />
        {loading && (
          <Loader2
            className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-primary animate-spin"
            aria-hidden="true"
          />
        )}
      </div>

      {selectedPlace && (
        <p className="mt-1.5 text-[11.5px] text-muted flex flex-wrap items-center gap-x-2">
          <span className="font-medium text-primary-deep">
            Coordinates:
          </span>
          <span>
            {Math.abs(selectedPlace.latitude).toFixed(4)}°{" "}
            {selectedPlace.latitude >= 0 ? "N" : "S"},{" "}
            {Math.abs(selectedPlace.longitude).toFixed(4)}°{" "}
            {selectedPlace.longitude >= 0 ? "E" : "W"} ·{" "}
            {selectedPlace.timezone}
          </span>
        </p>
      )}

      {helperText && !selectedPlace && !error && (
        <p className="mt-1.5 text-[11.5px] text-muted leading-snug">
          {helperText}
        </p>
      )}

      {open && (
        <div
          id="birthplace-suggestions-listbox"
          role="listbox"
          aria-label="Birthplace suggestions"
          className="absolute left-0 right-0 mt-1.5 rounded-[12px] border border-border bg-white overflow-hidden z-50"
          style={{ boxShadow: "var(--shadow-dropdown)" }}
        >
          <div className="flex items-center justify-between px-3.5 py-2 border-b border-border/70 bg-peach-soft/45">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              Select Birthplace
            </span>
            <span className="text-[10.5px] text-muted">
              City · State · Timezone
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 px-4 py-6 text-[13px] text-muted">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              Searching locations...
            </div>
          ) : fetchError ? (
            <div className="flex items-start gap-2.5 px-4 py-4 text-[13px] text-primary-deep bg-[#FFF6F3]">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Location lookup unavailable</p>
                <p className="text-[12px] text-muted mt-0.5">{fetchError}</p>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center px-4 py-5">
              <SearchX className="h-4 w-4 text-muted mb-1.5" />
              <p className="text-[13px] font-medium text-foreground">
                No matching locations found
              </p>
              <p className="text-[12px] text-muted mt-0.5">
                Try another spelling or search for the nearest city or district.
              </p>
            </div>
          ) : (
            <ul className="max-h-60 overflow-y-auto divide-y divide-border/50">
              {results.map((place) => {
                const isSelected = selectedPlace?.id === place.id;
                return (
                  <li key={place.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onSelectPlace(place);
                        setOpen(false);
                      }}
                      className={`flex w-full items-start gap-3 px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-selected"
                          : "hover:bg-peach-soft/50"
                      }`}
                    >
                      <MapPin
                        className={`h-4 w-4 mt-0.5 shrink-0 ${
                          isSelected ? "text-primary" : "text-champagne"
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <p
                            className={`text-[14px] font-semibold truncate ${
                              isSelected ? "text-primary-deep" : "text-foreground"
                            }`}
                          >
                            {place.name}
                          </p>
                          <span className="text-[10.5px] text-muted shrink-0">
                            {place.timezone}
                          </span>
                        </div>
                        <p className="text-[12px] text-muted truncate">
                          {place.district} · {place.state}, {place.country}
                        </p>
                        <p className="text-[11px] text-muted-light mt-0.5 font-mono">
                          {Math.abs(place.latitude).toFixed(4)}°{" "}
                          {place.latitude >= 0 ? "N" : "S"},{" "}
                          {Math.abs(place.longitude).toFixed(4)}°{" "}
                          {place.longitude >= 0 ? "E" : "W"}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
