import type { BirthDetailsFormValues } from "@/types/birth-details";
import type { HoroscopeReportResponse } from "@/types/horoscope-report";
import { buildDemoHoroscopeReport } from "@/data/demo-horoscope";

/**
 * Future Python FastAPI Astrology Engine Contract.
 * When NEXT_PUBLIC_ASTRO_ENGINE_URL is configured and live endpoints are enabled,
 * this client will POST birth details (without storing PII in URLs) to the backend.
 * In this frontend prototype stage, it strictly returns a clearly labeled demo report
 * and never transmits personal details to third-party services.
 */
export async function generateHoroscopePreview(
  values: BirthDetailsFormValues
): Promise<HoroscopeReportResponse> {
  // Brief, calm transition delay to show the celestial preview loading state
  await new Promise((resolve) => setTimeout(resolve, 900));
  return buildDemoHoroscopeReport(values);
}

/**
 * Placeholder interface for future server-generated PDF endpoint.
 * Current frontend uses browser print / Save as PDF via A4 print stylesheets.
 */
export interface ServerPdfRequest {
  report: HoroscopeReportResponse;
  paperSize: "A4";
  orientation: "portrait";
}

export function formatBirthTimeDisplay(values: BirthDetailsFormValues): string {
  if (values.birthTimeAccuracy === "unknown") {
    return "Unknown (Time not provided)";
  }
  const hh = values.birthHour.padStart(2, "0");
  const mm = values.birthMinute.padStart(2, "0");
  const accuracySuffix =
    values.birthTimeAccuracy === "approximate" ? " (Approximate)" : "";

  if (values.timeFormat === "24h") {
    return `${hh}:${mm} hrs${accuracySuffix}`;
  }
  return `${hh}:${mm} ${values.birthPeriod}${accuracySuffix}`;
}
