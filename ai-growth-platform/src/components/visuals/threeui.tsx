"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentType } from "react";
import "@designcodeio/threeui/style.css";
import { cn } from "@/lib/utils";

/**
 * ThreeUI components used on the site (only ones that need no CDN scripts). Only self-contained components are used
 * (no third-party CDN or remote images at runtime). Each one mounts only when
 * it scrolls near the viewport, and shows a soft gradient until then.
 */
const loaders = {
  orbital: () => import("@designcodeio/threeui/components/OrbitalSphereBackground").then((m) => m.OrbitalSphereBackground),
  bell: () => import("@designcodeio/threeui/components/BellFieldBackground").then((m) => m.BellFieldBackground),
  arc: () => import("@designcodeio/threeui/components/PredictiveArcCanvas").then((m) => m.PredictiveArcCanvas),
  liquid: () => import("@designcodeio/threeui/components/LiquidFormBackground").then((m) => m.LiquidFormBackground),
  ribbon: () => import("@designcodeio/threeui/components/RibbonFieldBackground").then((m) => m.RibbonFieldBackground),
  stream: () => import("@designcodeio/threeui/components/StreamConvergenceBackground").then((m) => m.StreamConvergenceBackground),
  globe: () => import("@designcodeio/threeui/components/GlobeCollection").then((m) => m.GlobeCollection),
} as const;

export type ThreeUIKind = keyof typeof loaders;

// Brand tuning per component: night indigo with warm saffron light.
const presets: Record<ThreeUIKind, Record<string, unknown>> = {
  orbital: { hue: 40, scale: 1.05 },
  bell: { hue: 150, brightness: 1.25, saturation: 1.2 },
  arc: {},
  liquid: { tintHue: 330, tintAmount: 0.55, metal: 0.55, mouseAmount: 0.8 },
  ribbon: { hue: 100, brightness: 1.1 },
  stream: { hue: -28, saturation: 0.75, brightness: 0.9, speed: 0.55 },
  globe: {},
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const components: Record<ThreeUIKind, ComponentType<any>> = Object.fromEntries(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Object.entries(loaders).map(([k, load]) => [k, dynamic(load as () => Promise<ComponentType<any>>, { ssr: false, loading: () => null })]),
) as never;

export function ThreeUIVisual({
  kind,
  className,
  label,
  props,
}: {
  kind: ThreeUIKind;
  className?: string;
  label?: string;
  props?: Record<string, unknown>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Component = components[kind];
  return (
    <div
      ref={ref}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("relative overflow-hidden bg-night", className)}
    >
      {near && (
        <div className="absolute inset-0 [&>*]:!h-full [&>*]:!w-full">
          <Component {...presets[kind]} {...props} />
        </div>
      )}
    </div>
  );
}
