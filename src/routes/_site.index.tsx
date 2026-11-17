import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileSearch, Eye, ListChecks } from "lucide-react";
import { StackIllustration } from "@/components/site/StackIllustration";
import { CtaBand, Eyebrow, SectionHead, btnPrimary, btnSecondary } from "@/components/site/ui";
import { pillars, stages } from "@/components/site/pillars";
import { pageHead } from "@/components/site/meta";

export const Route = createFileRoute("/_site/")({
  head: () =>
    pageHead(
      "Sthirava — Build, evaluate and assure trustworthy AI",
      "A structured AI assurance platform to examine AI systems beyond surface performance — from early pilots to production.",
      "/",
    ),
  component: Home,
});

const attributes = [
  {
    name: "Stability",
    text: "Consistent behaviour examined across conditions, versions and time.",
  },
  {
    name: "Depth",
    text: "Examination beyond headline accuracy into failure modes and edge cases.",
  },
  { name: "Evidence", text: "Findings grounded in documented tests and observations." },
];

const useCases = [
  {
    id: "lending",
    name: "Lending & Credit",
    text: "Examine AI used in scoring, underwriting, identity checks and borrower decisions.",
  },
  {
    id: "customer-experience",
    name: "Customer Experience",
    text: "Evaluate customer-facing assistants and AI-driven interactions.",
  },
  {
    id: "fraud-risk",
    name: "Fraud & Risk",
    text: "Examine detection systems, anomaly signals and model reliability.",
  },
  {
    id: "compliance-governance",
    name: "Compliance & Governance",
    text: "Organise evidence, traceability and oversight.",
  },
];

const why = [
  {
    icon: FileSearch,
    name: "Evidence-based assessment",
    text: "Conclusions linked to tests, observations and records.",
  },
  {
    icon: Eye,
    name: "Transparent limitations",
    text: "State what was assessed, what wasn't, and where confidence is limited.",
  },
  {
    icon: ListChecks,
    name: "Actionable findings",
    text: "Turn observations into prioritised next steps.",
  },
];

function Home() {
  return (
    <>
      <section className="bg-white">
        <div className="site-gutter grid items-center gap-12 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <Eyebrow>AI Trust &amp; Assurance</Eyebrow>
            <h1 className="mt-5 text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Build, evaluate and assure trustworthy AI.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
              A structured assurance platform to examine AI systems beyond surface performance —
              from early pilots to production.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/platform" className={btnPrimary}>
                Explore the platform <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/book-a-walkthrough" className={btnSecondary}>
                Talk to our team
              </Link>
            </div>
          </div>
          <div className="rounded-2xl bg-mist p-8 md:p-12">
            <StackIllustration className="mx-auto w-full max-w-xs" />
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-mist">
        <div className="site-gutter grid gap-px py-0 md:grid-cols-3">
          {attributes.map((a) => (
            <div key={a.name} className="py-8 md:px-8 md:first:pl-0">
              <h2 className="text-lg font-semibold">{a.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{a.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="site-gutter">
          <SectionHead
            eyebrow="Platform"
            title="Five dimensions of assurance, one structured view."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {pillars.map((p) => (
              <Link
                key={p.id}
                to="/platform"
                hash={p.id}
                className="group rounded-xl border border-ink/10 bg-white p-6 transition-colors hover:border-mblue"
              >
                <p.icon className="h-6 w-6 text-mblue" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{p.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-24">
        <div className="site-gutter">
          <SectionHead eyebrow="Methodology" title="Scope → Evaluate → Analyze → Improve" />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((s) => (
              <li key={s.n} className="rounded-xl bg-white p-6">
                <span className="text-sm font-semibold text-mblue">0{s.n}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{s.short}</p>
              </li>
            ))}
          </ol>
          <Link to="/methodology" className={`${btnSecondary} mt-8`}>
            See the methodology <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="site-gutter">
          <SectionHead eyebrow="Use cases" title="Where AI decisions carry weight." />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {useCases.map((u) => (
              <Link
                key={u.id}
                to="/use-cases"
                hash={u.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-ink/10 p-6 transition-colors hover:border-mblue"
              >
                <div>
                  <h3 className="text-lg font-semibold">{u.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{u.text}</p>
                </div>
                <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-mblue" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-mist py-20 md:py-24">
        <div className="site-gutter">
          <SectionHead eyebrow="Why Sthirava" title="Assurance you can examine." />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {why.map((w) => (
              <div key={w.name}>
                <w.icon className="h-6 w-6 text-mblue" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold">{w.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="See how your AI systems hold up under examination." />
    </>
  );
}
