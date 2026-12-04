"use client";

/**
 * Adapted from Skiper UI, Skiper 16 StickyCard_001 (https://skiper-ui.com), free version, attribution required.
 * Author: @gurvinder-singh02. Changes: cards hold content, sized for the page, no Lenis, reduced motion respected.
 */
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";

function StickyCard({ i, total, progress, children }: { i: number; total: number; progress: MotionValue<number>; children: ReactNode }) {
  const target = Math.max(0.6, 1 - (total - i - 1) * 0.05);
  const scale = useTransform(progress, [i / total, 1], [1, target]);
  return (
    <div className="sticky top-24 flex h-[78vh] items-start justify-center pt-6 sm:top-20">
      <motion.div style={{ scale, top: `${i * 22}px` }} className="relative w-full origin-top">
        {children}
      </motion.div>
    </div>
  );
}

export function StickyCards({ cards }: { cards: ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  if (reduce) return <div className="grid gap-6">{cards}</div>;
  return (
    <div ref={ref} className="relative">
      {cards.map((c, i) => (
        <StickyCard key={i} i={i} total={cards.length} progress={scrollYProgress}>
          {c}
        </StickyCard>
      ))}
    </div>
  );
}
