import React from "react";
import { Info } from "lucide-react";

interface UncertaintyNoticeProps {
  title: string;
  body: string;
  badge?: string;
  className?: string;
}

export function UncertaintyNotice({
  title,
  body,
  badge,
  className = "",
}: UncertaintyNoticeProps) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-[14px] border border-champagne-soft bg-peach-soft/70 px-4 py-3.5 text-left ${className}`}
    >
      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white border border-champagne-soft text-primary-deep">
        <Info className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[13px] font-semibold text-foreground">{title}</p>
          {badge && (
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] px-2 py-0.5 rounded-full bg-white text-primary-deep border border-champagne-soft">
              {badge}
            </span>
          )}
        </div>
        <p className="text-[13px] leading-relaxed text-muted mt-0.5">{body}</p>
      </div>
    </div>
  );
}
