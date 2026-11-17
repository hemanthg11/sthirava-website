import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, Qualifier, SectionHead } from "@/components/site/ui";
import { pillars } from "@/components/site/pillars";
import { pageHead } from "@/components/site/meta";

export const Route = createFileRoute("/_site/platform")({
  head: () =>
    pageHead(
      "Platform — Sthirava AI assurance",
      "Systematic examination of AI-enabled systems across five pillars: Risk, Reliability, Data, Explainability and Governance.",
      "/platform",
    ),
  component: Platform,
});

const details: Record<string, string[]> = {
  risk: [
    "Bias and fairness signals across relevant groups",
    "Harmful or unsafe outputs",
    "Security and robustness under adversarial or unexpected input",
    "Overall risk exposure in the intended context of use",
  ],
  reliability: [
    "Accuracy and performance, where measurable",
    "Robustness to perturbation and changing conditions",
    "Consistency of behaviour across runs and versions",
    "Readiness for drift detection and ongoing monitoring",
  ],
  data: [
    "Quality and completeness",
    "Representativeness of the populations served",
    "Integrity and lineage",
    "Privacy exposure — where evidence and access support it",
  ],
  explainability: [
    "Interpretability of model behaviour",
    "Rationale behind individual decisions",
    "Feature influence and sensitivity",
    "Transparency to users and reviewers",
  ],
  governance: [
    "Documentation and intended-use statements",
    "Validation evidence",
    "Human oversight arrangements",
    "Traceability, issue and remediation records",
  ],
};

const outputs = [
  "AI Health Check",
  "Pillar-level health and score views",
  "Risk reports",
  "Evidence records",
  "Findings register",
  "Recommendations and remediation actions",
  "Assurance levels",
];

function Platform() {
  return (
    <>
      <PageHero eyebrow="Platform" title="A structured view of AI trust.">
        <p>
          Sthirava supports the systematic examination of AI-enabled systems across five pillars.
          Each pillar brings together the tests, observations and records relevant to it, so
          findings can be traced back to their evidence.
        </p>
      </PageHero>
      <section className="py-16 md:py-20">
        <div className="site-gutter space-y-6">
          {pillars.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className="scroll-mt-28 grid gap-6 rounded-xl border border-ink/10 p-6 md:grid-cols-[16rem_1fr] md:p-8"
            >
              <div>
                <p.icon className="h-7 w-7 text-mblue" strokeWidth={1.5} aria-hidden="true" />
                <h2 className="mt-3 text-2xl font-semibold">{p.name}</h2>
                <p className="mt-2 text-sm text-ink/70">{p.short}</p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {(details[p.id] ?? []).map((d) => (
                  <li key={d} className="flex gap-3 text-ink/85">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-coral"
                      aria-hidden="true"
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-mist py-16 md:py-20">
        <div className="site-gutter">
          <SectionHead
            eyebrow="Outputs"
            title="What an assessment produces."
            intro="Results depend on the type of system, the evidence available and the tests applied."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {outputs.map((o) => (
              <li key={o} className="rounded-lg bg-white p-5 font-medium">
                {o}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Qualifier>
              Outputs are evidence-based assessments within an agreed scope, level of access and
              data. They are not statutory certification or accreditation, and they do not guarantee
              regulatory compliance or model performance.
            </Qualifier>
          </div>
        </div>
      </section>
      <CtaBand title="Walk through the platform with our team." />
    </>
  );
}
