"use client";

import React from "react";
import type { TimeFormat } from "@/types/birth-details";

interface BirthTimeInputProps {
  hour: string;
  minute: string;
  period: "AM" | "PM";
  timeFormat: TimeFormat;
  disabled?: boolean;
  error?: string;
  onHourChange: (val: string) => void;
  onMinuteChange: (val: string) => void;
  onPeriodChange: (val: "AM" | "PM") => void;
  onTimeFormatChange: (fmt: TimeFormat) => void;
}

export function BirthTimeInput({
  hour,
  minute,
  period,
  timeFormat,
  disabled = false,
  error,
  onHourChange,
  onMinuteChange,
  onPeriodChange,
  onTimeFormatChange,
}: BirthTimeInputProps) {
  return (
    <div className={disabled ? "opacity-55" : ""}>
      <div className="flex items-center gap-1.5">
        <input
          type="text"
          inputMode="numeric"
          aria-label="Birth hour"
          placeholder={timeFormat === "12h" ? "HH" : "00–23"}
          maxLength={2}
          disabled={disabled}
          value={disabled ? "" : hour}
          onChange={(e) => onHourChange(e.target.value.replace(/\D/g, "").slice(0, 2))}
          className={`w-[54px] shrink-0 h-[48px] rounded-[10px] border bg-input-bg text-center text-[15.5px] text-foreground placeholder:text-muted-light transition-colors focus:outline-none focus:bg-white disabled:cursor-not-allowed ${
            error
              ? "border-[#C73519]"
              : "border-border hover:border-champagne focus:border-primary"
          }`}
        />
        <span className="text-[17px] font-semibold text-muted select-none">:</span>
        <input
          type="text"
          inputMode="numeric"
          aria-label="Birth minute"
          placeholder="MM"
          maxLength={2}
          disabled={disabled}
          value={disabled ? "" : minute}
          onChange={(e) => onMinuteChange(e.target.value.replace(/\D/g, "").slice(0, 2))}
          className={`w-[54px] shrink-0 h-[48px] rounded-[10px] border bg-input-bg text-center text-[15.5px] text-foreground placeholder:text-muted-light transition-colors focus:outline-none focus:bg-white disabled:cursor-not-allowed ${
            error
              ? "border-[#C73519]"
              : "border-border hover:border-champagne focus:border-primary"
          }`}
        />

        {timeFormat === "12h" && (
          <div
            className="flex flex-1 min-w-[82px] h-[48px] rounded-[10px] border border-border bg-input-bg p-1"
            role="group"
            aria-label="AM or PM"
          >
            {(["AM", "PM"] as const).map((p) => {
              const active = period === p;
              return (
                <button
                  key={p}
                  type="button"
                  disabled={disabled}
                  onClick={() => onPeriodChange(p)}
                  aria-pressed={active}
                  className={`flex-1 rounded-[7px] text-[12.5px] font-semibold transition-all cursor-pointer disabled:cursor-not-allowed ${
                    active
                      ? "bg-selected text-primary-deep border border-primary/50"
                      : "text-muted hover:text-foreground border border-transparent"
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-1.5 flex items-center justify-end">
        <button
          type="button"
          disabled={disabled}
          onClick={() =>
            onTimeFormatChange(timeFormat === "12h" ? "24h" : "12h")
          }
          className="text-[11.5px] font-medium text-muted hover:text-primary-deep underline underline-offset-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          {timeFormat === "12h" ? "Use 24-hour format" : "Use 12-hour (AM/PM)"}
        </button>
      </div>
    </div>
  );
}
