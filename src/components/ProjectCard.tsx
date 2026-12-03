"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProjectItem } from "@/config/site";
import { siteConfig } from "@/config/site";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

function FreduccioComposition() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#211B18] p-5 text-[#F6F0E6] sm:p-7">
      {/* Subtle warm radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#C25934]/25 blur-3xl transition-transform duration-700 group-hover:scale-125"
      />

      {/* Mock site top bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#F6F0E6]/12 pb-3 text-[10px] font-mono uppercase tracking-[0.18em] text-[#F6F0E6]/65">
        <span>Freduccio · Batumi</span>
        <span>Menu · Hours · Visit</span>
      </div>

      {/* Center hero mockup */}
      <div className="relative z-10 my-auto grid grid-cols-12 items-center gap-4 py-4">
        <div className="col-span-7 space-y-2.5">
          <span className="inline-block rounded-full border border-[#F6F0E6]/20 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] text-[#E6B89C]">
            Breakfast Cafe
          </span>
          <p className="font-serif text-3xl leading-[0.98] tracking-tight text-[#FAF6EE] sm:text-4xl">
            Slow mornings,
            <span className="block italic text-[#E6B89C]">warm brioche.</span>
          </p>
          <div className="flex items-center gap-2 pt-1">
            <span className="inline-flex h-6 items-center rounded-full bg-[#F6F0E6] px-3 text-[10px] font-medium text-[#211B18]">
              Explore menu
            </span>
            <span className="inline-flex h-6 items-center rounded-full border border-[#F6F0E6]/25 px-3 text-[10px] text-[#F6F0E6]/80">
              Location
            </span>
          </div>
        </div>

        {/* Minimalist arch frame illustration */}
        <div className="col-span-5 flex justify-end">
          <div className="flex aspect-[3/4] w-full max-w-[132px] flex-col items-center justify-between rounded-t-full rounded-b-lg border border-[#F6F0E6]/18 bg-gradient-to-b from-[#332924] to-[#261E1A] p-3 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="mt-2 h-8 w-8 rounded-full border border-[#E6B89C]/40 bg-[#C25934]/25" />
            <div className="w-full space-y-1.5 pb-1">
              <div className="h-1 w-3/4 rounded-full bg-[#F6F0E6]/25" />
              <div className="h-1 w-1/2 rounded-full bg-[#F6F0E6]/15" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom UI strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#F6F0E6]/10 pt-3 text-[10px] font-mono text-[#F6F0E6]/50">
        <span>08:00 — 16:00 Daily</span>
        <span>Concept Preview</span>
      </div>
    </div>
  );
}

function SakheliComposition() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1D1214] p-5 text-[#F5EFE6] sm:p-7">
      {/* Subtle burgundy/terracotta glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#B5543A]/28 blur-3xl transition-transform duration-700 group-hover:scale-125"
      />

      {/* Mock site top bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#F5EFE6]/12 pb-3 text-[10px] font-mono uppercase tracking-[0.18em] text-[#F5EFE6]/65">
        <span>SAKHELI. · Tbilisi</span>
        <span>Story · Menu · Reserve</span>
      </div>

      {/* Center editorial hero mockup */}
      <div className="relative z-10 my-auto grid grid-cols-12 items-center gap-4 py-4">
        <div className="col-span-8 space-y-2.5">
          <span className="inline-block rounded-full border border-[#F5EFE6]/20 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] text-[#DF9B82]">
            Contemporary Georgian
          </span>
          <p className="font-serif text-3xl leading-[0.98] tracking-tight text-[#FAF5EE] sm:text-4xl">
            A new perspective on
            <span className="block italic text-[#DF9B82]">Georgian taste.</span>
          </p>
          <div className="flex items-center gap-2 pt-1">
            <span className="inline-flex h-6 items-center rounded-full bg-[#F5EFE6] px-3 text-[10px] font-medium text-[#1D1214]">
              Reserve a table
            </span>
            <span className="inline-flex h-6 items-center rounded-full border border-[#F5EFE6]/25 px-3 text-[10px] text-[#F5EFE6]/80">
              Explore menu
            </span>
          </div>
        </div>

        {/* Minimalist wine/plate card */}
        <div className="col-span-4 flex justify-end">
          <div className="flex aspect-[3/4] w-full max-w-[118px] flex-col items-center justify-between rounded-xl border border-[#F5EFE6]/15 bg-gradient-to-b from-[#2B1B1E] to-[#1A1012] p-3 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="mt-2 h-8 w-8 rounded-full border border-[#DF9B82]/45 bg-[#B5543A]/25" />
            <div className="w-full space-y-1.5 pb-1">
              <div className="h-1 w-3/4 rounded-full bg-[#F5EFE6]/25" />
              <div className="h-1 w-1/2 rounded-full bg-[#F5EFE6]/15" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom UI strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#F5EFE6]/10 pt-3 text-[10px] font-mono text-[#F5EFE6]/50">
        <span>41°43′ N 44°48′ E</span>
        <span>Concept Preview</span>
      </div>
    </div>
  );
}

function MaraniComposition() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#E9E3D4] p-5 text-[#24352A] sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-20 h-72 w-72 rounded-full bg-[#B58655]/25 blur-3xl transition-transform duration-700 group-hover:scale-110"
      />
      <div className="relative z-10 flex items-center justify-between border-b border-[#24352A]/15 pb-3 text-[10px] font-mono uppercase tracking-[0.18em] text-[#24352A]/65">
        <span>Shervashidze · Adjara</span>
        <span>Wines · Marani · Nalia</span>
      </div>

      <div className="relative z-10 my-auto grid grid-cols-12 items-center gap-4 py-5 sm:gap-8">
        <div className="col-span-7 space-y-3">
          <span className="inline-block rounded-full border border-[#3D6349]/30 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#3D6349]">
            Family winery · Keda
          </span>
          <p className="font-serif text-3xl leading-[0.98] tracking-tight text-[#24352A] sm:text-5xl">
            Mountain wines,
            <span className="block italic text-[#8B4A3D]">made to be shared.</span>
          </p>
          <p className="max-w-md text-xs leading-relaxed text-[#24352A]/70 sm:text-sm">
            Chkhaveri, qvevri, and a generous Adjarian table among the vineyards.
          </p>
          <div className="flex items-center gap-2 pt-1">
            <span className="inline-flex h-7 items-center rounded-full bg-[#3D6349] px-3.5 text-[10px] font-medium text-[#F7F3EA]">
              Discover the winery
            </span>
            <span className="inline-flex h-7 items-center rounded-full border border-[#24352A]/20 px-3.5 text-[10px] text-[#24352A]/75">
              38 km from Batumi
            </span>
          </div>
        </div>

        <div className="col-span-5 flex justify-end">
          <div className="relative flex aspect-[4/5] w-full max-w-[190px] flex-col justify-between overflow-hidden rounded-[48%_48%_14px_14px] border border-[#24352A]/15 bg-gradient-to-b from-[#AFC0A5] via-[#788E70] to-[#425B47] p-3 shadow-lg shadow-[#24352A]/10 transition-transform duration-500 group-hover:-translate-y-1 sm:p-5">
            <div aria-hidden="true" className="absolute inset-0 opacity-40">
              <div className="absolute left-1/2 top-0 h-1/2 w-1/2 -translate-x-1/2 rounded-full bg-[#E9D8A8]/70 blur-2xl" />
              <div className="absolute bottom-0 left-[-20%] h-2/3 w-[140%] rotate-[-12deg] border-t border-[#E9E3D4]/55" />
              <div className="absolute bottom-[-12%] left-[-15%] h-2/3 w-[140%] rotate-[9deg] border-t border-[#E9E3D4]/45" />
            </div>
            <span className="relative text-[9px] font-mono uppercase tracking-[0.18em] text-white/85">41°35′ N · Keda</span>
            <div className="relative rounded-lg border border-white/25 bg-[#24352A]/35 p-3 text-[#F7F3EA] backdrop-blur-sm">
              <span className="block font-serif text-lg leading-tight sm:text-xl">From our<br />mountain cellar</span>
              <span className="mt-2 block text-[9px] uppercase tracking-[0.15em] text-white/70">Small batch · family made</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#24352A]/15 pt-3 text-[10px] font-mono text-[#24352A]/55">
        <span>Family wine · Adjarian table · Nalia cottages</span>
        <span>Visit Keda, Adjara</span>
      </div>
    </div>
  );
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [showPendingNote, setShowPendingNote] = useState(false);
  const hasLiveUrl = Boolean(project.url && project.url.trim().length > 0);
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <article className="group flex flex-col rounded-2xl border border-border bg-surface-elevated p-4 transition-all duration-300 hover:border-border-strong hover:shadow-[0_20px_50px_-24px_rgba(23,22,20,0.16)] sm:p-6">
      {/* Browser-framed visual preview */}
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        {/* Minimal browser chrome */}
        <div className="flex items-center justify-between border-b border-border bg-surface-elevated/90 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-ink/15" />
            <span className="h-2 w-2 rounded-full bg-ink/15" />
            <span className="h-2 w-2 rounded-full bg-ink/15" />
          </div>
          <span className="truncate font-mono text-[11px] text-ink-subtle">
            {project.domainLabel}
          </span>
          <span className="font-mono text-[10px] text-ink-subtle">
            {indexLabel}
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden">
          {project.previewImage ? (
            <Image
              src={project.previewImage}
              alt={`${project.name} website preview`}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          ) : project.previewTheme === "freduccio" ? (
            <FreduccioComposition />
          ) : project.previewTheme === "sakheli" ? (
            <SakheliComposition />
          ) : (
            <MaraniComposition />
          )}
        </div>
      </div>

      {/* Card content */}
      <div className="flex flex-1 flex-col justify-between pt-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {project.category}
            </span>
          </div>

          <h3 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            {project.name}
          </h3>

          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            {project.description}
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start gap-2.5 border-t border-border pt-5">
          {hasLiveUrl ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-surface-elevated transition-all duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Visit website</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path
                  d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setShowPendingNote((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-border-strong bg-transparent px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>Visit website</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5"
                >
                  <path
                    d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              {showPendingNote && (
                <p className="text-xs leading-relaxed text-ink-muted">
                  Public link is being finalized. Message{" "}
                  <a
                    href={siteConfig.contact.telegram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent underline underline-offset-4"
                  >
                    {siteConfig.contact.telegram.handle}
                  </a>{" "}
                  on Telegram for a live preview.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
