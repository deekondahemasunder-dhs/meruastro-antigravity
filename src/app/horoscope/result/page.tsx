"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Info, Layers, Printer } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ReportHeader } from "@/components/horoscope-report/ReportHeader";
import { BirthProfileCard } from "@/components/horoscope-report/BirthProfileCard";
import {
  ReportNavigation,
  type ReportSectionNavItem,
} from "@/components/horoscope-report/ReportNavigation";
import { DownloadReportButton } from "@/components/horoscope-report/DownloadReportButton";
import { PrintCoverPage } from "@/components/horoscope-report/PrintCoverPage";
import { KundaliChart } from "@/components/kundali-charts/KundaliChart";
import { PlanetaryTable } from "@/components/report-sections/PlanetaryTable";
import { PanchangaCard } from "@/components/report-sections/PanchangaCard";
import { DashaTimeline } from "@/components/report-sections/DashaTimeline";
import { InterpretationCard } from "@/components/report-sections/InterpretationCard";
import { UncertaintyNotice } from "@/components/ui/UncertaintyNotice";
import { EmptyState } from "@/components/ui/EmptyState";
import { useHoroscope } from "@/lib/context/horoscope-context";
import { getMessages } from "@/lib/i18n";
import type { ChartStyle } from "@/types/birth-details";

export default function HoroscopeResultPage() {
  const { report, uiLanguage, setUiLanguage, isHydrated } = useHoroscope();
  const t = getMessages(uiLanguage);
  const s = t.report.sections;

  const navItems: ReportSectionNavItem[] = useMemo(
    () => [
      { id: "overview", label: s.overview.nav, shortLabel: s.overview.short },
      { id: "janma-vivaraalu", label: s.janma.nav, shortLabel: s.janma.short },
      { id: "kundali-charts", label: s.charts.nav, shortLabel: s.charts.short },
      { id: "planetary-positions", label: s.planets.nav, shortLabel: s.planets.short },
      { id: "panchanga-details", label: s.panchanga.nav, shortLabel: s.panchanga.short },
      { id: "vimshottari-dasha", label: s.dasha.nav, shortLabel: s.dasha.short },
      { id: "personality-analysis", label: s.personality.nav, shortLabel: s.personality.short },
      { id: "yogas-doshas", label: s.yogas.nav, shortLabel: s.yogas.short },
      { id: "life-interpretations", label: s.life.nav, shortLabel: s.life.short },
      { id: "download-report", label: s.download.nav, shortLabel: s.download.short },
    ],
    [s]
  );

  const [activeSection, setActiveSection] = useState<string>("overview");
  const [chartStyle, setChartStyle] = useState<ChartStyle>(
    report?.preferredChartStyle ?? "south"
  );

  useEffect(() => {
    if (report?.preferredChartStyle) {
      setChartStyle(report.preferredChartStyle);
    }
  }, [report?.preferredChartStyle]);

  const sectionTitleClass =
    "font-editorial text-[24px] sm:text-[28px] leading-tight text-foreground";
  const sectionEyebrowClass =
    "text-[10.5px] font-semibold uppercase tracking-[0.12em] text-primary-deep mb-1";

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -110;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!report) return;
    const ids = [
      "overview",
      "janma-vivaraalu",
      "kundali-charts",
      "planetary-positions",
      "panchanga-details",
      "vimshottari-dasha",
      "personality-analysis",
      "yogas-doshas",
      "life-interpretations",
      "download-report",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-140px 0px -65% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [report]);

  const chartStyleLabel = useMemo(() => {
    if (chartStyle === "north") return "North Indian";
    if (chartStyle === "east") return "East Indian";
    return "South Indian";
  }, [chartStyle]);

  if (!isHydrated) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <SiteHeader />
        <main className="flex-1 mx-auto max-w-[1200px] w-full px-4 sm:px-6 lg:px-8 py-12 space-y-6">
          <div className="h-32 rounded-[18px] skeleton-warm" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="h-24 rounded-[14px] skeleton-warm" />
            <div className="h-24 rounded-[14px] skeleton-warm" />
            <div className="h-24 rounded-[14px] skeleton-warm" />
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="max-w-lg w-full">
            <EmptyState
              title="No horoscope preview yet"
              message="Enter your birth details on the homepage to generate your personalized Janma Kundali report preview. Personal details are never placed in the URL."
              action={
                <Link
                  href="/#horoscope-form"
                  className="btn-primary-gradient inline-flex items-center justify-center gap-2 rounded-[10px] px-6 h-[50px] text-[14.5px] font-semibold text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Enter Birth Details
                </Link>
              }
            />
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      {/* A4 Print-Only Cover Page & Table of Contents */}
      <PrintCoverPage report={report} activeLanguage={uiLanguage} />

      <ReportHeader
        report={report}
        badgeText={t.report.badge}
        greetingPrefix={t.report.greetingPrefix}
        editLabel={t.report.editDetails}
        downloadLabel={t.report.downloadPdf}
        activeLanguage={uiLanguage}
        onLanguageChange={setUiLanguage}
      />

      <main className="flex-1 mx-auto w-full max-w-[1200px] print-full-width px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="print-report-grid flex flex-col lg:flex-row gap-7 lg:gap-9 items-start">
          <ReportNavigation
            items={navItems}
            activeId={activeSection}
            title={t.report.tocTitle}
            onSelect={scrollToSection}
          />

          <div className="flex-1 min-w-0 w-full space-y-10 sm:space-y-12">
            {/* 01 OVERVIEW */}
            <section id="overview" className="print-section space-y-4 scroll-mt-28">
              <UncertaintyNotice
                title={
                  report.mode === "live-engine"
                    ? "Live Astronomical Engine Report"
                    : t.report.demoNoticeTitle
                }
                body={
                  report.mode === "live-engine"
                    ? `${report.engineVersion}. ${report.disclaimer}`
                    : t.report.demoNoticeBody
                }
                badge={report.mode === "live-engine" ? "LIVE DE440s" : t.loading.badge}
              />

              <div>
                <p className={sectionEyebrowClass}>{s.overview.eyebrow}</p>
                <h2 className={sectionTitleClass}>{s.overview.title}</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {report.keyProfile.map((metric) => (
                  <BirthProfileCard
                    key={metric.id}
                    metric={metric}
                    localizedLabel={t.report.keyProfile[metric.id]}
                  />
                ))}
              </div>
            </section>

            {/* 02 JANMA VIVARAALU */}
            <section
              id="janma-vivaraalu"
              className="print-section space-y-4 scroll-mt-28"
            >
              <div>
                <p className={sectionEyebrowClass}>{s.janma.eyebrow}</p>
                <h2 className={sectionTitleClass}>{s.janma.title}</h2>
                <p className="text-[13.5px] text-muted mt-1">{s.janma.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[report.janmaVivaraalu.leftColumn, report.janmaVivaraalu.rightColumn].map(
                  (column, colIdx) => (
                    <div
                      key={colIdx}
                      className="rounded-[16px] border border-border bg-white overflow-hidden"
                    >
                      <dl className="divide-y divide-border/70">
                        {column.map((row, rowIdx) => (
                          <div
                            key={row.label}
                            className={`flex items-baseline justify-between gap-4 px-4 sm:px-5 py-2.5 text-[13.5px] ${
                              rowIdx % 2 === 1 ? "bg-[#FCF9F5]" : "bg-white"
                            }`}
                          >
                            <dt className="text-muted shrink-0">{row.label}</dt>
                            <dd
                              className={`text-right font-medium break-words ${
                                row.isUnavailable
                                  ? "text-muted-light italic"
                                  : "text-foreground"
                              }`}
                            >
                              {row.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )
                )}
              </div>
            </section>

            {/* 03 KUNDALI CHARTS */}
            <section
              id="kundali-charts"
              className="print-section print-page-break space-y-4 scroll-mt-28"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className={sectionEyebrowClass}>{s.charts.eyebrow}</p>
                  <h2 className={sectionTitleClass}>{s.charts.title}</h2>
                  <p className="text-[13.5px] text-muted mt-1">
                    {chartStyleLabel} ·{" "}
                    <span className="text-primary-deep font-medium">
                      {report.mode === "live-engine"
                        ? "Live DE440s (Lahiri)"
                        : t.report.sampleChartLabel}
                    </span>
                  </p>
                </div>

                {/* Chart style switcher */}
                <div
                  role="tablist"
                  aria-label={t.report.chartStyleLabel}
                  className="no-print inline-flex rounded-[10px] border border-border bg-white p-1 self-start sm:self-auto"
                >
                  {(
                    [
                      { id: "south", label: "South" },
                      { id: "north", label: "North" },
                      { id: "east", label: "East" },
                    ] as const
                  ).map((opt) => {
                    const active = chartStyle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setChartStyle(opt.id)}
                        className={`rounded-[7px] px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors min-h-[36px] cursor-pointer ${
                          active
                            ? "bg-selected text-primary-deep"
                            : "text-muted hover:text-foreground"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-[16px] border border-border bg-white p-4 sm:p-5">
                  <div className="mb-3">
                    <h3 className="font-editorial text-[19px] text-foreground">
                      {s.charts.d1Title}
                    </h3>
                    <p className="text-[12px] text-muted">
                      {report.charts.d1.subtitle}
                    </p>
                  </div>
                  <div className="max-w-[360px] mx-auto">
                    <KundaliChart chart={report.charts.d1} styleType={chartStyle} />
                  </div>
                  <p className="mt-3 text-[12px] text-muted leading-relaxed">
                    {report.charts.d1.note}
                  </p>
                </div>

                <div className="rounded-[16px] border border-border bg-white p-4 sm:p-5">
                  <div className="mb-3">
                    <h3 className="font-editorial text-[19px] text-foreground">
                      {s.charts.d9Title}
                    </h3>
                    <p className="text-[12px] text-muted">
                      {report.charts.d9.subtitle}
                    </p>
                  </div>
                  <div className="max-w-[360px] mx-auto">
                    <KundaliChart chart={report.charts.d9} styleType={chartStyle} />
                  </div>
                  <p className="mt-3 text-[12px] text-muted leading-relaxed">
                    {report.charts.d9.note}
                  </p>
                </div>
              </div>

              <div className="rounded-[14px] border border-dashed border-border-strong bg-peach-soft/25 p-3.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-foreground mr-1">
                  <Layers className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
                  Future Divisional Charts:
                </span>
                {report.charts.futureDivisionalCharts.map((c) => (
                  <span
                    key={c.code}
                    className="rounded-full border border-border bg-white px-2.5 py-0.5 text-[11.5px] text-muted"
                  >
                    {c.code} {c.name}
                  </span>
                ))}
              </div>
            </section>

            {/* 04 PLANETARY POSITIONS */}
            <section
              id="planetary-positions"
              className="print-section space-y-4 scroll-mt-28"
            >
              <div>
                <p className={sectionEyebrowClass}>{s.planets.eyebrow}</p>
                <h2 className={sectionTitleClass}>{s.planets.title}</h2>
                <p className="text-[13.5px] text-muted mt-1">
                  {s.planets.subtitle}
                </p>
              </div>
              <PlanetaryTable rows={report.planetaryPositions} />
            </section>

            {/* 05 PANCHANGA DETAILS */}
            <section
              id="panchanga-details"
              className="print-section space-y-4 scroll-mt-28"
            >
              <div>
                <p className={sectionEyebrowClass}>{s.panchanga.eyebrow}</p>
                <h2 className={sectionTitleClass}>{s.panchanga.title}</h2>
                <p className="text-[13.5px] text-muted mt-1">
                  {s.panchanga.subtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {report.panchanga.map((item) => (
                  <PanchangaCard key={item.key} item={item} />
                ))}
              </div>
            </section>

            {/* 06 VIMSHOTTARI DASHA */}
            <section
              id="vimshottari-dasha"
              className="print-section print-page-break space-y-4 scroll-mt-28"
            >
              <div>
                <p className={sectionEyebrowClass}>{s.dasha.eyebrow}</p>
                <h2 className={sectionTitleClass}>{s.dasha.title}</h2>
                <p className="text-[13.5px] text-muted mt-1">{s.dasha.subtitle}</p>
              </div>
              <DashaTimeline
                birthBalance={report.dasha.birthBalance}
                currentMahadasha={report.dasha.currentMahadasha}
                currentAntardasha={report.dasha.currentAntardasha}
                periods={report.dasha.periods}
              />
            </section>

            {/* 07 PERSONALITY ANALYSIS */}
            <section
              id="personality-analysis"
              className="print-section space-y-4 scroll-mt-28"
            >
              <div>
                <p className={sectionEyebrowClass}>{s.personality.eyebrow}</p>
                <h2 className={sectionTitleClass}>{s.personality.title}</h2>
                <p className="text-[13.5px] text-muted mt-1">
                  {s.personality.subtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.personality.map((card) => (
                  <InterpretationCard
                    key={card.id}
                    eyebrow={card.category}
                    title={card.title}
                    paragraphs={card.paragraphs}
                    footerNote={card.basisTag}
                  />
                ))}
              </div>
            </section>

            {/* 08 YOGAS AND DOSHAS */}
            <section
              id="yogas-doshas"
              className="print-section space-y-4 scroll-mt-28"
            >
              <div>
                <p className={sectionEyebrowClass}>{s.yogas.eyebrow}</p>
                <h2 className={sectionTitleClass}>{s.yogas.title}</h2>
                <p className="text-[13.5px] text-muted mt-1">{s.yogas.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {report.yogasAndDoshas.map((item) => (
                  <InterpretationCard
                    key={item.id}
                    eyebrow={item.type}
                    title={item.name}
                    badge={item.status}
                    tone={item.statusTone}
                    footerNote={`Source framework: ${item.sourceInfo}`}
                  >
                    <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-[13px]">
                      <div className="rounded-[10px] bg-[#FCF9F5] border border-border/70 p-3">
                        <p className="font-semibold text-foreground text-[11.5px] uppercase tracking-[0.06em] mb-1">
                          Traditional Meaning
                        </p>
                        <p className="text-muted leading-relaxed">
                          {item.traditionalMeaning}
                        </p>
                      </div>
                      <div className="rounded-[10px] bg-[#FCF9F5] border border-border/70 p-3">
                        <p className="font-semibold text-foreground text-[11.5px] uppercase tracking-[0.06em] mb-1">
                          Applicable Conditions
                        </p>
                        <p className="text-muted leading-relaxed">
                          {item.applicableConditions}
                        </p>
                      </div>
                      <div className="rounded-[10px] bg-[#FCF9F5] border border-border/70 p-3">
                        <p className="font-semibold text-foreground text-[11.5px] uppercase tracking-[0.06em] mb-1">
                          Exceptions
                        </p>
                        <p className="text-muted leading-relaxed">
                          {item.exceptions}
                        </p>
                      </div>
                    </div>
                  </InterpretationCard>
                ))}
              </div>
            </section>

            {/* 09 TRADITIONAL LIFE INTERPRETATIONS */}
            <section
              id="life-interpretations"
              className="print-section space-y-4 scroll-mt-28"
            >
              <div>
                <p className={sectionEyebrowClass}>{s.life.eyebrow}</p>
                <h2 className={sectionTitleClass}>{s.life.title}</h2>
                <p className="text-[13.5px] text-muted mt-1">{s.life.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.lifeInterpretations.map((item) => (
                  <InterpretationCard
                    key={item.id}
                    eyebrow={item.area}
                    title={item.title}
                    paragraphs={[item.overview, item.traditionalGuidance]}
                    footerNote={item.engineSlotNote}
                  />
                ))}
              </div>
            </section>

            {/* 10 DOWNLOAD REPORT & METHODOLOGY */}
            <section
              id="download-report"
              className="print-section space-y-4 scroll-mt-28"
            >
              <div className="rounded-[18px] border border-champagne-soft bg-peach-soft/50 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1.5 max-w-lg">
                  <p className={sectionEyebrowClass}>{s.download.eyebrow}</p>
                  <h2 className={sectionTitleClass}>{s.download.title}</h2>
                  <p className="text-[13.5px] text-muted leading-relaxed">
                    {s.download.subtitle}
                  </p>
                </div>
                <div className="no-print shrink-0">
                  <DownloadReportButton label={t.report.printReport} />
                </div>
              </div>

              <div className="rounded-[16px] border border-border bg-white p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 text-foreground">
                  <Info className="h-4 w-4 text-champagne" aria-hidden="true" />
                  <h3 className="font-editorial text-[20px]">
                    Methodology &amp; Limitations
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[12.5px]">
                  <div className="rounded-[10px] border border-border/70 bg-[#FCF9F5] p-3">
                    <span className="text-muted block">Ayanamsa</span>
                    <span className="font-semibold text-foreground">
                      {report.methodology.ayanamsa}
                    </span>
                  </div>
                  <div className="rounded-[10px] border border-border/70 bg-[#FCF9F5] p-3">
                    <span className="text-muted block">House System</span>
                    <span className="font-semibold text-foreground">
                      {report.methodology.houseSystem}
                    </span>
                  </div>
                  <div className="rounded-[10px] border border-border/70 bg-[#FCF9F5] p-3">
                    <span className="text-muted block">Lunar Nodes</span>
                    <span className="font-semibold text-foreground">
                      {report.methodology.nodeType}
                    </span>
                  </div>
                </div>
                <ul className="space-y-1.5 text-[13px] text-muted list-disc pl-5 leading-relaxed">
                  {report.methodology.limitations.map((lim, i) => (
                    <li key={i}>{lim}</li>
                  ))}
                </ul>
                {process.env.NODE_ENV !== "production" && (
                  <div className="no-print pt-2 flex items-center gap-3 text-[12px] text-muted">
                    <Printer className="h-3.5 w-3.5 text-champagne" />
                    <span>
                      Future server-side PDF rendering interface is defined in{" "}
                      <code className="text-foreground bg-peach-soft/60 px-1.5 py-0.5 rounded">
                        src/lib/api/horoscope-client.ts
                      </code>
                      .
                    </span>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
