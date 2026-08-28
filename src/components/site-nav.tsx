import { cn } from "@/lib/utils";

const links = [
  { href: "#home", label: "Home", align: "justify-self-start" },
  { href: "#home", label: "The Summit", align: "justify-self-center" },
  { href: "#register", label: "Register", align: "justify-self-center" },
  { href: "#register", label: "Contact", align: "justify-self-end" },
] as const;

/** Paper Archive nav — thin caps, full-bleed 4-up, no bar */
export function SiteNav() {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary"
        className="pointer-events-auto mx-auto grid w-full max-w-[1400px] grid-cols-4 items-center px-6 py-6 md:px-12 md:py-8 lg:px-16"
      >
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={cn(
              link.align,
              "text-[11px] font-medium uppercase tracking-[0.34em] text-neutral-800",
              "transition-colors duration-200 hover:text-black",
              "underline-offset-[6px] decoration-coral/80 hover:underline",
              "focus-visible:outline-none focus-visible:underline",
            )}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
