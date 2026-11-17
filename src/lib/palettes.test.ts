import { describe, it, expect } from "vitest";
import { palettes } from "./palettes";

const hexes = (id: string) =>
  palettes
    .find((p) => p.id === id)!
    .swatches.filter((s) => !s.added)
    .map((s) => s.hex);

describe("user-supplied palettes keep exact hex values", () => {
  it("teal/slate/orange", () =>
    expect(hexes("teal-slate-orange")).toEqual(["#0D7F8F", "#172B3A", "#ECF3F4", "#E97811"]));
  it("blue/grey", () => expect(hexes("blue-grey")).toEqual(["#1E4D7F", "#6A8DB8", "#E5E4E2"]));
  it("blue/sand", () => expect(hexes("blue-sand")).toEqual(["#1E4D7F", "#6A8DB8", "#E4C99A"]));
  it("blue/stone", () => expect(hexes("blue-stone")).toEqual(["#1E4D7F", "#6A8DB8", "#D9D6C9"]));
  it("blue/sage/stone", () =>
    expect(hexes("blue-sage-stone")).toEqual(["#1E4D7F", "#8AA37E", "#D9D6C9"]));
  it("teal/red-orange", () => expect(hexes("teal-redorange")).toEqual(["#0F7192", "#E93211"]));
  it("muted blue/coral", () => expect(hexes("mutedblue-coral")).toEqual(["#4D89A5", "#F4623D"]));
  it("eight palettes total", () => expect(palettes.length).toBe(8));
  it("petrol proposal", () =>
    expect(palettes.find((p) => p.id === "petrol-copper")!.swatches.map((s) => s.hex)).toEqual([
      "#1F5A63",
      "#7FA39A",
      "#F3EEE4",
      "#A8643A",
      "#13262B",
      "#FBF9F5",
    ]));
  it("new palettes are labelled proposals", () =>
    expect(palettes.filter((p) => p.origin === "proposal").length).toBe(1));
});
