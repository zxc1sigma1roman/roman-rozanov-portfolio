"use client";

import { siteConfig } from "@/config/site";
import { locales } from "@/config/translations";
import { useLocale } from "@/components/LocaleProvider";

const hrefs = ["#work", "#about", "#services", "#contact"];

export function Navbar() {
  const { locale, setLocale, copy } = useLocale();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10">
        <a href="#" className="inline-flex items-baseline gap-2.5 text-ink hover:opacity-80">
          <span className="font-serif text-xl tracking-tight sm:text-2xl">{siteConfig.name}</span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle sm:inline">Batumi</span>
        </a>
        <div className="flex items-center gap-4 sm:gap-7">
          <nav aria-label="Primary navigation" className="flex items-center gap-3 sm:gap-6">
            {copy.nav.map((label, index) => <a key={hrefs[index]} href={hrefs[index]} className="text-[11px] font-medium text-ink-muted transition-colors hover:text-ink sm:text-sm">{label}</a>)}
          </nav>
          <label className="sr-only" htmlFor="language-select">Language</label>
          <select id="language-select" value={locale} onChange={(event) => setLocale(event.target.value as typeof locale)} className="cursor-pointer rounded-md border border-border bg-surface px-2 py-1.5 font-mono text-xs text-ink focus-visible:outline-2 focus-visible:outline-accent">
            {locales.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
          </select>
        </div>
      </div>
    </header>
  );
}
