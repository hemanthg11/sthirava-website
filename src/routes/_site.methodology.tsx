import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, Qualifier, SectionHead } from "@/components/site/ui";
import { pageHead } from "@/components/site/meta";

export const Route = createFileRoute("/_site/methodology")({
  head: () =>
    pageHead(
      "Methodology — Sthirava AI assurance process",
      "A repeatable four-stage process — Scope, Evaluate, Analyze, Improve — producing findings you can examine.",
      "/methodology",
    ),
  component: Methodology,
});

const stages = [
  {
    n: 1,
    name: "Scope",
    text: "Identify the system, its intended use, stakeholders and risk context, and agree what evidence is available and what level of access the assessment will have.",
  },
  {
    n: 2,
    name: "Evaluate",
    text: "Perform relevant screening and deeper tests. What can be tested depends on access: prompt and output-only examination, API-level testing, or deeper model and data access where the engagement and system allow it.",
  },
  {
    n: 3,
    name: "Analyze",
    text: "Interpret metrics and test observations, and record the evidence behind each finding, its limitations and the confidence it warrants.",
  },
  {
    n: 4,
    name: "Improve",
    text: "Prioritise findings into practical recommendations and controls, and plan reassessment to confirm what has changed.",
  },
];

const access = [
  {
    name: "Prompt / output-only",
    text: "Behaviour examined through inputs and outputs. Suited to light screening of hosted or third-party systems.",
  },
  {
    name: "API access",
    text: "Structured, repeatable tests at volume, including consistency and robustness checks.",
  },
  {
    name: "Model and data access",
    text: "Deeper tests of data quality, feature influence and fairness, where the engagement allows.",
  },
];

function Methodology() {
  return (
    <>
      <PageHero eyebrow="Methodology" title="A repeatable process. Findings you can examine.">
        <p>
          Every assessment follows the same four stages, so results can be compared, reviewed and
          repeated.
        </p>
      </PageHero>
      <section className="py-16 md:py-20">
        <ol className="site-gutter grid gap-6 md:grid-cols-2">
          {stages.map((s) => (
            <li key={s.n} className="rounded-xl border border-ink/10 p-6 md:p-8">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
                {s.n}
              </span>
              <h2 className="mt-4 text-2xl font-semibold">{s.name}</h2>
              <p className="mt-3 leading-relaxed text-ink/80">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-mist py-16 md:py-20">
        <div className="site-gutter">
          <SectionHead
            eyebrow="Depth of testing"
            title="Light screens and deeper tests."
            intro="A light screen gives an early view of where attention is needed. Deeper tests examine specific concerns in detail. The depth possible depends on the access agreed."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {access.map((a) => (
              <div key={a.name} className="rounded-xl bg-white p-6">
                <h3 className="text-lg font-semibold">{a.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="site-gutter grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Evidence and traceability</h2>
            <p className="mt-3 leading-relaxed text-ink/80">
              Each finding links to the tests, observations and records behind it, along with the
              stated limitations. Reviewers can see how a conclusion was reached, not just what it
              is.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Scores in context</h2>
            <p className="mt-3 leading-relaxed text-ink/80">
              Risk scores and health scores summarise findings within the agreed scope. They are
              contextual outputs, not certification.
            </p>
          </div>
        </div>
        <div className="site-gutter mt-8">
          <Qualifier>
            Test coverage and automation vary by use case and by the current stage of platform
            development. Not every test in our taxonomy, and not every workflow, is live or
            automated today.
          </Qualifier>
        </div>
      </section>
      <CtaBand title="Talk through how an assessment would work for your system." />
    </>
  );
}
