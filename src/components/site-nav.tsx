import { cn } from "@/lib/utils";

const links = [
  { href: "#home", label: "Home" },
  { href: "#home", label: "The Summit" },
  { href: "#register", label: "Contact" },
] as const;

/** Cream + coffee bar — MUN diplomatic palette */
export function SiteNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-[#c4b5a0]/60 bg-[#f3ebe1] shadow-[0_4px_18px_rgba(61,42,28,0.08)]">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-6 px-4 md:h-16 md:px-8"
      >
        <a
          href="#home"
          className="shrink-0 font-display text-lg uppercase tracking-[0.14em] text-[#3d2a1c] md:text-xl"
        >
          Accord
        </a>
        <ul className="flex items-center gap-4 sm:gap-6 md:gap-8">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={cn(
                  "text-[11px] font-medium uppercase tracking-[0.22em] text-[#5c4636]/85",
                  "transition-colors hover:text-[#3d2a1c]",
                  "focus-visible:outline-none focus-visible:text-[#3d2a1c] focus-visible:underline focus-visible:underline-offset-4",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#register"
              className={cn(
                "inline-flex items-center rounded-full bg-[#3d2a1c] px-4 py-1.5",
                "text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3ebe1]",
                "shadow-sm transition-transform hover:scale-[1.03] hover:bg-[#2a1c13]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d2a1c]/40",
              )}
            >
              Register
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
