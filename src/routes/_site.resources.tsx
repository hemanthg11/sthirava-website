import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CtaBand, PageHero } from "@/components/site/ui";
import { pageHead } from "@/components/site/meta";

export const Route = createFileRoute("/_site/resources")({
  head: () =>
    pageHead(
      "Resources — Sthirava perspectives on trustworthy AI",
      "Editorial concepts on AI assurance, model fairness, explainability, governance and AI in lending.",
      "/resources",
    ),
  component: Resources,
});

const cats = [
  "All",
  "AI assurance fundamentals",
  "Model risk & fairness",
  "Explainability & reliability",
  "AI governance",
  "Lendingtech AI",
];
const topics = [
  {
    cat: "AI assurance fundamentals",
    title: "What an AI health check should examine",
    text: "The questions a first-pass review of an AI system needs to answer.",
    outline: [
      "Defining scope and intended use",
      "Signals across five pillars",
      "Stating limitations",
    ],
  },
  {
    cat: "Model risk & fairness",
    title: "Fairness testing in credit scoring",
    text: "Approaches to examining outcome disparities in scoring models.",
    outline: ["Choosing comparison groups", "Common fairness measures", "Interpreting trade-offs"],
  },
  {
    cat: "Lendingtech AI",
    title: "Understanding proxy attributes in lending models",
    text: "How seemingly neutral features can stand in for protected characteristics.",
    outline: ["What makes a proxy", "Detection approaches", "Mitigation options"],
  },
  {
    cat: "Explainability & reliability",
    title: "Interpreting model reliability beyond accuracy",
    text: "Why consistency, robustness and drift matter as much as headline metrics.",
    outline: ["Limits of accuracy", "Consistency and robustness", "Monitoring readiness"],
  },
  {
    cat: "AI governance",
    title: "Building evidence trails for AI governance",
    text: "Keeping records that let reviewers trace conclusions to their evidence.",
    outline: ["What to record", "Linking findings to tests", "Remediation records"],
  },
];

function Resources() {
  const [cat, setCat] = useState("All");
  const list = topics.filter((t) => cat === "All" || t.cat === cat);
  return (
    <>
      <PageHero eyebrow="Resources" title="Perspectives on trustworthy AI.">
        <p>
          A planned library of editorial topics. The items below are sample topics, not published
          articles.
        </p>
      </PageHero>
      <section className="py-16 md:py-20">
        <div className="site-gutter">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-sm ${cat === c ? "border-ink bg-ink text-white" : "border-ink/20 text-ink"}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {list.map((t) => (
              <article key={t.title} className="rounded-xl border border-ink/10 p-6">
                <p className="text-xs font-semibold tracking-wider text-mblue uppercase">
                  Sample topic · {t.cat}
                </p>
                <h2 className="mt-2 text-lg font-semibold">{t.title}</h2>
                <p className="mt-2 text-sm text-ink/75">{t.text}</p>
                <details className="mt-4 text-sm">
                  <summary className="cursor-pointer font-medium">Show outline</summary>
                  <p className="mt-2 text-xs text-ink/60">Outline — editorial concept</p>
                  <ul className="mt-1 list-disc pl-5 text-ink/80">
                    {t.outline.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Want to discuss a topic in depth?" />
    </>
  );
}
