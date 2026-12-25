"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Clock, MapPin, Pencil } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { DownloadReportButton } from "./DownloadReportButton";
import type { HoroscopeReportResponse } from "@/types/horoscope-report";
import type { ReportLanguage } from "@/types/birth-details";
import { formatBirthTimeDisplay } from "@/lib/api/horoscope-client";

interface ReportHeaderProps {
  report: HoroscopeReportResponse;
  badgeText: string;
  greetingPrefix: string;
  editLabel: string;
  downloadLabel: string;
  activeLanguage: ReportLanguage;
  onLanguageChange: (lang: ReportLanguage) => void;
}

export function ReportHeader({
  report,
  badgeText,
  greetingPrefix,
  editLabel,
  downloadLabel,
  activeLanguage,
  onLanguageChange,
}: ReportHeaderProps) {
  const { subject } = report;
  const placeLabel = subject.birthplace
    ? `${subject.birthplace.name}, ${subject.birthplace.state}, ${subject.birthplace.country}`
    : subject.birthplaceQuery || "Birthplace not specified";

  return (
    <header className="report-header-bg border-b border-border">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <BrandLogo size="sm" />
              <span className="h-3.5 w-px bg-border" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.12em] text-primary-deep uppercase">
                {badgeText}
              </span>
              {report.mode === "frontend-demo" &&
                process.env.NODE_ENV !== "production" && (
                  <span className="rounded-full bg-white border border-champagne-soft px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-primary-deep">
                    Preview Demo
                  </span>
                )}
            </div>

            <div>
              <p className="text-[13.5px] font-medium text-primary-deep">
                {greetingPrefix}
              </p>
              <h1 className="font-editorial text-[30px] sm:text-[38px] leading-[1.12] text-foreground tracking-[-0.02em] break-words">
                {subject.fullName || "Guest Horoscope"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
                {subject.birthDate || "Date not provided"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
                {formatBirthTimeDisplay(subject)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
                {placeLabel}
              </span>
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
            <LanguageSelector
              value={activeLanguage}
              onChange={onLanguageChange}
              compact
            />
            <Link
              href="/#horoscope-form"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-border bg-white px-4 h-[44px] text-[13px] font-medium text-foreground hover:border-champagne hover:bg-peach-soft/40 transition-colors"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{editLabel}</span>
            </Link>
            <DownloadReportButton label={downloadLabel} />
          </div>
        </div>
      </div>
    </header>
  );
}
