"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { BirthDetailsFormValues, ReportLanguage } from "@/types/birth-details";
import type { HoroscopeReportResponse } from "@/types/horoscope-report";
import { DEFAULT_BIRTH_DETAILS, buildDemoHoroscopeReport } from "@/data/demo-horoscope";

const STORAGE_KEY_BIRTH = "meru_astro_birth_details_v1";
const STORAGE_KEY_LANG = "meru_astro_ui_lang_v1";

interface HoroscopeContextValue {
  uiLanguage: ReportLanguage;
  setUiLanguage: (lang: ReportLanguage) => void;
  birthDetails: BirthDetailsFormValues;
  setBirthDetails: (values: BirthDetailsFormValues) => void;
  report: HoroscopeReportResponse | null;
  setReport: (report: HoroscopeReportResponse | null) => void;
  isHydrated: boolean;
  resetSession: () => void;
}

const HoroscopeContext = createContext<HoroscopeContextValue | null>(null);

export function HoroscopeProvider({ children }: { children: React.ReactNode }) {
  const [uiLanguage, setUiLanguageState] = useState<ReportLanguage>("en");
  const [birthDetails, setBirthDetailsState] =
    useState<BirthDetailsFormValues>(DEFAULT_BIRTH_DETAILS);
  const [report, setReportState] = useState<HoroscopeReportResponse | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedLang = sessionStorage.getItem(STORAGE_KEY_LANG) as ReportLanguage | null;
      if (savedLang === "en" || savedLang === "te" || savedLang === "hi") {
        setUiLanguageState(savedLang);
      }
      const savedBirth = sessionStorage.getItem(STORAGE_KEY_BIRTH);
      if (savedBirth) {
        const parsed = JSON.parse(savedBirth) as BirthDetailsFormValues;
        setBirthDetailsState(parsed);
        setReportState(buildDemoHoroscopeReport(parsed));
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const setUiLanguage = useCallback((lang: ReportLanguage) => {
    setUiLanguageState(lang);
    try {
      sessionStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {
      // noop
    }
  }, []);

  const setBirthDetails = useCallback((values: BirthDetailsFormValues) => {
    setBirthDetailsState(values);
    try {
      sessionStorage.setItem(STORAGE_KEY_BIRTH, JSON.stringify(values));
    } catch {
      // noop
    }
  }, []);

  const setReport = useCallback((nextReport: HoroscopeReportResponse | null) => {
    setReportState(nextReport);
  }, []);

  const resetSession = useCallback(() => {
    setBirthDetailsState(DEFAULT_BIRTH_DETAILS);
    setReportState(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY_BIRTH);
    } catch {
      // noop
    }
  }, []);

  return (
    <HoroscopeContext.Provider
      value={{
        uiLanguage,
        setUiLanguage,
        birthDetails,
        setBirthDetails,
        report,
        setReport,
        isHydrated,
        resetSession,
      }}
    >
      <div data-lang={uiLanguage} className="min-h-screen flex flex-col">
        {children}
      </div>
    </HoroscopeContext.Provider>
  );
}

export function useHoroscope() {
  const ctx = useContext(HoroscopeContext);
  if (!ctx) {
    throw new Error("useHoroscope must be used within a HoroscopeProvider");
  }
  return ctx;
}
