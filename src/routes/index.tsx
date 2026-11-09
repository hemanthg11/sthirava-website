import { createFileRoute } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import { LayoutGrid, Monitor, Info, Star } from "lucide-react";
import { palettes, paletteVars, shortlist, type Palette } from "@/lib/palettes";
import { Lockup } from "@/components/brand/Logo";
import { HomePreview } from "@/components/brand/HomePreview";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "sthirava — Brand Palette Studio" },
      { name: "description", content: "Compare color systems across the same sthirava identity and homepage." },
      { property: "og:title", content: "sthirava — Brand Palette Studio" },
      { property: "og:description", content: "Compare color systems across the same identity and homepage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Studio,
});

const Tag = ({ p }: { p: Palette }) => (
  <span className={p.origin === "proposal" ? "tag-proposal" : "tag-supplied"}>{p.origin === "proposal" ? "NEW proposal" : "User-supplied"}</span>
);

function Toggle({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <button onClick={() => set(!on)} className="flex items-center gap-2 text-sm text-foreground" aria-pressed={on}>
      <span className={`relative h-5 w-9 rounded-full transition-colors ${on ? "bg-primary" : "bg-border"}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition-all ${on ? "left-[18px]" : "left-0.5"}`} />
      </span>
      {label}
    </button>
  );
}

function Swatches({ p, compact }: { p: Palette; compact?: boolean }) {
  return (
    <div className={compact ? "flex h-8 overflow-hidden rounded-md border" : "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"}>
      {p.swatches.map((s) =>
        compact ? (
          <div key={s.hex + s.role} className="flex-1" style={{ background: s.hex }} title={`${s.role}: ${s.hex}`} />
        ) : (
          <div key={s.hex + s.role} className="overflow-hidden rounded-lg border bg-card">
            <div className="h-14" style={{ background: s.hex }} />
            <div className="p-2.5">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.role}</p>
              <p className="text-sm font-medium">{s.name}</p>
              <p className="font-mono text-xs text-muted-foreground">{s.hex}</p>
              {s.added && <p className="mt-1 text-[10px] text-muted-foreground">{s.optional ? "optional, added" : "added UI role"}</p>}
            </div>
          </div>
        ),
      )}
    </div>
  );
}

function Studio() {
  const [id, setId] = useState(palettes[0]!.id);
  const [mode, setMode] = useState<"preview" | "compare">("preview");
  const [variant, setVariant] = useState<"A2" | "A3">("A3");
  const [accentVa, setAccentVa] = useState(false);
  const [divider, setDivider] = useState(true);
  const p = palettes.find((x) => x.id === id)!;
  const vars = paletteVars(p) as CSSProperties;

  return (
    <div className="min-h-screen bg-background font-body">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight">sthirava — Brand Palette Studio</h1>
            <p className="mt-1 text-sm text-muted-foreground">Compare color systems across the same identity and homepage.</p>
          </div>
          <div className="flex rounded-lg border bg-muted p-1">
            {([["preview", Monitor, "Homepage preview"], ["compare", LayoutGrid, "Compare all"]] as const).map(([m, Icon, l]) => (
              <button key={m} onClick={() => setMode(m)} className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm ${mode === m ? "bg-card shadow-sm" : "text-muted-foreground"}`}>
                <Icon className="h-4 w-4" />{l}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-10 px-6 py-8">
        <section>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Palettes</h2>
            <div className="flex flex-wrap gap-5">
              <Toggle label="Accent on “va”" on={accentVa} set={setAccentVa} />
              <Toggle label="Divider (optional)" on={divider} set={setDivider} />
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {palettes.map((x) => (
              <button key={x.id} onClick={() => setId(x.id)} className={`min-w-[170px] rounded-lg border bg-card p-2.5 text-left transition ${x.id === id ? "ring-2 ring-primary" : "hover:border-foreground/30"}`}>
                <Swatches p={x} compact />
                <p className="mt-2 text-xs font-medium leading-tight">{x.name}</p>
                <p className="mt-1"><Tag p={x} /></p>
              </button>
            ))}
          </div>
        </section>

        {mode === "compare" ? (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {palettes.map((x) => (
              <div key={x.id} style={paletteVars(x) as CSSProperties} className="overflow-hidden rounded-xl border bg-card shadow-sm">
                <div className="space-y-4 bg-b-canvas p-5">
                  <Lockup variant="A2" accentVa={accentVa} divider={divider} size="sm" />
                  <Lockup variant="A3" accentVa={accentVa} divider={divider} size="sm" />
                </div>
                <div className="flex h-10"><div className="flex-[3] bg-b-ink" /><div className="flex-[3] bg-b-primary" /><div className="flex-[2] bg-b-secondary" /><div className="flex-1 bg-b-accent" /><div className="flex-[2] bg-b-soft" /></div>
                <div className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2"><p className="text-sm font-medium">{x.name}</p><Tag p={x} /></div>
                  <p className="font-mono text-[11px] text-muted-foreground">{x.swatches.map((s) => s.hex).join(" · ")}</p>
                  <button onClick={() => { setId(x.id); setMode("preview"); }} className="text-sm font-medium text-primary underline-offset-4 hover:underline">Open homepage preview →</button>
                </div>
              </div>
            ))}
          </section>
        ) : (
          <div style={vars} className="space-y-10">
            <section className="rounded-xl border bg-card p-6 shadow-sm">
              <div className="mb-5 flex flex-wrap items-center gap-3"><h2 className="font-display text-xl font-semibold">{p.name}</h2><Tag p={p} /></div>
              <p className="mb-5 text-sm text-muted-foreground">{p.note}</p>
              <Swatches p={p} />
            </section>

            <section className="grid gap-4 md:grid-cols-2">
              {(["A2", "A3"] as const).map((v) => (
                <div key={v} className="rounded-xl border bg-card shadow-sm">
                  <div className="flex items-center justify-between border-b px-5 py-3 text-sm">
                    <span className="font-medium">{v} — {v === "A2" ? "heavier, balanced wordmark" : "thinner, contemporary wordmark"}</span>
                  </div>
                  <div className="flex min-h-40 items-center justify-center bg-b-canvas p-8"><Lockup variant={v} accentVa={accentVa} divider={divider} size="lg" /></div>
                  <div className="grid grid-cols-2">
                    <div className="flex items-center justify-center bg-b-soft p-5"><Lockup variant={v} accentVa={false} divider={divider} size="sm" /></div>
                    <div className="flex items-center justify-center bg-b-ink p-5"><div className="[--b-ink:#FFFFFF] [--b-va:var(--b-accent)]"><Lockup variant={v} accentVa={accentVa} divider={divider} size="sm" /></div></div>
                  </div>
                </div>
              ))}
              <p className="text-xs text-muted-foreground md:col-span-2">Direction mockups: the stack symbol and wordmarks approximate the A2/A3 references and are not exact reproductions. Symbol geometry is fixed across all palettes.</p>
            </section>

            <section>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Homepage preview</h2>
                <div className="flex rounded-lg border bg-muted p-1">
                  {(["A2", "A3"] as const).map((v) => (
                    <button key={v} onClick={() => setVariant(v)} className={`rounded-md px-3 py-1 text-sm ${variant === v ? "bg-card shadow-sm" : "text-muted-foreground"}`}>Logo {v}</button>
                  ))}
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border shadow-lg">
                <HomePreview variant={variant} accentVa={accentVa} divider={divider} />
              </div>
            </section>
          </div>
        )}

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border bg-card p-6">
            <h2 className="flex items-center gap-2 font-semibold"><Info className="h-4 w-4 text-muted-foreground" />How to judge the palettes</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><b className="text-foreground">Stability</b> — does it feel calm and dependable, not trendy?</li>
              <li><b className="text-foreground">Depth</b> — do dark sections feel rich, and light sections layered?</li>
              <li><b className="text-foreground">Evidence</b> — does it read as precise and analytical?</li>
              <li><b className="text-foreground">Typography & readability</b> — check body text, eyebrows and A3’s thin strokes.</li>
              <li><b className="text-foreground">Light vs dark</b> — compare the methodology band and footer against the canvas.</li>
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <h2 className="flex items-center gap-2 font-semibold"><Star className="h-4 w-4 text-muted-foreground" />Suggested shortlist</h2>
            <p className="mt-1 text-xs text-muted-foreground">Recommendations for discussion — not a decision.</p>
            <ol className="mt-4 space-y-2">
              {shortlist.map((sid, i) => {
                const x = palettes.find((q) => q.id === sid)!;
                return (
                  <li key={sid}>
                    <button onClick={() => { setId(sid); setMode("preview"); }} className="flex w-full items-center gap-3 rounded-lg border p-2.5 text-left text-sm hover:bg-muted">
                      <span className="text-muted-foreground">{i + 1}</span>
                      <div className="w-24"><Swatches p={x} compact /></div>
                      <span className="flex-1 font-medium">{x.name}</span>
                      <Tag p={x} />
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      </main>
    </div>
  );
}
