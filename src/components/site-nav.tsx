import { cn } from "@/lib/utils";

const links = [
  { href: "#home", label: "Home", className: "" },
  { href: "#home", label: "The Summit", className: "hidden min-[400px]:inline" },
  { href: "#register", label: "Contact", className: "hidden sm:inline" },
] as const;

/** Cream + coffee bar — MUN diplomatic palette */
export function SiteNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-[#c4b5a0]/60 bg-[#f3ebe1] shadow-[0_4px_18px_rgba(61,42,28,0.08)]">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-12 w-full max-w-7xl items-center justify-between gap-3 px-3 md:h-16 md:gap-6 md:px-8"
      >
        <a
          href="#home"
          className="shrink-0 font-display text-base uppercase tracking-[0.14em] text-[#3d2a1c] md:text-xl"
        >
          Accord
        </a>
        <ul className="flex min-w-0 items-center gap-3 sm:gap-5 md:gap-8">
          {links.map((link) => (
            <li key={link.label} className={link.className || undefined}>
              <a
                href={link.href}
                className={cn(
                  "text-[10px] font-medium uppercase tracking-[0.18em] text-[#5c4636]/85 md:text-[11px] md:tracking-[0.22em]",
                  "transition-colors hover:text-[#3d2a1c]",
                  "focus-visible:outline-none focus-visible:text-[#3d2a1c] focus-visible:underline focus-visible:underline-offset-4",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="shrink-0">
            <a
              href="#register"
              className={cn(
                "inline-flex items-center rounded-full bg-[#3d2a1c] px-3 py-1.5 md:px-4",
                "text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f3ebe1] md:text-[11px] md:tracking-[0.18em]",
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
