import React from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import type { HoroscopeReportResponse } from "@/types/horoscope-report";
import type { ReportLanguage } from "@/types/birth-details";
import { formatBirthTimeDisplay } from "@/lib/api/horoscope-client";
import { LANGUAGE_OPTIONS, getMessages } from "@/lib/i18n";

interface PrintCoverPageProps {
  report: HoroscopeReportResponse;
  activeLanguage: ReportLanguage;
}

export function PrintCoverPage({
  report,
  activeLanguage,
}: PrintCoverPageProps) {
  const { subject } = report;
  const t = getMessages(activeLanguage);
  const placeLabel = subject.birthplace
    ? `${subject.birthplace.name}, ${subject.birthplace.state}, ${subject.birthplace.country}`
    : subject.birthplaceQuery || "Not provided";
  const langLabel =
    LANGUAGE_OPTIONS.find((l) => l.code === activeLanguage)?.nativeLabel ??
    "English";

  const tocEntries = [
    t.report.sections.overview.title,
    t.report.sections.janma.title,
    t.report.sections.charts.title,
    t.report.sections.planets.title,
    t.report.sections.panchanga.title,
    t.report.sections.dasha.title,
    t.report.sections.personality.title,
    t.report.sections.yogas.title,
    t.report.sections.life.title,
    t.report.sections.download.title,
  ];

  return (
    <>
      {/* Page 1 — Personalized Cover Page */}
      <section className="print-only print-cover-page">
        <div className="flex items-center justify-between border-b border-border pb-6">
          <BrandLogo size="lg" />
          <span className="text-[9.5pt] uppercase tracking-[0.14em] text-primary-deep font-semibold">
            {t.report.badge}
          </span>
        </div>

        <div className="my-auto py-14 text-center">
          <svg
            viewBox="0 0 220 220"
            fill="none"
            className="mx-auto mb-10 h-40 w-40"
            aria-hidden="true"
          >
            <circle cx="110" cy="110" r="92" stroke="#D39A6E" strokeWidth="1.2" />
            <ellipse
              cx="110"
              cy="110"
              rx="102"
              ry="38"
              transform="rotate(-22 110 110)"
              stroke="#D39A6E"
              strokeWidth="1.1"
            />
            <circle
              cx="110"
              cy="110"
              r="56"
              stroke="#E4DDD5"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <circle cx="110" cy="84" r="9" fill="#E94B29" />
            <path
              d="M68 142L110 84L152 142H68Z"
              stroke="#282420"
              strokeWidth="1.6"
              fill="#FAF7F2"
              strokeLinejoin="round"
            />
            <path
              d="M89 142L110 111L131 142"
              stroke="#E94B29"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <p className="text-[10pt] tracking-[0.16em] uppercase text-primary-deep font-semibold mb-2">
            {t.report.greetingPrefix}
          </p>
          <h1 className="font-editorial text-[32pt] leading-tight text-foreground">
            {subject.fullName || "Guest Horoscope"}
          </h1>
          <p className="text-[12pt] text-muted mt-3">
            {t.report.badge} · {langLabel}
          </p>

          <div className="mt-10 mx-auto max-w-md rounded-[12px] border border-border bg-white p-6 text-left text-[10.5pt] space-y-2.5">
            <div className="flex justify-between gap-4 border-b border-border/60 pb-2">
              <span className="text-muted">Date of Birth</span>
              <span className="font-semibold text-foreground">
                {subject.birthDate || "—"}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-border/60 pb-2">
              <span className="text-muted">Birth Time</span>
              <span className="font-semibold text-foreground">
                {formatBirthTimeDisplay(subject)}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted">Birthplace</span>
              <span className="font-semibold text-foreground text-right">
                {placeLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center space-y-2">
          <p className="font-editorial italic text-[13pt] text-foreground">
            {t.brand.tagline}
          </p>
          <p className="text-[8.5pt] text-muted max-w-lg mx-auto leading-relaxed">
            {t.report.demoNoticeBody}
          </p>
        </div>
      </section>

      {/* Page 2 — Print Table of Contents */}
      <section className="print-only print-cover-page">
        <div>
          <div className="flex items-center justify-between border-b border-border pb-4 mb-10">
            <BrandLogo size="sm" />
            <span className="text-[9pt] uppercase tracking-[0.12em] text-muted">
              {subject.fullName || "Guest Horoscope"}
            </span>
          </div>

          <h2 className="font-editorial text-[24pt] text-foreground mb-2">
            {t.report.tocTitle}
          </h2>
          <p className="text-[10pt] text-muted mb-8">
            {t.report.badge} · {langLabel}
          </p>

          <ol className="divide-y divide-border border-t border-b border-border">
            {tocEntries.map((title, idx) => (
              <li
                key={title}
                className="flex items-center justify-between py-3.5 text-[11pt]"
              >
                <span className="flex items-center gap-4">
                  <span className="text-primary-deep font-semibold tabular-nums w-6">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-foreground font-medium">{title}</span>
                </span>
                <span className="text-muted text-[9.5pt]">Section {idx + 1}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="border-t border-border pt-5 text-[8.5pt] text-muted leading-relaxed">
          <p className="font-semibold text-foreground mb-1">
            {t.report.demoNoticeTitle}
          </p>
          <p>{t.report.demoNoticeBody}</p>
        </div>
      </section>
    </>
  );
}
