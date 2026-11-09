import { contrast, type Palette } from "./palettes";

export const typefaces = ["Saira", "Chakra Petch", "IBM Plex Sans", "Manrope"] as const;
export type Typeface = (typeof typefaces)[number];
export type AccentPlacement = "top" | "bottom";
export const logoWeights = { A2: 600, A3: 300 } as const;

/** Appearance roles never mutate a palette's brand colors or logo accent. */
export function previewVars(p: Palette, dark: boolean): Record<string, string> {
  return {
    "--pv-canvas": dark ? "var(--preview-dark-canvas)" : p.canvas,
    "--pv-surface": dark ? "var(--preview-dark-surface)" : p.soft,
    "--pv-text": dark ? "var(--preview-light-text)" : p.ink,
    "--pv-band": dark ? "var(--preview-dark-band)" : p.ink,
    "--pv-on-band": "var(--preview-light-text)",
    "--pv-link": dark ? "var(--preview-light-text)" : contrast(p.primary, p.canvas) >= 4.5 ? p.primary : p.ink,
    "--pv-on-brand": contrast(p.primary, "#FFFFFF") >= 4.5 ? "var(--preview-light-text)" : p.ink,
    "--pv-on-cta": "var(--preview-light-text)",
  };
}

/** Every painted part of the identity resolves through these two colors only. */
export function logoColors(main: string, accent: string, accentVa: boolean, accentMonogram: boolean, placement: AccentPlacement) {
  return {
    top: accentMonogram && placement === "top" ? accent : main,
    middle: main,
    bottom: accentMonogram && placement === "bottom" ? accent : main,
    wordmark: main,
    va: accentVa ? accent : main,
    divider: main,
  };
}