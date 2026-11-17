import { type CSSProperties } from "react";
import { logoBacking, monogramLayers, type MonogramVariantId } from "@/lib/identity";

export type MonogramOptions = { monogram?: MonogramVariantId };

/** Three identical flat rhombus layers, stacked with gaps (top y = 6, 19, 32). */
const layerTops = [6, 19, 32] as const;
const rhombus = (y: number) => `M24 ${y} L41 ${y + 5} L24 ${y + 10} L7 ${y + 5} Z`;

/** Shared geometry for every logo and the enlarged homepage illustration. */
export function StackLayers({ monogram = 1 }: MonogramOptions) {
  const colors = monogramLayers(monogram);
  return (
    <>
      {layerTops.map((y, i) => (
        <path key={y} d={rhombus(y)} fill={colors[i]} data-layer={i} />
      ))}
    </>
  );
}

/** Direction mockup, not an exact reproduction of source assets. */
export function StackMark({ size = 40, ...options }: { size?: number } & MonogramOptions) {
  return (
    <svg
      width={size}
      height={size}
      style={{ width: size, height: size }}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden
    >
      <StackLayers {...options} />
    </svg>
  );
}

export function Lockup({
  variant,
  accentVa,
  divider,
  monogram = 1,
  size = "md",
  vaColor,
  backing = false,
}: {
  variant: "A2" | "A3";
  accentVa: boolean;
  divider: boolean;
  size?: "sm" | "md" | "lg";
  /** Accent for the "va" letters only; never applied to the monogram. */
  vaColor?: string | undefined;
  /** Dark surfaces: show the unchanged lockup on a Blue Mist panel instead of recoloring it. */
  backing?: boolean;
} & MonogramOptions) {
  const mark = size === "lg" ? 64 : size === "sm" ? 26 : 40;
  const text = size === "lg" ? "text-5xl" : size === "sm" ? "text-xl" : "text-3xl";
  return (
    <div
      className={`logo-lockup flex max-w-full items-center gap-3${backing ? " rounded-md px-3 py-2" : ""}`}
      style={
        {
          ...(vaColor ? { "--logo-accent": vaColor } : {}),
          ...(backing ? { background: logoBacking } : {}),
        } as CSSProperties
      }
    >
      <StackMark size={mark} monogram={monogram} />
      {divider && (
        <span className="logo-divider h-[0.9em] w-px shrink-0" style={{ fontSize: mark }} />
      )}
      <span className={`${variant === "A2" ? "wordmark-a2" : "wordmark-a3"} ${text} leading-none`}>
        sthira<span className={accentVa ? "logo-accent" : ""}>va</span>
      </span>
    </div>
  );
}
