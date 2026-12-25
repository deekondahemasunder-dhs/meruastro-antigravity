"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { useHoroscope } from "@/lib/context/horoscope-context";
import { getMessages } from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const { uiLanguage, setUiLanguage } = useHoroscope();
  const t = getMessages(uiLanguage);

  return (
    <header className="no-print sticky top-0 z-40 w-full bg-surface border-b border-border">
      <div className="mx-auto flex h-[60px] md:h-[68px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center focus-visible:outline-primary rounded-md shrink-0"
          aria-label="meruastro home"
        >
          <span className="md:hidden">
            <BrandLogo size="sm" />
          </span>
          <span className="hidden md:inline-flex">
            <BrandLogo size="md" />
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          <Link
            href="/"
            className={`text-[14px] font-medium transition-colors ${
              pathname === "/"
                ? "text-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            {t.nav.home}
          </Link>
          <Link
            href="/#horoscope-form"
            className={`text-[14px] font-medium transition-colors ${
              pathname === "/"
                ? "text-primary-deep font-semibold"
                : "text-muted hover:text-primary-deep"
            }`}
          >
            {t.nav.freeHoroscope}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSelector
            value={uiLanguage}
            onChange={setUiLanguage}
            compact
          />
        </div>
      </div>
    </header>
  );
}
