"use client";

/**
 * Adapted from Skiper UI, Skiper 58 TextRoll (https://skiper-ui.com), free version, attribution required.
 * Author: @gurvinder-singh02. Changes: Arabic-safe (rolls whole words, since Arabic letters join),
 * respects reduced motion.
 */
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function TextRoll({ children, className }: { children: string; className?: string }) {
  const reduce = useReducedMotion();
  const words = children.split(" ");
  if (reduce) return <span className={className}>{children}</span>;
  return (
    <motion.span initial="initial" whileHover="hovered" whileFocus="hovered" className={cn("relative inline-block overflow-hidden align-bottom", className)}>
      <span className="block">
        {words.map((w, i) => (
          <motion.span key={i} className="inline-block whitespace-pre" variants={{ initial: { y: 0 }, hovered: { y: "-110%" } }} transition={{ ease: "easeInOut", duration: 0.3, delay: 0.05 * i }}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </span>
      <span aria-hidden className="absolute inset-0 block">
        {words.map((w, i) => (
          <motion.span key={i} className="inline-block whitespace-pre" variants={{ initial: { y: "110%" }, hovered: { y: 0 } }} transition={{ ease: "easeInOut", duration: 0.3, delay: 0.05 * i }}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </span>
    </motion.span>
  );
}
