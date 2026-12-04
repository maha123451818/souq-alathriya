"use client";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Globe: ComponentType<any> = dynamic(() => import("@designcodeio/threeui/components/GlobeCollection").then((m) => m.GlobeCollection), { ssr: false, loading: () => null });

export default function Orb() {
  return (
    <div className="size-full [&>*]:!h-full [&>*]:!w-full">
      <Globe />
    </div>
  );
}
