"use client";

import Image from "next/image";
import type { ProjectItem } from "@/config/site";
import { useLocale } from "@/components/LocaleProvider";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { copy } = useLocale();
  const indexLabel = String(index + 1).padStart(2, "0");
  const projectCopy = copy.descriptions[index];

  return (
    <article className="group grid overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-border-strong lg:grid-cols-[1.25fr_0.75fr]">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${copy.viewProject}: ${project.name}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#242521] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent lg:aspect-auto lg:min-h-[360px]"
      >
        {project.previewImage ? (
          <Image
            src={project.previewImage}
            alt={`${project.name} website preview`}
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        ) : (
          <div className="absolute inset-0 flex items-end bg-[#242521] p-8 font-serif text-3xl text-ink-muted">
            {project.name}
          </div>
        )}
        <span className="absolute left-5 top-5 font-mono text-xs tracking-[0.14em] text-white/75 drop-shadow">
          {indexLabel} / 03
        </span>
      </a>

      <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
        <div>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            <span className="h-px w-7 bg-accent/70" />
            {copy.categories[index]}
          </div>
          <h3 className="mt-5 font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            {projectCopy}
          </p>
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex w-fit items-center gap-3 border-b border-border-strong pb-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {copy.viewProject}
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
            <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </article>
  );
}
