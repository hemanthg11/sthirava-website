import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, Qualifier, SectionHead } from "@/components/site/ui";
import { pageHead } from "@/components/site/meta";

export const Route = createFileRoute("/_site/use-cases")({
  head: () =>
    pageHead(
      "Use cases — Sthirava AI assurance for lending",
      "Assess AI in lending and fintech: credit scoring fairness, underwriting, identity verification, fraud detection and borrower-facing LLMs.",
      "/use-cases",
    ),
  component: UseCases,
});

type Row = [string, string, string, string, string];
const cases: { id: string; title: string; rows: Row }[] = [
  {
    id: "loan-approval",
    title: "Loan approval fairness and borrower ranking",
    rows: [
      "Disparities in approval and ranking outcomes across groups",
      "Stability of rankings across retraining and inputs",
      "Representativeness of historical approval data",
      "Factors driving individual approve/decline outcomes",
      "Policy documentation and review of ranking logic",
    ],
  },
  {
    id: "credit-scoring",
    title: "Credit scoring bias and proxy attributes",
    rows: [
      "Proxy attributes that may stand in for protected characteristics",
      "Score consistency across segments and over time",
      "Feature quality, missingness and lineage",
      "Feature influence on scores",
      "Validation records and change history",
    ],
  },
  {
    id: "underwriting",
    title: "Underwriting, affordability and policy decisions",
    rows: [
      "Exposure from automated affordability judgements",
      "Alignment of model outputs with stated policy rules",
      "Completeness of income and expense inputs",
      "Rationale available for each decision",
      "Human override and escalation records",
    ],
  },
  {
    id: "identity-verification",
    title: "Identity verification and document processing",
    rows: [
      "Error patterns across document types and demographics",
      "Robustness to image quality and tampering attempts",
      "Training data coverage and privacy exposure",
      "Reasons recorded for rejections",
      "Exception handling and audit trail",
    ],
  },
  {
    id: "fraud-detection",
    title: "Fraud detection, anomaly detection and transaction monitoring",
    rows: [
      "False-positive burden on particular customer groups",
      "Detection performance and drift readiness",
      "Label quality and class imbalance",
      "Signals contributing to alerts",
      "Alert review and tuning records",
    ],
  },
  {
    id: "portfolio-risk",
    title: "Portfolio risk, default prediction and early-warning systems",
    rows: [
      "Concentration of risk from model error",
      "Calibration and behaviour under changing conditions",
      "Data recency and representativeness",
      "Drivers of risk signals",
      "Model inventory and monitoring evidence",
    ],
  },
  {
    id: "customer-service-llm",
    title: "Customer-service LLMs and borrower-facing communications",
    rows: [
      "Harmful, misleading or unsafe responses",
      "Consistency of answers to equivalent questions",
      "Exposure of personal data in prompts and outputs",
      "Traceability of answers to approved content",
      "Escalation to humans and conversation records",
    ],
  },
];
const dims = ["Risk", "Reliability", "Data", "Explainability", "Governance"];

const adjacent = [
  { id: "lending", name: "Lending & Credit", text: "Our initial focus, covered in detail above." },
  {
    id: "customer-experience",
    name: "Customer Experience",
    text: "Customer-facing assistants beyond lending — a relevant adjacent application.",
  },
  {
    id: "fraud-risk",
    name: "Fraud & Risk",
    text: "Detection and risk systems outside lending — a planned area of expansion.",
  },
  {
    id: "compliance-governance",
    name: "Compliance & Governance",
    text: "Organising evidence, traceability and oversight across AI systems — an adjacent application.",
  },
];

function UseCases() {
  return (
    <>
      <PageHero eyebrow="Use cases" title="Assess AI where the decisions matter.">
        <p>
          Our initial focus is lending technology and fintech, where AI influences who is approved,
          how risk is priced and how borrowers are treated. The first version of the platform is
          built for these lending use cases.
        </p>
      </PageHero>
      <section id="lending" className="scroll-mt-28 py-16 md:py-20">
        <div className="site-gutter">
          <SectionHead
            eyebrow="Lending & Credit"
            title="Lendingtech use cases"
            intro="For each use case, what could be examined across the five pillars. The tests applied depend on the system, the evidence available and the level of access; not every test is automated or currently deployed."
          />
          <div className="mt-10 space-y-6">
            {cases.map((c) => (
              <article
                key={c.id}
                id={c.id}
                className="scroll-mt-28 rounded-xl border border-ink/10 p-6 md:p-8"
              >
                <h3 className="text-xl font-semibold">{c.title}</h3>
                <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {c.rows.map((r, i) => (
                    <div key={dims[i]} className="rounded-lg bg-mist p-4">
                      <dt className="text-xs font-semibold tracking-wider text-mblue uppercase">
                        {dims[i]}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-ink/85">{r}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Qualifier>
              Sthirava assesses AI systems. It does not make credit decisions or issue financial
              ratings.
            </Qualifier>
          </div>
        </div>
      </section>
      <section className="bg-mist py-16 md:py-20">
        <div className="site-gutter">
          <SectionHead
            eyebrow="Beyond lending"
            title="Adjacent applications"
            intro="These areas share many of the same assurance questions. They are described here as relevant applications or future expansion, not as complete, validated modules."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {adjacent.slice(1).map((a) => (
              <div key={a.id} id={a.id} className="scroll-mt-28 rounded-xl bg-white p-6">
                <h3 className="text-lg font-semibold">{a.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Discuss the AI systems in your lending stack." />
    </>
  );
}
