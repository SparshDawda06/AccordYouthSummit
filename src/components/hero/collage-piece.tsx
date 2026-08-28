"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  type MotionValue,
  useTransform,
} from "framer-motion";
import {
  COLLAGE_MODE,
  CLUSTER_TINT,
  layerZ,
  type BreakpointLayout,
  type CollageItem,
} from "./collage-data";

type Props = {
  item: CollageItem;
  layout: BreakpointLayout;
  scrollYProgress: MotionValue<number>;
  focused: boolean;
  onFocus: (id: string | null) => void;
  index: number;
};

export function CollagePiece({
  item,
  layout,
  scrollYProgress,
  focused,
  onFocus,
  index,
}: Props) {
  const reduce = useReducedMotion();
  const z = focused ? 50 : layerZ(item.layer, (index % 5) + (item.zOffset ?? 0));
  const scale = layout.scale ?? 1;

  // Keep drift small so the Paper Archive map doesn't float apart on scroll.
  const driftX = useTransform(
    scrollYProgress,
    [0, 1],
    [0, (item.depth - 0.5) * 14],
  );
  const driftY = useTransform(scrollYProgress, [0, 1], [0, item.depth * 18]);
  const driftR = useTransform(
    scrollYProgress,
    [0, 1],
    [0, (item.depth - 0.5) * 3],
  );

  return (
    <motion.button
      type="button"
      aria-label={`${item.alt}. ${item.caption}`}
      aria-expanded={focused}
      onClick={(e) => {
        e.stopPropagation();
        onFocus(focused ? null : item.id);
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-coral/80 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      style={{
        left: `${layout.x}%`,
        top: `${layout.y}%`,
        width: `${layout.w}%`,
        zIndex: z,
      }}
      initial={reduce ? false : { opacity: 0, scale: 0.88 }}
      animate={
        reduce
          ? {
              opacity: 1,
              scale: focused ? 1.1 * scale : scale,
              rotate: layout.rotate,
            }
          : {
              opacity: 1,
              scale: focused ? 1.12 * scale : scale,
              rotate: item.spin
                ? [layout.rotate, layout.rotate + 360]
                : layout.rotate,
              y: [0, -2.5, 0],
            }
      }
      transition={
        reduce
          ? { duration: 0.2 }
          : {
              opacity: { delay: index * 0.03, duration: 0.4 },
              scale: { type: "spring", stiffness: 300, damping: 24 },
              rotate: item.spin
                ? { duration: 22, repeat: Infinity, ease: "linear" }
                : { duration: 0.35 },
              y: {
                delay: item.floatDelay,
                duration: 5 + item.depth,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }
      }
    >
      <motion.span
        className="relative block w-full"
        style={
          reduce
            ? undefined
            : {
                x: driftX,
                y: driftY,
                rotate: driftR,
              }
        }
      >
        {COLLAGE_MODE === "placeholder" ? (
          <span
            className="flex aspect-square w-full flex-col items-center justify-center rounded-md border border-white/40 px-1 text-center shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
            style={{ background: CLUSTER_TINT[item.cluster] }}
          >
            <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-white/90 md:text-[10px]">
              {item.cluster}
            </span>
            <span className="mt-0.5 font-serif text-[11px] leading-tight text-white md:text-sm">
              {item.label}
            </span>
            <span className="mt-1 text-[8px] text-white/55">{item.layer}</span>
          </span>
        ) : (
          <Image
            src={item.src}
            alt=""
            width={800}
            height={800}
            className="h-auto w-full select-none pointer-events-none drop-shadow-[0_8px_18px_rgba(0,0,0,0.22)]"
            draggable={false}
            sizes="(max-width: 768px) 40vw, 18vw"
            priority={index < 6}
          />
        )}
      </motion.span>
    </motion.button>
  );
}
