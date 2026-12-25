import type { Metadata } from "next";
import { HoroscopeProvider } from "@/lib/context/horoscope-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "meruastro — Free Personalized Horoscope & Janma Kundali",
  description:
    "Discover your cosmic blueprint. Ancient Wisdom. Modern Intelligence. Explore a luxury Vedic astrology Janma Kundali report preview in English, Telugu, and Hindi.",
};

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans+Telugu:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <HoroscopeProvider>{children}</HoroscopeProvider>
      </body>
    </html>
  );
}
