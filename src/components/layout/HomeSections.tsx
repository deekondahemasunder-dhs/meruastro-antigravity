"use client";

import React, { useState } from "react";
import {
  User,
  Grid,
  Orbit,
  Clock,
  BookOpen,
  FileDown,
  ChevronDown,
} from "lucide-react";
import { useHoroscope } from "@/lib/context/horoscope-context";
import { getMessages } from "@/lib/i18n";

const INCLUDED_ITEMS = [
  {
    icon: User,
    title: "Birth Profile",
    description:
      "Structured Janma Vivaraalu including Rashi, Nakshatra, Pada, Lagna, and Panchanga anchors.",
  },
  {
    icon: Grid,
    title: "Kundali Charts",
    description:
      "Responsive D1 Rashi and D9 Navamsa vector charts in South, North, or East Indian styles.",
  },
  {
    icon: Orbit,
    title: "Planetary Positions",
    description:
      "Clear Graha table covering sign, longitude, Nakshatra, Pada, house, and motion status.",
  },
  {
    icon: Clock,
    title: "Dasha Timeline",
    description:
      "Interactive Vimshottari Mahadasha and Antardasha overview with expandable future cycles.",
  },
  {
    icon: BookOpen,
    title: "Personality Analysis",
    description:
      "Calm editorial interpretation cards grounded in traditional Vedic astrology frameworks.",
  },
  {
    icon: FileDown,
    title: "Downloadable Report",
    description:
      "Clean A4 portrait print-ready report designed for effortless saving as PDF.",
  },
];

const HOW_STEPS = [
  {
    step: "01",
    title: "Enter your birth details",
    description:
      "Provide your name, birthplace, date, and birth time directly on the homepage—or mark your time as unknown.",
  },
  {
    step: "02",
    title: "Explore your personalized Kundali",
    description:
      "Review every report section, switch between South, North, and East Indian chart layouts, and read clearly.",
  },
  {
    step: "03",
    title: "Download your horoscope report",
    description:
      "Save or print an elegant A4 portrait report with cover page, vector charts, and methodology notes.",
  },
];

const FAQ_ITEMS = [
  {
    q: "What is a Janma Kundali?",
    a: "A Janma Kundali is a traditional Vedic birth chart that maps the sidereal positions of the Sun, Moon, and planets at the exact time and place of your birth. It serves as a structured reference for personal reflection in Jyotisha traditions.",
  },
  {
    q: "What details are required?",
    a: "Your name, country, city or village of birth, date of birth, and birth time are used to prepare a full chart. You can also choose your preferred report language and Kundali chart layout. Contact details are completely optional.",
  },
  {
    q: "What if I don't know my birth time?",
    a: "Select “I don't know my birth time” or choose Unknown under birth-time accuracy. We never substitute a fake time. Time-dependent elements like Lagna and house cusps are simply marked unavailable until a verified time is provided.",
  },
  {
    q: "Which chart styles are available?",
    a: "You can choose South Indian (fixed zodiac signs), North Indian (diamond houses), or East Indian (Bengali/Odia 3×3 style). Switching styles changes only the visual presentation, never the underlying calculation methodology.",
  },
  {
    q: "Can I download my horoscope?",
    a: "Yes. After opening your report preview, click Download PDF to print or save a formatted A4 portrait PDF directly from your browser. In this frontend preview stage, the PDF is clearly labeled as a demonstration report.",
  },
];

export function HomeSections() {
  const { uiLanguage } = useHoroscope();
  const t = getMessages(uiLanguage);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12 sm:space-y-14">
      {/* What Your Horoscope Includes */}
      <section aria-labelledby="includes-heading">
        <div className="max-w-xl mb-8">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-primary-deep uppercase mb-2">
            REPORT OVERVIEW
          </p>
          <h2
            id="includes-heading"
            className="font-editorial text-[28px] sm:text-[34px] leading-tight text-foreground"
          >
            {t.home.includesTitle}
          </h2>
          <p className="text-[15px] text-muted mt-2 leading-relaxed">
            {t.home.includesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {INCLUDED_ITEMS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-[16px] border border-border bg-white p-5 transition-colors hover:border-champagne"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-peach-soft border border-champagne-soft text-primary mb-3.5">
                <Icon className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="font-editorial text-[19px] text-foreground leading-snug">
                {title}
              </h3>
              <p className="text-[13.5px] text-muted mt-1.5 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        aria-labelledby="how-heading"
        className="rounded-[20px] border border-border bg-peach-soft/45 p-6 sm:p-10"
      >
        <div className="max-w-xl mb-8">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-primary-deep uppercase mb-2">
            SIMPLE JOURNEY
          </p>
          <h2
            id="how-heading"
            className="font-editorial text-[28px] sm:text-[34px] leading-tight text-foreground"
          >
            {t.home.howTitle}
          </h2>
          <p className="text-[15px] text-muted mt-2 leading-relaxed">
            {t.home.howSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {HOW_STEPS.map((item) => (
            <div key={item.step} className="relative">
              <span className="font-editorial text-[34px] text-champagne leading-none block mb-3">
                {item.step}
              </span>
              <h3 className="font-editorial text-[20px] text-foreground leading-snug">
                {item.title}
              </h3>
              <p className="text-[14px] text-muted mt-1.5 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section aria-labelledby="faq-heading" className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-primary-deep uppercase mb-2">
            QUESTIONS & ANSWERS
          </p>
          <h2
            id="faq-heading"
            className="font-editorial text-[28px] sm:text-[34px] leading-tight text-foreground"
          >
            {t.home.faqTitle}
          </h2>
        </div>

        <div className="divide-y divide-border rounded-[16px] border border-border bg-white overflow-hidden">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left min-h-[56px] hover:bg-peach-soft/30 transition-colors cursor-pointer"
                >
                  <span className="text-[15px] font-semibold text-foreground leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-muted shrink-0 transition-transform duration-150 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0.5 text-[14px] leading-relaxed text-muted">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
