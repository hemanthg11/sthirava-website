export type Swatch = { role: string; name: string; hex: string; added?: boolean; optional?: boolean };

export type Palette = {
  id: string;
  name: string;
  origin: "supplied" | "proposal";
  note: string;
  swatches: Swatch[];
  // Role mapping used by the identity + homepage
  primary: string;
  secondary: string;
  accent: string;
  ink: string; // dark sections / wordmark
  soft: string; // light tinted surface
  canvas: string; // page background
};

export const palettes: Palette[] = [
  {
    id: "teal-slate-orange",
    name: "Teal · Slate · Orange",
    origin: "supplied",
    note: "Current palette.",
    swatches: [
      { role: "Primary", name: "Teal", hex: "#0D7F8F" },
      { role: "Secondary", name: "Deep slate", hex: "#172B3A" },
      { role: "Secondary", name: "Mist", hex: "#ECF3F4" },
      { role: "Accent", name: "Orange", hex: "#E97811" },
      { role: "Canvas (UI role)", name: "White", hex: "#FFFFFF", added: true },
    ],
    primary: "#0D7F8F", secondary: "#0D7F8F", accent: "#E97811", ink: "#172B3A", soft: "#ECF3F4", canvas: "#FFFFFF",
  },
  {
    id: "blue-grey",
    name: "Blue · Light blue · Grey",
    origin: "supplied",
    note: "Canvas added as UI background only. Orange is an optional shared CTA accent.",
    swatches: [
      { role: "Primary", name: "Deep blue", hex: "#1E4D7F" },
      { role: "Secondary", name: "Light blue", hex: "#6A8DB8" },
      { role: "Secondary", name: "Platinum grey", hex: "#E5E4E2" },
      { role: "Canvas (UI role)", name: "Cool white", hex: "#F7F8FA", added: true },
      { role: "Accent (optional)", name: "Shared orange", hex: "#E97811", added: true, optional: true },
    ],
    primary: "#1E4D7F", secondary: "#6A8DB8", accent: "#E97811", ink: "#1E4D7F", soft: "#E5E4E2", canvas: "#F7F8FA",
  },
  {
    id: "blue-sand",
    name: "Blue · Light blue · Sand",
    origin: "supplied",
    note: "Sand acts as the warm accent / surface.",
    swatches: [
      { role: "Primary", name: "Deep blue", hex: "#1E4D7F" },
      { role: "Secondary", name: "Light blue", hex: "#6A8DB8" },
      { role: "Secondary / Accent", name: "Sand", hex: "#E4C99A" },
      { role: "Canvas (UI role)", name: "Warm white", hex: "#FBFAF7", added: true },
    ],
    primary: "#1E4D7F", secondary: "#6A8DB8", accent: "#E4C99A", ink: "#1E4D7F", soft: "#E4C99A", canvas: "#FBFAF7",
  },
  {
    id: "blue-stone",
    name: "Blue · Light blue · Stone",
    origin: "supplied",
    note: "Stone acts as the neutral warm surface.",
    swatches: [
      { role: "Primary", name: "Deep blue", hex: "#1E4D7F" },
      { role: "Secondary", name: "Light blue", hex: "#6A8DB8" },
      { role: "Secondary / Accent", name: "Stone", hex: "#D9D6C9" },
      { role: "Canvas (UI role)", name: "Warm white", hex: "#FBFAF7", added: true },
    ],
    primary: "#1E4D7F", secondary: "#6A8DB8", accent: "#D9D6C9", ink: "#1E4D7F", soft: "#D9D6C9", canvas: "#FBFAF7",
  },
  {
    id: "blue-sage-stone",
    name: "Blue · Sage · Stone",
    origin: "supplied",
    note: "Sage provides a calm, organic accent.",
    swatches: [
      { role: "Primary", name: "Deep blue", hex: "#1E4D7F" },
      { role: "Secondary / Accent", name: "Sage", hex: "#8AA37E" },
      { role: "Secondary", name: "Stone", hex: "#D9D6C9" },
      { role: "Canvas (UI role)", name: "Warm white", hex: "#FBFAF7", added: true },
    ],
    primary: "#1E4D7F", secondary: "#8AA37E", accent: "#8AA37E", ink: "#1E4D7F", soft: "#D9D6C9", canvas: "#FBFAF7",
  },
  {
    id: "teal-redorange",
    name: "Teal · Red-orange",
    origin: "supplied",
    note: "Two supplied colors; ink, surface and canvas added as UI roles.",
    swatches: [
      { role: "Primary", name: "Ocean teal", hex: "#0F7192" },
      { role: "Secondary / Accent", name: "Red-orange", hex: "#E93211" },
      { role: "Ink (UI role)", name: "Deep teal ink", hex: "#12303B", added: true },
      { role: "Surface (UI role)", name: "Teal mist", hex: "#EEF4F6", added: true },
      { role: "Canvas (UI role)", name: "White", hex: "#FFFFFF", added: true },
    ],
    primary: "#0F7192", secondary: "#0F7192", accent: "#E93211", ink: "#12303B", soft: "#EEF4F6", canvas: "#FFFFFF",
  },
  {
    id: "mutedblue-coral",
    name: "Muted blue · Coral",
    origin: "supplied",
    note: "Two supplied colors; ink, surface and canvas added as UI roles.",
    swatches: [
      { role: "Primary", name: "Muted blue", hex: "#4D89A5" },
      { role: "Secondary / Accent", name: "Coral", hex: "#F4623D" },
      { role: "Ink (UI role)", name: "Harbour ink", hex: "#1B3442", added: true },
      { role: "Surface (UI role)", name: "Blue mist", hex: "#EEF3F6", added: true },
      { role: "Canvas (UI role)", name: "White", hex: "#FFFFFF", added: true },
    ],
    primary: "#4D89A5", secondary: "#4D89A5", accent: "#F4623D", ink: "#1B3442", soft: "#EEF3F6", canvas: "#FFFFFF",
  },
  {
    id: "petrol-copper",
    name: "Petrol · Eucalyptus · Copper",
    origin: "proposal",
    note: "NEW proposal — deep, grounded, warm restraint.",
    swatches: [
      { role: "Primary", name: "Deep petrol", hex: "#1F5A63" },
      { role: "Secondary", name: "Eucalyptus", hex: "#7FA39A" },
      { role: "Surface", name: "Warm ivory", hex: "#F3EEE4" },
      { role: "Accent", name: "Restrained copper", hex: "#A8643A" },
      { role: "Ink", name: "Petrol ink", hex: "#13262B" },
      { role: "Canvas", name: "Ivory white", hex: "#FBF9F5" },
    ],
    primary: "#1F5A63", secondary: "#7FA39A", accent: "#A8643A", ink: "#13262B", soft: "#F3EEE4", canvas: "#FBF9F5",
  },
  {
    id: "ink-mineral",
    name: "Ink navy · Mineral teal · Sage",
    origin: "proposal",
    note: "NEW proposal — archival, evidence-led, quiet.",
    swatches: [
      { role: "Primary", name: "Mineral teal", hex: "#2F6F73" },
      { role: "Secondary", name: "Ink navy", hex: "#16233A" },
      { role: "Accent", name: "Soft sage", hex: "#A9B8A4" },
      { role: "Surface", name: "Parchment", hex: "#F1ECE1" },
      { role: "Canvas", name: "Paper", hex: "#FAF8F3" },
    ],
    primary: "#2F6F73", secondary: "#2F6F73", accent: "#A9B8A4", ink: "#16233A", soft: "#F1ECE1", canvas: "#FAF8F3",
  },
  {
    id: "slate-clay",
    name: "Blue slate · Sea-glass · Clay",
    origin: "proposal",
    note: "NEW proposal — calm slate with an earthy clay signal.",
    swatches: [
      { role: "Primary", name: "Blue slate", hex: "#3E5468" },
      { role: "Secondary", name: "Sea-glass", hex: "#8FB3AE" },
      { role: "Accent", name: "Clay", hex: "#B5603F" },
      { role: "Ink", name: "Slate ink", hex: "#1E2A35" },
      { role: "Surface", name: "Linen", hex: "#ECEAE4" },
      { role: "Canvas", name: "Chalk", hex: "#F7F6F3" },
    ],
    primary: "#3E5468", secondary: "#8FB3AE", accent: "#B5603F", ink: "#1E2A35", soft: "#ECEAE4", canvas: "#F7F6F3",
  },
];

export const shortlist = ["petrol-copper", "blue-stone", "teal-slate-orange"];

function lum(hex: string) {
  const n = hex.replace("#", "");
  const c = [0, 2, 4].map((i) => {
    const v = parseInt(n.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
}
export function contrast(a: string, b: string) {
  const la = lum(a), lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** CSS variables applied to a preview scope. Ensures accessible CTA and accent text. */
export function paletteVars(p: Palette): Record<string, string> {
  const cta = contrast(p.primary, "#FFFFFF") >= 4.5 ? p.primary : p.ink;
  const vaColor = [p.accent, p.secondary, p.primary].find((c) => contrast(c, p.canvas) >= 3) ?? p.primary;
  const link = contrast(p.primary, p.canvas) >= 4.5 ? p.primary : p.ink;
  return {
    "--b-primary": p.primary,
    "--b-secondary": p.secondary,
    "--b-accent": p.accent,
    "--b-ink": p.ink,
    "--b-soft": p.soft,
    "--b-canvas": p.canvas,
    "--b-cta": cta,
    "--b-va": vaColor,
    "--b-link": link,
  };
}
