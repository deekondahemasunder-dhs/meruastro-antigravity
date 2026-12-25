import React from "react";

interface InterpretationCardProps {
  eyebrow: string;
  title: string;
  paragraphs?: string[];
  badge?: string;
  footerNote?: string;
  tone?: "default" | "neutral" | "positive" | "info";
  children?: React.ReactNode;
}

export function InterpretationCard({
  eyebrow,
  title,
  paragraphs = [],
  badge,
  footerNote,
  tone = "default",
  children,
}: InterpretationCardProps) {
  const badgeClasses =
    tone === "positive"
      ? "bg-[var(--status-positive-bg)] text-[var(--status-positive-text)] border-[var(--status-positive-border)]"
      : tone === "info"
        ? "bg-[var(--status-info-bg)] text-[var(--status-info-text)] border-[var(--status-info-border)]"
        : "bg-peach-soft text-muted border-border";

  return (
    <article className="rounded-[16px] border border-border bg-white p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-primary-deep">
            {eyebrow}
          </span>
          {badge && (
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badgeClasses}`}
            >
              {badge}
            </span>
          )}
        </div>
        <h3 className="font-editorial text-[21px] text-foreground leading-snug">
          {title}
        </h3>
        {paragraphs.length > 0 && (
          <div className="mt-2.5 space-y-2.5 text-[14px] leading-relaxed text-muted">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        )}
        {children}
      </div>

      {footerNote && (
        <p className="pt-3 border-t border-border/60 text-[11.5px] text-muted">
          {footerNote}
        </p>
      )}
    </article>
  );
}
