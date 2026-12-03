import Image from "next/image";
import { siteConfig } from "@/config/site";

interface PortraitFrameProps {
  src: string | null;
  alt: string;
  variant: "hero" | "about";
  priority?: boolean;
}

export function PortraitFrame({
  src,
  alt,
  variant,
  priority = false,
}: PortraitFrameProps) {
  const isHero = variant === "hero";

  return (
    <div className="relative group">
      {/* Subtle offset decorative border frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-2xl border border-ink/12 transition-transform duration-500 ease-out ${
          isHero
            ? "translate-x-3 translate-y-3 group-hover:translate-x-2 group-hover:translate-y-2"
            : "-translate-x-2.5 translate-y-2.5 group-hover:-translate-x-1.5 group-hover:translate-y-1.5"
        }`}
      />

      <div
        className={`relative overflow-hidden rounded-2xl border border-border-strong bg-surface ${
          isHero ? "aspect-[4/5]" : "aspect-[4/4.6]"
        }`}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={
              isHero
                ? "(max-width: 1024px) 100vw, 44vw"
                : "(max-width: 1024px) 100vw, 38vw"
            }
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          /* Editorial studio portrait composition when personal photo is not yet configured */
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EFEAE0] via-[#E5DED0] to-[#DDD4C4] p-6 sm:p-8">
            {/* Soft warm architectural glow & hairline grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/12 blur-3xl transition-transform duration-700 group-hover:scale-110"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-ink/6 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-5 rounded-xl border border-ink/8"
            />

            {/* Top metadata */}
            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-ink-muted">
              <span>{isHero ? "00 / Portrait" : "Studio / Batumi"}</span>
              <span>{siteConfig.coordinates}</span>
            </div>

            {/* Center editorial monogram & minimalist frame */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6 text-center">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-ink/15 bg-surface-elevated/70 shadow-sm backdrop-blur-xs transition-transform duration-500 group-hover:scale-105 sm:h-32 sm:w-32">
                <span className="font-serif text-5xl italic tracking-tight text-ink sm:text-6xl">
                  {siteConfig.monogram}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-accent"
                />
              </div>

              <p className="mt-5 font-serif text-2xl tracking-tight text-ink sm:text-[26px]">
                {siteConfig.name}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ink-muted">
                {siteConfig.role}
              </p>
            </div>

            {/* Bottom caption */}
            <div className="relative z-10 flex items-center justify-between border-t border-ink/10 pt-3.5 text-[11px] font-mono text-ink-muted">
              <span>{siteConfig.location}</span>
              <span className="text-ink-subtle">
                {isHero ? "roman-hero.jpg" : "roman-about.jpg"}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
