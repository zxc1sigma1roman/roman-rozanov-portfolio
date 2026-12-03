"use client";

import { Navbar } from "@/components/Navbar";
import { PortraitFrame } from "@/components/PortraitFrame";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { CurrentYear } from "@/components/CurrentYear";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/components/LocaleProvider";

export default function Home() {
  const { copy } = useLocale();
  const services = siteConfig.services.map((service, index) => ({
    ...service,
    title: copy.services[index][0],
    summary: copy.services[index][1],
  }));
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden border-b border-border">
          <div
            aria-hidden="true"
            className="paper-grain pointer-events-none absolute inset-0 opacity-60"
          />
          <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-10 lg:pb-28 lg:pt-20">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-7">
                <div className="animate-fade-up flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-elevated/90 px-3.5 py-1.5 text-xs font-medium text-ink">
                    <span
                      aria-hidden="true"
                      className="relative flex h-2 w-2"
                    >
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-online)] opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--status-online)]" />
                    </span>
                    {copy.availability}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
                    {siteConfig.name}
                  </span>
                </div>

                <h1
                  style={{ animationDelay: "90ms" }}
                  className="animate-fade-up mt-7 font-serif text-[2.75rem] leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]"
                >
                  {copy.headline}
                  <span className="italic text-accent">
                    {copy.emphasis}
                  </span>
                </h1>

                <p
                  style={{ animationDelay: "180ms" }}
                  className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
                >
                  {copy.intro}
                </p>

                <div
                  style={{ animationDelay: "260ms" }}
                  className="animate-fade-up mt-9 flex flex-wrap items-center gap-3.5"
                >
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-surface-elevated transition-all duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>{copy.workCta}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-3.5 w-3.5"
                    >
                      <path
                        d="M8 3.5V12.5M8 12.5L4 8.5M8 12.5L12 8.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center rounded-full border border-border-strong bg-surface-elevated/70 px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-surface"
                  >
                    {copy.contactCta}
                  </a>
                </div>

                {/* Subtle editorial meta strip */}
                <div
                  style={{ animationDelay: "340ms" }}
                  className="animate-fade-up mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-border pt-5 text-xs font-mono uppercase tracking-[0.14em] text-ink-subtle"
                >
                  <span>{copy.footerRole}</span>
                  <span>{siteConfig.location}</span>
                </div>
              </div>

              {/* Right Large Personal Visual */}
              <div
                style={{ animationDelay: "140ms" }}
                className="animate-fade-up lg:col-span-5"
              >
                <div className="mx-auto max-w-md lg:max-w-none">
                  <PortraitFrame
                    src={siteConfig.photos.hero}
                    alt={`${siteConfig.name} — ${siteConfig.role}`}
                    variant="hero"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Selected Work */}
        <section id="work" className="scroll-mt-16 border-b border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                    {copy.workEyebrow}
                  </span>
                  <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                    {copy.workTitle}
                  </h2>
                </div>
                <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
                  {copy.workNote}
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:gap-10">
              {siteConfig.projects.map((project, idx) => (
                <Reveal key={project.id} delayMs={idx * 100}>
                  <ProjectCard project={project} index={idx} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. About Me */}
        <section id="about" className="scroll-mt-16 border-b border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="order-2 lg:order-1 lg:col-span-5">
                <div className="mx-auto max-w-sm lg:max-w-none">
                  <PortraitFrame
                    src={siteConfig.photos.about}
                    alt={`${siteConfig.name} in ${siteConfig.location}`}
                    variant="about"
                  />
                </div>
              </Reveal>

              <Reveal delayMs={100} className="order-1 lg:order-2 lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                  {copy.aboutEyebrow}
                </span>
                <h2 className="mt-4 font-serif text-3xl leading-[1.2] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                  {copy.about}
                </h2>
                <div className="mt-8 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.14em] text-ink-subtle">
                  <span className="h-px w-8 bg-border-strong" />
                  <span>{siteConfig.location}</span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 4. Services */}
        <section id="services" className="scroll-mt-16 border-b border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                    {copy.servicesEyebrow}
                  </span>
                  <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                    {copy.servicesTitle}
                  </h2>
                </div>

                <div className="lg:col-span-8">
                  <ul className="divide-y divide-border border-y border-border">
                    {services.map((service) => (
                      <li
                        key={service.number}
                        className="group flex flex-col gap-2 py-7 transition-colors duration-200 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-mono text-xs text-ink-subtle transition-colors group-hover:text-accent">
                            {service.number}
                          </span>
                          <h3 className="font-serif text-2xl tracking-tight text-ink transition-transform duration-200 group-hover:translate-x-1 sm:text-3xl">
                            {service.title}
                          </h3>
                        </div>
                        <p className="max-w-sm pl-8 text-sm leading-relaxed text-ink-muted sm:pl-0">
                          {service.summary}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. Contact Section */}
        <section id="contact" className="scroll-mt-16 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl bg-ink px-7 py-14 text-surface-elevated sm:px-12 sm:py-20 lg:px-16">
                {/* Subtle accent glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
                />

                <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
                  <div className="max-w-xl">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#E6B89C]">
                      {copy.contactEyebrow}
                    </span>
                    <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                      {copy.contactTitle}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-surface-elevated/75 sm:text-lg">
                      {copy.contactText}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-3 lg:items-end">
                    <a
                      href={siteConfig.contact.telegram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-sm font-medium text-surface-elevated transition-all duration-200 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-elevated sm:text-base"
                    >
                      {/* Telegram paper plane icon */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        <path
                          d="M21 4.5L3.6 11.3C2.9 11.6 2.9 12.6 3.6 12.9L8.1 14.5L17.2 8.2C17.5 8 17.8 8.4 17.5 8.7L10.3 15.5L10.1 19.6C10.1 20.1 10.7 20.4 11.1 20L13.7 17.5L17.9 20.6C18.5 21 19.3 20.7 19.5 20L22 5.4C22.1 4.7 21.6 4.2 21 4.5Z"
                          fill="currentColor"
                        />
                      </svg>
                      <span>{copy.telegram} · {siteConfig.contact.telegram.handle}</span>
                    </a>
                    <span className="font-mono text-xs text-surface-elevated/55">
                      {copy.telegram}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 6. Footer */}
      <footer className="border-t border-border bg-bg py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 text-sm text-ink-muted sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
            <span className="font-serif text-lg text-ink">{siteConfig.name}</span>
            <span className="hidden text-ink-subtle sm:inline">·</span>
            <span>{copy.footerRole}</span>
            <span className="hidden text-ink-subtle sm:inline">·</span>
            <span>{siteConfig.location}</span>
          </div>

          <p className="font-mono text-xs text-ink-subtle">
            © <CurrentYear /> {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
