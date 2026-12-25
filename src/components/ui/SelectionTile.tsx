import React from "react";
import { Check } from "lucide-react";

interface SelectionTileProps {
  selected: boolean;
  onClick: () => void;
  title: string;
  subtitle?: string;
  badge?: string;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function SelectionTile({
  selected,
  onClick,
  title,
  subtitle,
  badge,
  disabled = false,
  className = "",
  children,
}: SelectionTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={`group relative flex flex-col items-start justify-center w-full text-left rounded-[12px] border px-3.5 py-3 min-h-[44px] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
        selected
          ? "bg-selected border-primary text-primary-deep shadow-[0_0_0_1px_rgba(233,75,41,0.18)]"
          : "bg-input-bg border-border text-foreground hover:border-champagne hover:bg-[#FFF9F4]"
      } ${className}`}
    >
      {selected && (
        <span
          aria-hidden="true"
          className="absolute top-2.5 right-2.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary text-white"
        >
          <Check className="h-2.5 w-2.5" strokeWidth={3} />
        </span>
      )}
      {children}
      <div className="flex items-center gap-2 pr-5">
        <span
          className={`text-[14px] font-semibold leading-snug ${
            selected ? "text-primary-deep" : "text-foreground"
          }`}
        >
          {title}
        </span>
        {badge && (
          <span className="text-[10px] font-medium uppercase tracking-[0.06em] px-1.5 py-0.5 rounded bg-peach-soft text-muted border border-border">
            {badge}
          </span>
        )}
      </div>
      {subtitle && (
        <span
          className={`text-[12px] mt-0.5 leading-snug ${
            selected ? "text-primary-deep/80" : "text-muted"
          }`}
        >
          {subtitle}
        </span>
      )}
    </button>
  );
}
