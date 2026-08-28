"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  AnimatePresence,
} from "framer-motion";
import {
  COLLAGE_ITEMS,
  COLLAGE_MODE,
  type BreakpointLayout,
  type CollageItem,
} from "./collage-data";
import { CollagePiece } from "./collage-piece";

type Bp = "mobile" | "tablet" | "desktop";

function useBreakpoint(): Bp {
  const [bp, setBp] = useState<Bp>("mobile");
  useEffect(() => {
    const tablet = window.matchMedia("(min-width: 768px)");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      if (desktop.matches) setBp("desktop");
      else if (tablet.matches) setBp("tablet");
      else setBp("mobile");
    };
    update();
    tablet.addEventListener("change", update);
    desktop.addEventListener("change", update);
    return () => {
      tablet.removeEventListener("change", update);
      desktop.removeEventListener("change", update);
    };
  }, []);
  return bp;
}

function layoutFor(item: CollageItem, bp: Bp): BreakpointLayout {
  if (bp === "desktop") return item.desktop;
  if (bp === "tablet") return item.tablet;
  return item.mobile;
}

export function CollageHero() {
  const stageRef = useRef<HTMLElement>(null);
  const bp = useBreakpoint();
  const reduce = useReducedMotion();
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  const focused = COLLAGE_ITEMS.find((p) => p.id === focusedId) ?? null;
  const visible = COLLAGE_ITEMS.filter((item) => !layoutFor(item, bp).hidden);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFocusedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      ref={stageRef}
      id="home"
      className="relative min-h-dvh w-full overflow-hidden bg-white text-neutral-900"
      onClick={(e) => {
        if (e.target === e.currentTarget) setFocusedId(null);
      }}
    >
      {/* Coral string + dual bows — Paper Archive upper third */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-12 z-[36] h-24 w-full opacity-90 md:top-10 md:h-28"
        viewBox="0 0 1200 140"
        fill="none"
        aria-hidden
      >
        <path
          d="M220 62 C 340 18, 420 96, 520 48 S 680 20, 780 58 S 940 100, 1120 42"
          stroke="#e07a5f"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M510 40 c 12 -22 36 -20 34 5 c -2 18 -18 22 -34 7"
          stroke="#e07a5f"
          strokeWidth="2.3"
          fill="none"
        />
        <path
          d="M860 46 c 12 -20 34 -18 32 5 c -2 16 -16 20 -32 7"
          stroke="#e07a5f"
          strokeWidth="2.3"
          fill="none"
        />
      </svg>

      {/* Title — condensed lockup; smaller on phone so Youth Summit fits */}
      <div className="pointer-events-none absolute inset-0 z-[42] flex items-center justify-center px-3 pt-10 md:px-6 md:pt-0">
        <h1 className="font-display scale-y-[1.15] text-center text-[clamp(2.75rem,13vw,10rem)] uppercase leading-[0.82] tracking-[0.02em] text-neutral-900 drop-shadow-[0_1px_0_rgba(255,255,255,0.85)] md:scale-y-[1.2] md:text-[clamp(4.2rem,14vw,10rem)]">
          <span className="block">Accord</span>
          <span className="block whitespace-nowrap">
            Youth&nbsp;Summit
          </span>
        </h1>
      </div>

      {visible.map((item, index) => (
        <CollagePiece
          key={item.id}
          item={item}
          layout={layoutFor(item, bp)}
          scrollYProgress={scrollYProgress}
          focused={focusedId === item.id}
          onFocus={setFocusedId}
          index={index}
        />
      ))}

      <AnimatePresence>
        {focused && (
          <>
            <motion.button
              key="dismiss"
              type="button"
              aria-label="Dismiss caption"
              className="absolute inset-0 z-[55] cursor-default bg-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFocusedId(null)}
            />
            <motion.div
              key={focused.id}
              role="status"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              className="pointer-events-none absolute inset-x-4 bottom-6 z-[60] mx-auto max-w-md md:inset-x-auto md:bottom-10 md:left-1/2 md:-translate-x-1/2"
            >
              <div className="rounded-2xl border border-white/15 bg-black/85 px-4 py-3 text-center shadow-xl backdrop-blur-md">
                <p className="font-serif text-base text-white md:text-lg">
                  {focused.caption}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-coral/90">
                  Tap again to close · Keep exploring
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {COLLAGE_MODE === "placeholder" && (
        <p className="pointer-events-none absolute bottom-3 left-0 right-0 z-[8] text-center text-[10px] uppercase tracking-[0.22em] text-neutral-400">
          Placeholder composition · {bp} · {visible.length} pieces
        </p>
      )}
      {COLLAGE_MODE === "image" && (
        <p className="pointer-events-none absolute bottom-3 left-0 right-0 z-[8] text-center text-[10px] uppercase tracking-[0.25em] text-neutral-400 md:hidden">
          Tap a piece
        </p>
      )}
    </section>
  );
}
