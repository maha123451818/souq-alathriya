"use client";

/**
 * Adapted from Skiper UI, Skiper 52 HoverExpand_001 (https://skiper-ui.com), free version, attribution required.
 * Author: @gurvinder-singh02. Changes: panels hold service content, keyboard focus expands too, stacks on mobile.
 */
import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export type ExpandItem = { id: string; title: string; body: string; href: string; bg: string; fg: string };

export function HoverExpand({ items }: { items: ExpandItem[] }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="hidden h-[26rem] w-full gap-2 lg:flex">
        {items.map((it, i) => {
          const on = active === i;
          return (
            <motion.div
              key={it.id}
              className="relative overflow-hidden rounded-[1.75rem]"
              style={{ background: it.bg, color: it.fg }}
              animate={{ flexGrow: on ? 6 : 1 }}
              initial={false}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              onHoverStart={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <Link href={it.href} className="absolute inset-0 flex flex-col justify-between p-6 outline-none">
                <span className={`font-[family-name:var(--font-display)] font-extrabold leading-tight transition-all ${on ? "text-4xl" : "text-lg [writing-mode:vertical-rl]"}`}>{it.title}</span>
                {on && (
                  <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="max-w-sm text-lg leading-relaxed opacity-85">
                    {it.body}
                  </motion.span>
                )}
              </Link>
            </motion.div>
          );
        })}
      </div>
      <ul className="grid gap-2 lg:hidden">
        {items.map((it) => (
          <li key={it.id}>
            <Link href={it.href} className="block rounded-3xl p-6" style={{ background: it.bg, color: it.fg }}>
              <span className="block font-[family-name:var(--font-display)] text-2xl font-extrabold">{it.title}</span>
              <span className="mt-2 block opacity-85">{it.body}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
