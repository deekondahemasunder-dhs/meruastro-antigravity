import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HoroscopeHero } from "@/components/layout/HoroscopeHero";
import { HomeSections } from "@/components/layout/HomeSections";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <HoroscopeHero />
        <HomeSections />
      </main>
      <SiteFooter />
    </div>
  );
}
