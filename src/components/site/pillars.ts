import { ShieldAlert, Activity, Database, Lightbulb, ClipboardCheck } from "lucide-react";

export const pillars = [
  {
    id: "risk",
    name: "Risk",
    icon: ShieldAlert,
    short: "Bias and fairness signals, harmful outputs, robustness and risk exposure.",
  },
  {
    id: "reliability",
    name: "Reliability",
    icon: Activity,
    short: "Performance where measurable, consistency and readiness for drift monitoring.",
  },
  {
    id: "data",
    name: "Data",
    icon: Database,
    short: "Quality, completeness, representativeness, integrity and privacy exposure.",
  },
  {
    id: "explainability",
    name: "Explainability",
    icon: Lightbulb,
    short: "Interpretability, decision rationale, feature influence and transparency.",
  },
  {
    id: "governance",
    name: "Governance",
    icon: ClipboardCheck,
    short: "Documentation, validation evidence, oversight and traceability.",
  },
] as const;

export const stages = [
  {
    n: 1,
    name: "Scope",
    short: "Define the system, its intended use, risk context and the evidence available.",
  },
  {
    n: 2,
    name: "Evaluate",
    short: "Run relevant screening and deeper tests matched to the level of access.",
  },
  {
    n: 3,
    name: "Analyze",
    short: "Interpret results and record evidence, limitations and confidence.",
  },
  {
    n: 4,
    name: "Improve",
    short: "Prioritise findings into practical recommendations and reassessment.",
  },
] as const;
