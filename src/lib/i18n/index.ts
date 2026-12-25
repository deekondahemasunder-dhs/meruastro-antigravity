import en from "@/messages/en.json";
import te from "@/messages/te.json";
import hi from "@/messages/hi.json";
import type { ReportLanguage } from "@/types/birth-details";

export type Messages = typeof en;

const DICTIONARIES: Record<ReportLanguage, Messages> = {
  en,
  te,
  hi,
};

export interface LanguageOption {
  code: ReportLanguage;
  nativeLabel: string;
  englishLabel: string;
  supported: boolean;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "en", nativeLabel: "English", englishLabel: "English", supported: true },
  { code: "te", nativeLabel: "తెలుగు", englishLabel: "Telugu", supported: true },
  { code: "hi", nativeLabel: "हिन्दी", englishLabel: "Hindi", supported: true },
];

export const FUTURE_LANGUAGE_OPTIONS = [
  { code: "ta", nativeLabel: "தமிழ்", englishLabel: "Tamil" },
  { code: "kn", nativeLabel: "ಕನ್ನಡ", englishLabel: "Kannada" },
  { code: "ml", nativeLabel: "മലയാളം", englishLabel: "Malayalam" },
];

export function getMessages(lang: ReportLanguage): Messages {
  return DICTIONARIES[lang] ?? DICTIONARIES.en;
}
