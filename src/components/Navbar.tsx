import { siteConfig } from "@/config/site";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#"
          className="group inline-flex items-baseline gap-2.5 text-ink transition-opacity hover:opacity-80"
        >
          <span className="font-serif text-xl tracking-tight sm:text-2xl">
            {siteConfig.name}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle sm:inline">
            Batumi
          </span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-5 sm:gap-8">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide text-ink-muted transition-colors hover:text-ink sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
