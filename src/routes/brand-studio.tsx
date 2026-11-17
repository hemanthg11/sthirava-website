import { createFileRoute } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import { LayoutGrid, Monitor, Info, Star, Type } from "lucide-react";
import { activePaletteId, activePalettes, paletteVars, type Palette } from "@/lib/palettes";
import { Lockup, StackMark } from "@/components/brand/Logo";
import { HomePreview } from "@/components/brand/HomePreview";
import {
  typefaces,
  fontInfo,
  fileRequiredNote,
  typefaceVars,
  vaAccentChoices,
  monogramVariants,
  monogramColors,
  monogramColorNames,
  type Typeface,
  type VaAccentId,
  type MonogramVariantId,
} from "@/lib/identity";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export const Route = createFileRoute("/brand-studio")({
  head: () => ({
    meta: [
      { title: "sthirava — Brand Palette Studio" },
      {
        name: "description",
        content: "Compare color systems across the same sthirava identity and homepage.",
      },
      { property: "og:title", content: "sthirava — Brand Palette Studio" },
      {
        property: "og:description",
        content: "Compare color systems across the same identity and homepage.",
      },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Studio,
});

const Tag = ({ p }: { p: Palette }) => (
  <span className={p.origin === "proposal" ? "tag-proposal" : "tag-supplied"}>
    {p.origin === "proposal" ? "NEW proposal" : "User-supplied"}
  </span>
);

function Toggle({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <Button
      variant="ghost"
      onClick={() => set(!on)}
      className="flex items-center gap-2 text-sm text-foreground"
      aria-pressed={on}
    >
      <span
        className={`relative h-5 w-9 rounded-full transition-colors ${on ? "bg-primary" : "bg-border"}`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition-all ${on ? "left-[18px]" : "left-0.5"}`}
        />
      </span>
      {label}
    </Button>
  );
}

function FontSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Typeface;
  onChange: (f: Typeface) => void;
}) {
  const info = fontInfo[value];
  return (
    <div className="flex flex-col gap-1 text-sm">
      <label className="flex flex-wrap items-center gap-3">
        {label}
        <Select
          value={value}
          onValueChange={(v) => {
            const family = typefaces.find((f) => f === v);
            if (family) onChange(family);
          }}
        >
          <SelectTrigger aria-label={label} className="w-80 max-w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {typefaces.map((f) => (
              <SelectItem key={f} value={f}>
                {f === "Saira" ? "Saira (recommended default)" : fontInfo[f].label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </label>
      <p className="text-xs text-muted-foreground" data-testid={`${label}-status`}>
        {info.loaded
          ? `Rendering ${info.displayed} (Google Fonts)`
          : `${fileRequiredNote} — showing fallback: ${info.displayed}`}
      </p>
    </div>
  );
}

function Swatches({ p, compact }: { p: Palette; compact?: boolean }) {
  return (
    <div
      className={
        compact
          ? "flex h-8 overflow-hidden rounded-md border"
          : "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      }
    >
      {p.swatches.map((s) =>
        compact ? (
          <div
            key={s.hex + s.role}
            className="flex-1"
            style={{ background: s.hex }}
            title={`${s.role}: ${s.hex}`}
          />
        ) : (
          <div key={s.hex + s.role} className="overflow-hidden rounded-lg border bg-card">
            <div className="h-14" style={{ background: s.hex }} />
            <div className="p-2.5">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.role}</p>
              <p className="text-sm font-medium">{s.name}</p>
              <p className="font-mono text-xs text-muted-foreground">{s.hex}</p>
              {s.added && (
                <p className="mt-1 text-[10px] text-muted-foreground">
                  {s.optional ? "optional, added" : "added UI role"}
                </p>
              )}
            </div>
          </div>
        ),
      )}
    </div>
  );
}

function Studio() {
  const [id, setId] = useState(activePaletteId);
  const [mode, setMode] = useState<"preview" | "compare">("preview");
  const [variant, setVariant] = useState<"A2" | "A3">("A3");
  const [accentVa, setAccentVa] = useState(false);
  const [divider, setDivider] = useState(true);
  const [monogram, setMonogram] = useState<MonogramVariantId>(1);
  const [logoTypeface, setLogoTypeface] = useState<Typeface>("Saira");
  const [siteTypeface, setSiteTypeface] = useState<Typeface>("Saira");
  const [vaAccent, setVaAccent] = useState<VaAccentId>("coral");
  const vaColor: string = (vaAccentChoices.find((c) => c.id === vaAccent) ?? vaAccentChoices[0])
    .hex;
  const [dark, setDark] = useState(false);
  const p = activePalettes.find((x) => x.id === id) ?? activePalettes[0];
  if (!p) return null;
  const vars = paletteVars(p) as CSSProperties;

  return (
    <div
      style={typefaceVars(logoTypeface, siteTypeface) as CSSProperties}
      className="min-h-screen bg-background font-body"
    >
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight">
              sthirava — Brand Palette Studio
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Compare color systems across the same identity and homepage.
            </p>
          </div>
          <div className="flex rounded-lg border bg-muted p-1">
            {(
              [
                ["preview", Monitor, "Homepage preview"],
                ["compare", LayoutGrid, "Compare all"],
              ] as const
            ).map(([m, Icon, l]) => (
              <Button
                variant="ghost"
                key={m}
                onClick={() => setMode(m)}
                className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm ${mode === m ? "bg-card shadow-sm" : "text-muted-foreground"}`}
              >
                <Icon className="h-4 w-4" />
                {l}
              </Button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-10 px-6 py-8">
        <section>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Palettes
            </h2>
            <div className="flex flex-wrap items-center gap-5">
              <Toggle label="Accent on “va”" on={accentVa} set={setAccentVa} />
              <Toggle label="Divider (optional)" on={divider} set={setDivider} />
            </div>
          </div>
          <div className="mb-4 flex flex-wrap items-center gap-4">
            <FontSelect
              label="Logo wordmark typeface"
              value={logoTypeface}
              onChange={setLogoTypeface}
            />
            <FontSelect label="Website typeface" value={siteTypeface} onChange={setSiteTypeface} />
            <div
              role="group"
              aria-label="“va” accent color"
              className="flex flex-wrap items-center gap-2 text-sm"
            >
              <span>“va” accent color</span>
              <div className="flex gap-1 rounded-lg border bg-muted p-1">
                {vaAccentChoices.map((c) => (
                  <Button
                    key={c.id}
                    size="sm"
                    variant="ghost"
                    aria-pressed={vaAccent === c.id}
                    onClick={() => setVaAccent(c.id)}
                    className={vaAccent === c.id ? "bg-card shadow-sm" : "text-muted-foreground"}
                  >
                    <span className="h-3 w-3 rounded-full border" style={{ background: c.hex }} />
                    {c.name} ({c.hex})
                  </Button>
                ))}
              </div>
              {!accentVa && (
                <span className="text-xs text-muted-foreground">
                  Turn on “Accent on va” to apply.
                </span>
              )}
            </div>
          </div>
          <div role="group" aria-label="Monogram variant" className="mb-4">
            <p className="mb-2 text-sm">Monogram variant</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {monogramVariants.map((m) => (
                <Button
                  variant="ghost"
                  key={m.id}
                  aria-pressed={monogram === m.id}
                  onClick={() => setMonogram(m.id)}
                  className={`flex h-auto flex-col items-center gap-2 whitespace-normal rounded-lg border bg-card p-3 text-center ${monogram === m.id ? "ring-2 ring-primary" : "hover:border-foreground/30"}`}
                >
                  <StackMark size={44} monogram={m.id} />
                  <span className="text-xs font-medium">Variant {m.id}</span>
                  <span className="flex flex-col gap-0.5 text-[11px] leading-tight text-muted-foreground">
                    {m.order.map((c) => (
                      <span key={c} className="flex items-center justify-center gap-1">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: monogramColors[c] }}
                        />
                        {monogramColorNames[c]}
                      </span>
                    ))}
                  </span>
                </Button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              <span className="tag-proposal mr-2">Design recommendation</span>Start with{" "}
              <b className="text-foreground">Variant 1</b> (Blue · Coral · Ink): calm, with a
              grounded ink base. <b className="text-foreground">Variant 3</b> (Coral · Blue · Ink)
              is the bolder alternative. Coral “va” is a fine default; Muted Blue “va” gives a
              quieter identity.
            </p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {activePalettes.map((x) => (
              <Button
                variant="ghost"
                key={x.id}
                onClick={() => setId(x.id)}
                className={`block h-auto min-w-[170px] whitespace-normal rounded-lg border bg-card p-2.5 text-left transition ${x.id === id ? "ring-2 ring-primary" : "hover:border-foreground/30"}`}
              >
                <Swatches p={x} compact />
                <p className="mt-2 text-xs font-medium leading-tight">{x.name}</p>
                <p className="mt-1">
                  <Tag p={x} />
                </p>
              </Button>
            ))}
          </div>
        </section>

        {mode === "compare" ? (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activePalettes.map((x) => (
              <div
                key={x.id}
                style={paletteVars(x) as CSSProperties}
                className="overflow-hidden rounded-xl border bg-card shadow-sm"
              >
                <div className="space-y-4 bg-b-canvas p-5">
                  <Lockup
                    variant="A2"
                    accentVa={accentVa}
                    divider={divider}
                    monogram={monogram}
                    vaColor={vaColor}
                    size="sm"
                  />
                  <Lockup
                    variant="A3"
                    accentVa={accentVa}
                    divider={divider}
                    monogram={monogram}
                    vaColor={vaColor}
                    size="sm"
                  />
                </div>
                <div className="flex h-10">
                  <div className="flex-[3] bg-b-ink" />
                  <div className="flex-[3] bg-b-primary" />
                  <div className="flex-[2] bg-b-secondary" />
                  <div className="flex-1 bg-b-accent" />
                  <div className="flex-[2] bg-b-soft" />
                </div>
                <div className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium">{x.name}</p>
                    <Tag p={x} />
                  </div>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {x.swatches.map((s) => s.hex).join(" · ")}
                  </p>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setId(x.id);
                      setMode("preview");
                    }}
                    className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Open homepage preview →
                  </Button>
                </div>
              </div>
            ))}
          </section>
        ) : (
          <div style={vars} className="space-y-10">
            <section className="rounded-xl border bg-card p-6 shadow-sm">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <h2 className="font-display text-xl font-semibold">{p.name}</h2>
                <Tag p={p} />
              </div>
              <p className="mb-5 text-sm text-muted-foreground">{p.note}</p>
              <Swatches p={p} />
            </section>

            <section className="grid gap-4 md:grid-cols-2">
              {(["A2", "A3"] as const).map((v) => (
                <div key={v} className="rounded-xl border bg-card shadow-sm">
                  <div className="flex items-center justify-between border-b px-5 py-3 text-sm">
                    <span className="font-medium">
                      {v} —{" "}
                      {v === "A2" ? "heavier, balanced wordmark" : "thinner, contemporary wordmark"}
                    </span>
                  </div>
                  <div className="flex min-h-40 items-center justify-center bg-b-canvas p-8">
                    <Lockup
                      variant={v}
                      accentVa={accentVa}
                      divider={divider}
                      monogram={monogram}
                      vaColor={vaColor}
                      size="lg"
                    />
                  </div>
                  <div className="grid grid-cols-2">
                    <div className="flex items-center justify-center bg-b-soft p-5">
                      <Lockup
                        variant={v}
                        accentVa={accentVa}
                        divider={divider}
                        monogram={monogram}
                        vaColor={vaColor}
                        size="sm"
                      />
                    </div>
                    <div className="flex items-center justify-center bg-b-ink p-5">
                      <Lockup
                        variant={v}
                        accentVa={accentVa}
                        divider={divider}
                        monogram={monogram}
                        vaColor={vaColor}
                        size="sm"
                        backing
                      />
                    </div>
                  </div>
                </div>
              ))}
              <p className="text-xs text-muted-foreground md:col-span-2">
                Direction mockups: the stack symbol and wordmarks approximate the A2/A3 references
                and are not exact reproductions. Symbol geometry is fixed across all palettes.
              </p>
            </section>

            <section>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Homepage preview
                </h2>
                <div className="flex flex-wrap gap-3">
                  <div
                    role="group"
                    aria-label="Website appearance"
                    className="flex rounded-lg border bg-muted p-1"
                  >
                    {(["Light", "Dark"] as const).map((label) => (
                      <Button
                        key={label}
                        variant="ghost"
                        size="sm"
                        aria-pressed={dark === (label === "Dark")}
                        onClick={() => setDark(label === "Dark")}
                        className={
                          dark === (label === "Dark")
                            ? "bg-card shadow-sm"
                            : "text-muted-foreground"
                        }
                      >
                        {label}
                      </Button>
                    ))}
                  </div>
                  <div className="flex rounded-lg border bg-muted p-1">
                    {(["A2", "A3"] as const).map((v) => (
                      <Button
                        variant="ghost"
                        key={v}
                        onClick={() => setVariant(v)}
                        className={`rounded-md px-3 py-1 text-sm ${variant === v ? "bg-card shadow-sm" : "text-muted-foreground"}`}
                      >
                        Logo {v}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border shadow-lg">
                <HomePreview
                  variant={variant}
                  accentVa={accentVa}
                  divider={divider}
                  monogram={monogram}
                  palette={p}
                  dark={dark}
                  vaColor={vaColor}
                />
              </div>
            </section>
          </div>
        )}

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border bg-card p-6">
            <h2 className="flex items-center gap-2 font-semibold">
              <Info className="h-4 w-4 text-muted-foreground" />
              How to judge the palettes
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <b className="text-foreground">Stability</b> — does it feel calm and dependable, not
                trendy?
              </li>
              <li>
                <b className="text-foreground">Depth</b> — do dark sections feel rich, and light
                sections layered?
              </li>
              <li>
                <b className="text-foreground">Evidence</b> — does it read as precise and
                analytical?
              </li>
              <li>
                <b className="text-foreground">Typography & readability</b> — check body text,
                eyebrows and A3’s thin strokes.
              </li>
              <li>
                <b className="text-foreground">Light vs dark</b> — compare the methodology band and
                footer against the canvas.
              </li>
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <h2 className="flex items-center gap-2 font-semibold">
              <Star className="h-4 w-4 text-muted-foreground" />
              Shortlisted scheme
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Your shortlisted scheme — the only one active in this studio.
            </p>
            <ol className="mt-4 space-y-2">
              {activePalettes.map((x, i) => {
                return (
                  <li key={x.id}>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setId(x.id);
                        setMode("preview");
                      }}
                      className="flex h-auto w-full flex-wrap items-center justify-start gap-3 whitespace-normal rounded-lg border p-2.5 text-left text-sm hover:bg-muted"
                    >
                      <span className="text-muted-foreground">{i + 1}</span>
                      <div className="w-24">
                        <Swatches p={x} compact />
                      </div>
                      <span className="flex-1 font-medium">{x.name}</span>
                      <Tag p={x} />
                    </Button>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="rounded-xl border bg-card p-6">
          <h2 className="flex items-center gap-2 font-semibold">
            <Type className="h-4 w-4 text-muted-foreground" />
            Font availability & fallback
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Licence notes are a practical summary, not legal advice — confirm terms with each
            foundry before public use.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {typefaces.map((f) => {
              const info = fontInfo[f];
              return (
                <div key={f} className="rounded-lg border p-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium">{info.label}</p>
                    <span className={info.loaded ? "tag-supplied" : "tag-proposal"}>
                      {info.loaded ? "Loaded from Google Fonts" : "Fallback in preview"}
                    </span>
                  </div>
                  <p className="mt-2 text-muted-foreground">{info.licence}</p>
                  <p className="mt-2 text-muted-foreground">
                    <b className="text-foreground">Backup:</b> {info.backup}
                  </p>
                  {!info.loaded && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      {fileRequiredNote}. Currently displayed with{" "}
                      <b className="text-foreground">{info.displayed}</b>.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
