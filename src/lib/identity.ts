import { contrast, type Palette } from "./palettes";

export const typefaces = ["Saira", "Blinker", "Neo Tech", "Panton"] as const;
export type Typeface = (typeof typefaces)[number];

export type FontInfo = {
  label: string;
  /** True only when real font files are loaded in the browser. */
  loaded: boolean;
  /** Family actually painted in the preview right now. */
  displayed: string;
  stack: string;
  licence: string;
  backup: string;
};

export const fileRequiredNote = "Font file/license required for exact browser preview";

/** Commercial families are never faked: without supplied licensed files they render with their stated fallback. */
export const fontInfo: Record<Typeface, FontInfo> = {
  Saira: {
    label: "Saira",
    loaded: true,
    displayed: "Saira",
    stack: `"Saira", Arial, Helvetica, sans-serif`,
    licence: "Free via Google Fonts under open font licensing.",
    backup: "Arial / Helvetica / sans-serif, or a compatible system sans.",
  },
  Blinker: {
    label: "Blinker",
    loaded: true,
    displayed: "Blinker",
    stack: `"Blinker", Roboto, Arial, Helvetica, sans-serif`,
    licence:
      "Google Fonts, SIL Open Font License 1.1, 8 weights. Commercial use is fine subject to the OFL terms, including its embedding and redistribution conditions.",
    backup: "Roboto, then Arial / Helvetica / sans-serif.",
  },
  "Neo Tech": {
    label: "Neo Tech (Monotype / Sebastian Lester)",
    loaded: false,
    displayed: "Saira",
    stack: `"Saira", Arial, Helvetica, sans-serif`,
    licence:
      "Monotype family designed by Sebastian Lester. Commercial: six weights plus italics per the Monotype/MyFonts listing. Needs the appropriate desktop, web or app licence for each use; not a Google Fonts or free webfont.",
    backup: "Saira, then Arial / Helvetica / sans-serif.",
  },
  Panton: {
    label: "Panton (Fontfabric)",
    loaded: false,
    displayed: "Montserrat",
    stack: `"Montserrat", Arial, Helvetica, sans-serif`,
    licence:
      "Fontfabric family with numerous weights and styles; desktop, web and app licences are separate. A free trial/specimen exists, but confirm Fontfabric's licence agreement and obtain the relevant commercial web/desktop licence before public brand or site use.",
    backup: "Montserrat, or Arial / Helvetica / sans-serif.",
  },
};

/** Logo wordmark and website text resolve through separate variables so one never changes the other. */
export function typefaceVars(logo: Typeface, website: Typeface): Record<string, string> {
  return { "--logo-typeface": fontInfo[logo].stack, "--studio-typeface": fontInfo[website].stack };
}

/** Second logo color options for the "va" letters, taken from the active scheme. */
export const vaAccentChoices = [
  { id: "coral", name: "Coral", hex: "#F4623D" },
  { id: "muted-blue", name: "Muted Blue", hex: "#4D89A5" },
] as const;
export type VaAccentId = (typeof vaAccentChoices)[number]["id"];
export const logoWeights = { A2: 600, A3: 300 } as const;

/** Appearance roles never mutate a palette's brand colors or logo accent. */
export function previewVars(p: Palette, dark: boolean): Record<string, string> {
  return {
    "--pv-canvas": dark ? "var(--preview-dark-canvas)" : p.canvas,
    "--pv-surface": dark ? "var(--preview-dark-surface)" : p.soft,
    "--pv-text": dark ? "var(--preview-light-text)" : p.ink,
    "--pv-band": dark ? "var(--preview-dark-band)" : p.ink,
    "--pv-on-band": "var(--preview-light-text)",
    "--pv-link": dark
      ? "var(--preview-light-text)"
      : contrast(p.primary, p.canvas) >= 4.5
        ? p.primary
        : p.ink,
    "--pv-on-brand": contrast(p.primary, "#FFFFFF") >= 4.5 ? "var(--preview-light-text)" : p.ink,
    "--pv-on-cta": "var(--preview-light-text)",
  };
}

/** Monogram layer colors, fixed to the shortlisted scheme. */
export const monogramColors = { blue: "#4D89A5", coral: "#F4623D", ink: "#1B3442" } as const;
export type MonogramColor = keyof typeof monogramColors;
export const monogramColorNames: Record<MonogramColor, string> = {
  blue: "Muted Blue",
  coral: "Coral",
  ink: "Harbour Ink",
};

/** The six reference variants, colors listed top to bottom. */
export const monogramVariants = [
  { id: 1, order: ["blue", "coral", "ink"] },
  { id: 2, order: ["blue", "ink", "coral"] },
  { id: 3, order: ["coral", "blue", "ink"] },
  { id: 4, order: ["coral", "ink", "blue"] },
  { id: 5, order: ["ink", "blue", "coral"] },
  { id: 6, order: ["ink", "coral", "blue"] },
] as const satisfies readonly {
  id: number;
  order: readonly [MonogramColor, MonogramColor, MonogramColor];
}[];
export type MonogramVariantId = (typeof monogramVariants)[number]["id"];

/** Top-to-bottom layer paint. Never recolored on any surface; dark surfaces get `logoBacking` instead. */
export function monogramLayers(id: MonogramVariantId): [string, string, string] {
  const variant = monogramVariants.find((v) => v.id === id) ?? monogramVariants[0];
  const paint = (c: MonogramColor) => monogramColors[c];
  return [paint(variant.order[0]), paint(variant.order[1]), paint(variant.order[2])];
}

/** Blue Mist panel placed behind the full lockup on dark surfaces so the exact logo colors stay legible. */
export const logoBacking = "#EEF3F6";

/** Wordmark paint: base color everywhere, the chosen accent only on "va". */
export function logoColors(main: string, accent: string, accentVa: boolean) {
  return { wordmark: main, va: accentVa ? accent : main, divider: main };
}
