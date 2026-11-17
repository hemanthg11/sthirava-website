import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-mblue";
export const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-md border border-ink/25 bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase ${light ? "text-white/80" : "text-ink/70"}`}
    >
      <span className="h-1.5 w-1.5 rotate-45 bg-coral" aria-hidden="true" />
      {children}
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-ink/10 bg-mist">
      <div className="site-gutter py-16 md:py-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-semibold tracking-tight md:text-5xl">
          {title}
        </h1>
        <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-ink/80">
          {children}
        </div>
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-3 text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-ink/75 md:text-lg">{intro}</p>}
    </div>
  );
}

export function CtaBand({ title, text }: { title: string; text?: string }) {
  return (
    <section className="bg-ink text-white">
      <div className="site-gutter flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl leading-snug font-semibold md:text-3xl">{title}</h2>
          {text && <p className="mt-3 text-white/75">{text}</p>}
        </div>
        <Link
          to="/book-a-walkthrough"
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-mist"
        >
          Book a walkthrough <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function Qualifier({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border-l-4 border-mblue bg-mist p-5 text-sm leading-relaxed text-ink/85">
      {children}
    </div>
  );
}
