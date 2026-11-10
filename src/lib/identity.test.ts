import { describe, expect, it } from "vitest";
import { fontInfo, logoColors, logoWeights, previewVars, typefaceVars, typefaces, vaAccentChoices } from "./identity";
import { activePalettes, palettes } from "./palettes";

describe("identity rules", () => {
  it("never exceeds two logo colors across every palette, switch combination, placement and surface", () => {
    for (const p of palettes) for (const main of [p.ink, "#F2F4F5"]) for (const accentVa of [false, true]) for (const accentMonogram of [false, true]) for (const placement of ["top", "bottom"] as const) {
      const colors = logoColors(main, p.accent, accentVa, accentMonogram, placement);
      expect(new Set(Object.values(colors)).size).toBeLessThanOrEqual(2);
      expect(colors.middle).toBe(main);
      expect(colors.wordmark).toBe(main);
    }
  });
  it("shares the same accent for va and the chosen monogram element", () => {
    for (const placement of ["top", "bottom"] as const) {
      const colors = logoColors("#172B3A", "#E97811", true, true, placement);
      expect(colors[placement]).toBe("#E97811");
      expect(colors.va).toBe(colors[placement]);
      expect(colors[placement === "top" ? "bottom" : "top"]).toBe("#172B3A");
    }
  });
  it("removes monogram accents independently of va", () => {
    const colors = logoColors("#172B3A", "#E97811", true, false, "bottom");
    expect([colors.top, colors.middle, colors.bottom]).toEqual(["#172B3A", "#172B3A", "#172B3A"]);
    expect(colors.va).toBe("#E97811");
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
    expect([p.primary, p.accent, p.ink, p.soft, p.canvas]).toEqual(["#4D89A5", "#F4623D", "#1B3442", "#EEF3F6", "#FFFFFF"]);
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