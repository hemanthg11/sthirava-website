export const typefaces = ["Saira", "Chakra Petch", "IBM Plex Sans", "Manrope"] as const;
export type Typeface = (typeof typefaces)[number];
export type AccentPlacement = "top" | "bottom";
export const logoWeights = { A2: 600, A3: 300 } as const;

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