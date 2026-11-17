import { ArrowRight, ShieldCheck, Gauge, Database, Eye, Landmark } from "lucide-react";
import { Lockup, StackLayers, type MonogramOptions } from "./Logo";
import { type CSSProperties } from "react";
import { logoBacking, previewVars } from "@/lib/identity";
import { type Palette } from "@/lib/palettes";

function Motif({ dark, ...options }: MonogramOptions & { dark: boolean }) {
  return (
    <svg viewBox="0 0 320 260" className="w-full max-w-sm" aria-hidden>
      <rect
        x="20"
        y="20"
        width="280"
        height="220"
        rx="6"
        fill={dark ? logoBacking : "var(--pv-surface)"}
      />
      <g transform="translate(33 10) scale(5.3)">
        <StackLayers {...options} />
      </g>
      <line x1="40" y1="235" x2="280" y2="235" stroke="var(--b-accent)" strokeWidth="2" />
    </svg>
  );
}

const pillars3 = [
  ["Stability", "Consistent behaviour verified across conditions, versions and time."],
  ["Depth", "Examination beyond headline accuracy into failure modes and edge cases."],
  ["Evidence", "Findings grounded in reproducible tests and documented results."],
];
const platform = [
  [ShieldCheck, "Risk", "Identify and prioritise model and deployment risks."],
  [Gauge, "Reliability", "Measure robustness, drift and performance stability."],
  [Database, "Data", "Assess data quality, coverage and representativeness."],
  [Eye, "Explainability", "Understand which factors drive model decisions."],
  [Landmark, "Governance", "Maintain traceable records for oversight and review."],
] as const;
const steps = [
  ["Scope", "Define the system, context and assessment criteria."],
  ["Evaluate", "Run structured tests across agreed dimensions."],
  ["Analyze", "Interpret results and surface material findings."],
  ["Improve", "Translate findings into prioritised actions."],
];
const cases = [
  ["Lending & Credit", "Assess scoring models for stability, fairness signals and explainability."],
  ["Customer Experience", "Evaluate conversational and recommendation systems before scale."],
  ["Fraud & Risk", "Examine detection models for drift, thresholds and blind spots."],
  ["Compliance & Governance", "Support internal review with structured, traceable evidence."],
];
const why = [
  ["Evidence-based assessment", "Every conclusion links back to a test, dataset or observation."],
  [
    "Transparent limitations",
    "We state what was tested, what wasn't, and where confidence is lower.",
  ],
  ["Actionable findings", "Results are framed as concrete next steps for your teams."],
];

const Eyebrow = ({ children }: { children: string }) => (
  <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-pv-link">
    <span className="h-px w-6 bg-b-accent" />
    {children}
  </p>
);

export function HomePreview({
  variant,
  accentVa,
  divider,
  monogram = 1,
  palette,
  dark = false,
  vaColor,
}: {
  variant: "A2" | "A3";
  accentVa: boolean;
  divider: boolean;
  palette: Palette;
  dark?: boolean;
  vaColor?: string | undefined;
} & MonogramOptions) {
  return (
    <div
      data-appearance={dark ? "dark" : "light"}
      style={previewVars(palette, dark) as CSSProperties}
      className="homepage-preview bg-pv-canvas font-body text-pv-text"
    >
      <nav className="flex items-center justify-between gap-6 border-b border-pv-text/10 px-6 py-4 md:px-12">
        <a href="#pv-top">
          <Lockup
            variant={variant}
            accentVa={accentVa}
            divider={divider}
            size="sm"
            monogram={monogram}
            vaColor={vaColor}
            backing={dark}
          />
        </a>
        <div className="hidden gap-8 text-sm text-pv-text/75 lg:flex">
          {["Platform", "Use cases", "Methodology", "Resources"].map((l) => (
            <a
              key={l}
              href={`#pv-${l.toLowerCase().replace(" ", "")}`}
              className="hover:text-pv-text"
            >
              {l}
            </a>
          ))}
        </div>
        <a
          href="#pv-cta"
          className="rounded-md bg-b-cta px-4 py-2 text-sm font-medium text-pv-on-cta"
        >
          Book a walkthrough
        </a>
      </nav>

      <section
        id="pv-top"
        className="grid items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28"
      >
        <div>
          <Eyebrow>AI Trust & Assurance</Eyebrow>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
            Build, evaluate and assure trustworthy AI.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-pv-text/70">
            A structured assurance platform to examine AI systems beyond surface performance — from
            early pilots to production.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#pv-platform"
              className="inline-flex items-center gap-2 rounded-md bg-b-cta px-5 py-3 text-sm font-medium text-pv-on-cta"
            >
              Explore the platform <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#pv-cta"
              className="rounded-md border border-pv-text/25 px-5 py-3 text-sm font-medium"
            >
              Talk to our team
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <Motif monogram={monogram} dark={dark} />
        </div>
      </section>

      <section className="grid border-y border-pv-text/10 bg-pv-surface md:grid-cols-3">
        {pillars3.map(([t, d], i) => (
          <div
            key={t}
            className={`px-6 py-10 md:px-12 ${i ? "border-t border-pv-text/10 md:border-l md:border-t-0" : ""}`}
          >
            <span className="mb-4 block h-1 w-8 bg-b-primary" />
            <h3 className="font-display text-xl font-semibold">{t}</h3>
            <p className="mt-2 text-sm text-pv-text/70">{d}</p>
          </div>
        ))}
      </section>

      <section id="pv-platform" className="px-6 py-20 md:px-12">
        <Eyebrow>Platform</Eyebrow>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight">
          Five dimensions of assurance, one structured view.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {platform.map(([Icon, t, d]) => (
            <div key={t} className="rounded-lg border border-pv-text/10 bg-pv-canvas p-5">
              <Icon className="h-5 w-5 text-b-primary" strokeWidth={1.75} />
              <h3 className="mt-4 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-pv-text/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pv-methodology" className="bg-pv-band px-6 py-20 text-pv-on-band md:px-12">
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-pv-on-band/70">
          <span className="h-px w-6 bg-b-accent" />
          Methodology
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight">
          A repeatable assessment cycle.
        </h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-t border-pv-on-band/20 pt-5">
              <span className="text-sm text-b-accent">0{i + 1}</span>
              <h3 className="mt-2 flex items-center gap-2 text-lg font-semibold">
                {t}
                {i < 3 && <ArrowRight className="h-4 w-4 text-pv-on-band/40" />}
              </h3>
              <p className="mt-2 text-sm text-pv-on-band/70">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="pv-usecases" className="px-6 py-20 md:px-12">
        <Eyebrow>Use cases</Eyebrow>
        <h2 className="font-display text-3xl font-semibold tracking-tight">
          Where structured assurance matters.
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {cases.map(([t, d]) => (
            <div
              key={t}
              className="rounded-lg border border-pv-text/10 border-l-4 border-l-b-secondary bg-pv-canvas p-6"
            >
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-pv-text/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pv-resources" className="bg-pv-surface px-6 py-20 md:px-12">
        <Eyebrow>Why Sthirava</Eyebrow>
        <h2 className="font-display text-3xl font-semibold tracking-tight">
          Assurance you can examine.
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {why.map(([t, d]) => (
            <div key={t}>
              <h3 className="flex items-center gap-2 font-semibold">
                <span className="h-2 w-2 bg-b-accent" />
                {t}
              </h3>
              <p className="mt-2 text-sm text-pv-text/70">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pv-cta" className="bg-b-primary px-6 py-16 text-pv-on-brand md:px-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">
            See how your AI systems hold up under examination.
          </h2>
          <a
            href="#pv-top"
            className="rounded-md bg-pv-band px-5 py-3 text-sm font-medium text-pv-on-band ring-1 ring-pv-on-band/20"
          >
            Book a walkthrough
          </a>
        </div>
      </section>
      <footer className="flex flex-col justify-between gap-4 bg-pv-band px-6 py-8 text-sm text-pv-on-band/60 md:flex-row md:px-12">
        <span>© sthirava · AI Trust & Assurance</span>
        <span>Platform · Use cases · Methodology · Resources</span>
      </footer>
    </div>
  );
}
