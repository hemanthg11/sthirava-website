import { describe, expect, it } from "vitest";
import {
  fontInfo,
  logoBacking,
  logoColors,
  monogramColors,
  monogramLayers,
  monogramVariants,
  logoWeights,
  previewVars,
  typefaceVars,
  typefaces,
  vaAccentChoices,
} from "./identity";
import { activePalettes, palettes } from "./palettes";

describe("identity rules", () => {
  it("maps the six monogram variants to the exact top-to-bottom colors", () => {
    const B = "#4D89A5",
      C = "#F4623D",
      I = "#1B3442";
    expect(monogramVariants.map((v) => monogramLayers(v.id))).toEqual([
      [B, C, I],
      [B, I, C],
      [C, B, I],
      [C, I, B],
      [I, B, C],
      [I, C, B],
    ]);
  });
  it("uses the shortlisted palette colors for the monogram", () => {
    const p = activePalettes[0]!;
    expect(monogramColors).toEqual({ blue: p.primary, coral: p.accent, ink: p.ink });
  });
  it("never recolors layers and backs dark-surface logos with Blue Mist", () => {
    expect(monogramLayers(5)).toEqual(["#1B3442", "#4D89A5", "#F4623D"]);
    expect(monogramLayers.length).toBe(1);
    expect(logoBacking).toBe("#EEF3F6");
  });
  it("keeps the wordmark Harbour Ink and applies the accent only to va", () => {
    for (const accent of vaAccentChoices.map((c) => c.hex)) {
      expect(logoColors("#1B3442", accent, true)).toEqual({
        wordmark: "#1B3442",
        va: accent,
        divider: "#1B3442",
      });
      expect(logoColors("#1B3442", accent, false).va).toBe("#1B3442");
    }
  });
  it("offers exactly Saira, Blinker, Neo Tech and Panton", () => {
    expect(typefaces).toEqual(["Saira", "Blinker", "Neo Tech", "Panton"]);
  });
  it("only claims native rendering for the Google Fonts families", () => {
    expect(typefaces.filter((f) => fontInfo[f].loaded)).toEqual(["Saira", "Blinker"]);
    expect(fontInfo["Neo Tech"].displayed).toBe("Saira");
    expect(fontInfo.Panton.displayed).toBe("Montserrat");
    for (const f of ["Neo Tech", "Panton"] as const) expect(fontInfo[f].stack).not.toContain(f);
  });
  it("keeps logo and website typefaces independent", () => {
    const base = typefaceVars("Saira", "Saira");
    expect(typefaceVars("Blinker", "Saira")["--studio-typeface"]).toBe(base["--studio-typeface"]);
    expect(typefaceVars("Saira", "Blinker")["--logo-typeface"]).toBe(base["--logo-typeface"]);
    expect(typefaceVars("Saira", "Blinker")["--studio-typeface"]).toContain("Blinker");
  });
  it("offers only Coral and Muted Blue for va, Coral first", () => {
    expect(vaAccentChoices.map((c) => c.hex)).toEqual(["#F4623D", "#4D89A5"]);
  });
  it("activates only the Muted blue · Coral scheme with its exact roles", () => {
    expect(activePalettes.map((p) => p.id)).toEqual(["mutedblue-coral"]);
    const p = activePalettes[0]!;
    expect([p.primary, p.accent, p.ink, p.soft, p.canvas]).toEqual([
      "#4D89A5",
      "#F4623D",
      "#1B3442",
      "#EEF3F6",
      "#FFFFFF",
    ]);
  });
  it("keeps A2 semibold and A3 light for every family", () => {
    expect(logoWeights).toEqual({ A2: 600, A3: 300 });
  });
  it("switches appearance without changing any palette or brand role", () => {
    const before = JSON.stringify(palettes);
    for (const p of palettes) {
      expect(previewVars(p, false)["--pv-canvas"]).toBe(p.canvas);
      expect(previewVars(p, true)["--pv-canvas"]).toBe("var(--preview-dark-canvas)");
      expect(Object.keys(previewVars(p, true)).every((key) => key.startsWith("--pv-"))).toBe(true);
    }
    expect(JSON.stringify(palettes)).toBe(before);
  });
});
