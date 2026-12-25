"use client";

import React from "react";
import { useHoroscope } from "@/lib/context/horoscope-context";
import { getMessages } from "@/lib/i18n";
import { HoroscopeBirthForm } from "@/components/horoscope-form/HoroscopeBirthForm";

function CelestialArtwork() {
  return (
    <div className="relative mt-5 hidden lg:block max-w-[290px]" aria-hidden="true">
      <svg
        viewBox="0 0 380 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <circle
          cx="188"
          cy="108"
          r="94"
          stroke="#D39A6E"
          strokeOpacity="0.38"
          strokeWidth="1"
        />
        <ellipse
          cx="188"
          cy="108"
          rx="148"
          ry="48"
          transform="rotate(-16 188 108)"
          stroke="#D39A6E"
          strokeOpacity="0.58"
          strokeWidth="1.1"
        />
        <circle
          cx="188"
          cy="108"
          r="58"
          stroke="#D39A6E"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1="188"
          y1="8"
          x2="188"
          y2="202"
          stroke="#E4DDD5"
          strokeWidth="0.9"
        />
        <line
          x1="36"
          y1="108"
          x2="340"
          y2="108"
          stroke="#E4DDD5"
          strokeWidth="0.9"
        />
        <circle cx="188" cy="108" r="34" fill="#F8E0CE" fillOpacity="0.65" />
        <circle cx="188" cy="84" r="9.5" fill="#E94B29" />
        <path
          d="M134 150L188 84L242 150H134Z"
          fill="#FAF7F2"
          stroke="#282420"
          strokeOpacity="0.82"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M162 150L188 114L214 150"
          stroke="#E94B29"
          strokeOpacity="0.82"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="116"
          y1="150"
          x2="260"
          y2="150"
          stroke="#282420"
          strokeOpacity="0.7"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="312" cy="72" r="4" fill="#E94B29" />
        <circle cx="64" cy="142" r="3" fill="#D39A6E" />
        <circle cx="118" cy="44" r="2.2" fill="#D39A6E" />
        <path
          d="M84 64L85.8 69.2L91 71L85.8 72.8L84 78L82.2 72.8L77 71L82.2 69.2L84 64Z"
          fill="#D39A6E"
          fillOpacity="0.75"
        />
        <path
          d="M294 34L295.4 38L299.4 39.4L295.4 40.8L294 44.8L292.6 40.8L288.6 39.4L292.6 38L294 34Z"
          fill="#E94B29"
          fillOpacity="0.75"
        />
      </svg>
    </div>
  );
}

export function HoroscopeHero() {
  const { uiLanguage } = useHoroscope();
  const t = getMessages(uiLanguage);
  const isTelugu = uiLanguage === "te";

  return (
    <section className="hero-cosmic-bg relative overflow-hidden border-b border-border/60">
      <svg
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 sm:h-80 sm:w-80 opacity-40"
      >
        <circle cx="200" cy="200" r="150" stroke="#D39A6E" strokeWidth="1" />
        <circle
          cx="200"
          cy="200"
          r="105"
          stroke="#D39A6E"
          strokeWidth="0.9"
          strokeDasharray="4 6"
        />
        <circle cx="95" cy="252" r="3" fill="#E94B29" fillOpacity="0.5" />
      </svg>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-5 pb-7 sm:pt-7 sm:pb-9 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-9 items-start">
          {/* Left Column (~42% = 5 cols) */}
          <div className="lg:col-span-5 text-center lg:text-left lg:pt-3">
            <p className="text-[11px] sm:text-[11.5px] font-semibold tracking-[0.14em] text-primary-deep uppercase mb-2">
              {t.hero.eyebrow}
            </p>
            <h1
              className={`font-editorial tracking-[-0.02em] text-foreground ${
                isTelugu
                  ? "text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.24]"
                  : "text-[30px] sm:text-[40px] lg:text-[50px] font-medium leading-[1.08]"
              }`}
            >
              <span className="block">{t.hero.headlineLine1}</span>
              <span
                className={`block text-primary mt-0.5 ${
                  isTelugu ? "font-bold not-italic" : "italic font-normal"
                }`}
              >
                {t.hero.headlineLine2}
              </span>
            </h1>
            <p
              className={`mt-2.5 text-muted max-w-[420px] mx-auto lg:mx-0 ${
                isTelugu
                  ? "text-[14.5px] sm:text-[15.5px] leading-[1.65]"
                  : "text-[14px] sm:text-[15.5px] leading-relaxed"
              }`}
            >
              {t.hero.description}
            </p>

            <CelestialArtwork />

            <div className="hidden lg:flex items-center gap-2 mt-3 text-[12px] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
              <span>{t.hero.trustNote}</span>
            </div>
          </div>

          {/* Right Column (~58% = 7 cols) — Complete Horoscope Form */}
          <div className="lg:col-span-7 w-full">
            <HoroscopeBirthForm />
          </div>
        </div>
      </div>
    </section>
  );
}
