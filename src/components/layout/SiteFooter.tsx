"use client";

import React, { useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useHoroscope } from "@/lib/context/horoscope-context";
import { getMessages } from "@/lib/i18n";
import { X } from "lucide-react";

type InfoModalTopic = "about" | "privacy" | "disclaimer" | null;

export function SiteFooter() {
  const { uiLanguage } = useHoroscope();
  const t = getMessages(uiLanguage);
  const [modalTopic, setModalTopic] = useState<InfoModalTopic>(null);

  const modalContent: Record<
    Exclude<InfoModalTopic, null>,
    { title: string; paragraphs: string[] }
  > = {
    about: {
      title: "About MERU ASTRO",
      paragraphs: [
        "MERU ASTRO is a calm, modern Vedic astrology product designed to make traditional Janma Kundali reports clear, readable, and respectful.",
        "This release is Product 01 — Free Personalized Horoscope & Complete Kundali Report (frontend UI/UX blueprint). Live astronomical calculations will be powered by a dedicated Python FastAPI ephemeris engine in the next phase.",
      ],
    },
    privacy: {
      title: "Privacy Information",
      paragraphs: [
        "In this frontend prototype, any birth details or optional contact information you enter remain solely in your local browser session (memory and sessionStorage).",
        "No personal information is transmitted to external servers, sold, or placed in URL query strings. You can clear your session anytime by editing your details or closing your browser tab.",
      ],
    },
    disclaimer: {
      title: "Astrology Disclaimer",
      paragraphs: [
        "Vedic astrology (Jyotisha) is a traditional cultural and interpretive practice meant for personal reflection and education. It is not a scientifically established predictive method and should never replace medical, legal, financial, or psychological advice.",
        "Sample values shown in this frontend preview are for visual demonstration of layout and typography only, pending connection to the verified calculation engine.",
      ],
    },
  };

  return (
    <footer className="no-print border-t border-border bg-white mt-auto">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <BrandLogo size="sm" showTagline />
            <p className="text-[12px] text-muted mt-2.5">{t.brand.parent}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted">
            <button
              type="button"
              onClick={() => setModalTopic("about")}
              className="hover:text-foreground transition-colors cursor-pointer min-h-[36px]"
            >
              {t.footer.about}
            </button>
            <button
              type="button"
              onClick={() => setModalTopic("privacy")}
              className="hover:text-foreground transition-colors cursor-pointer min-h-[36px]"
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => setModalTopic("disclaimer")}
              className="hover:text-foreground transition-colors cursor-pointer min-h-[36px]"
            >
              {t.footer.disclaimer}
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-muted">
          <span>
            © 2026 MERU ASTRO · {t.brand.parent}
          </span>
          {process.env.NODE_ENV !== "production" && (
            <span>
              Frontend Prototype · Demonstration report data clearly labeled
            </span>
          )}
        </div>
      </div>

      {modalTopic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/35 backdrop-blur-[2px] p-4"
          onClick={() => setModalTopic(null)}
        >
          <div
            className="w-full max-w-md rounded-[18px] border border-border bg-white p-6"
            style={{ boxShadow: "var(--shadow-dropdown)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                id="footer-modal-title"
                className="font-editorial text-[24px] text-foreground leading-tight"
              >
                {modalContent[modalTopic].title}
              </h3>
              <button
                type="button"
                onClick={() => setModalTopic(null)}
                aria-label="Close dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted hover:text-foreground hover:bg-peach-soft/50 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-muted">
              {modalContent[modalTopic].paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setModalTopic(null)}
                className="inline-flex items-center justify-center rounded-[10px] border border-border bg-background px-4 h-[40px] text-[13px] font-medium text-foreground hover:border-primary hover:text-primary-deep transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
