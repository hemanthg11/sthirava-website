import { describe, expect, it } from "vitest";
import { logoColors, logoWeights, previewVars, typefaces } from "./identity";
import { palettes } from "./palettes";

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
  it("offers exactly four approved families with Saira first", () => {
    expect(typefaces).toEqual(["Saira", "Chakra Petch", "IBM Plex Sans", "Manrope"]);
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