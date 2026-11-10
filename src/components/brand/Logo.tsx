import { type CSSProperties } from "react";
import { logoColors, type AccentPlacement } from "@/lib/identity";

export type MonogramOptions = { accentMonogram?: boolean; placement?: AccentPlacement };

/** Shared geometry for the logo and enlarged homepage illustration. */
export function StackLayers({ accentMonogram = false, placement = "bottom" }: MonogramOptions) {
  const colors = logoColors("var(--logo-main, var(--b-ink))", "var(--logo-accent, var(--b-va))", false, accentMonogram, placement);
  return <>
    <path d="M15 9.5 H33 L41 18.5 H7 Z" stroke={colors.top} strokeWidth="2.4" strokeLinejoin="miter" fill="none" />
    <path d="M7.8 24 H40.2 Q41.3 24 40.6 25 L37.9 29 Q37.6 29.5 37 29.5 H11 Q10.4 29.5 10.1 29 L7.4 25 Q6.7 24 7.8 24 Z" fill={colors.middle} />
    <path d="M7.8 34 H40.2 Q41.3 34 40.6 35 L37.9 39 Q37.6 39.5 37 39.5 H11 Q10.4 39.5 10.1 39 L7.4 35 Q6.7 34 7.8 34 Z" fill={colors.bottom} />
  </>;
}

/** Direction mockup, not an exact reproduction of source assets. */
export function StackMark({ size = 40, ...options }: { size?: number } & MonogramOptions) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <StackLayers {...options} />
    </svg>
  );
}

export function Lockup({
  variant,
  accentVa,
  divider,
  accentMonogram = false,
  placement = "bottom",
  size = "md",
  vaColor,
}: {
  variant: "A2" | "A3";
  accentVa: boolean;
  divider: boolean;
  size?: "sm" | "md" | "lg";
  /** Logo second color; shared by "va" and the optional monogram accent so the logo stays two-color. */
  vaColor?: string | undefined;
} & MonogramOptions) {
  const mark = size === "lg" ? 64 : size === "sm" ? 26 : 40;
  const text = size === "lg" ? "text-5xl" : size === "sm" ? "text-xl" : "text-3xl";
  return (
    <div className="logo-lockup flex max-w-full items-center gap-3" style={vaColor ? ({ "--logo-accent": vaColor } as CSSProperties) : undefined}>
      <StackMark size={mark} accentMonogram={accentMonogram} placement={placement} />
      {divider && <span className="logo-divider h-[0.9em] w-px shrink-0" style={{ fontSize: mark }} />}
      <span className={`${variant === "A2" ? "wordmark-a2" : "wordmark-a3"} ${text} leading-none`}>
        sthira<span className={accentVa ? "logo-accent" : ""}>va</span>
      </span>
    </div>
  );
}
