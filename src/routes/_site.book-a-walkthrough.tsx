import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageHero, Qualifier, btnPrimary } from "@/components/site/ui";
import { pageHead } from "@/components/site/meta";

export const Route = createFileRoute("/_site/book-a-walkthrough")({
  head: () =>
    pageHead(
      "Book a walkthrough — Sthirava",
      "Talk through your AI assurance needs: the platform, your AI system, available evidence and potential assessment scope.",
      "/book-a-walkthrough",
    ),
  component: Book,
});

const field = "mt-1 w-full rounded-md border border-ink/25 bg-white px-3 py-2.5 text-ink";

function Book() {
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (e.currentTarget.reportValidity()) setDone(true);
  };
  return (
    <>
      <PageHero eyebrow="Book a walkthrough" title="Talk through your AI assurance needs.">
        <p>
          A walkthrough can cover the platform, the AI system you have in mind, the evidence and
          access available, and what an assessment scope could look like.
        </p>
      </PageHero>
      <section className="py-16">
        <div className="site-gutter max-w-2xl">
          <Qualifier>
            Demo form — not connected to a backend yet. Please don't include sensitive datasets,
            credentials or model secrets.
          </Qualifier>
          {done ? (
            <div role="status" className="mt-8 rounded-xl bg-mist p-6">
              <h2 className="text-xl font-semibold">Thanks — form completed.</h2>
              <p className="mt-2 text-ink/80">
                This is a demo: your details were not sent or stored.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Name
                <input required maxLength={100} name="name" autoComplete="name" className={field} />
              </label>
              <label className="text-sm font-medium">
                Work email
                <input
                  required
                  type="email"
                  maxLength={255}
                  name="email"
                  autoComplete="email"
                  className={field}
                />
              </label>
              <label className="text-sm font-medium">
                Organisation
                <input
                  required
                  maxLength={150}
                  name="org"
                  autoComplete="organization"
                  className={field}
                />
              </label>
              <label className="text-sm font-medium">
                Role
                <input maxLength={100} name="role" className={field} />
              </label>
              <label className="text-sm font-medium">
                AI system type
                <select name="system" className={field} defaultValue="">
                  <option value="" disabled>
                    Select…
                  </option>
                  <option>Credit scoring / underwriting</option>
                  <option>Identity verification</option>
                  <option>Fraud / anomaly detection</option>
                  <option>Customer-facing LLM / assistant</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="text-sm font-medium">
                Assessment interest
                <select name="interest" className={field} defaultValue="">
                  <option value="" disabled>
                    Select…
                  </option>
                  <option>AI health check</option>
                  <option>Fairness and bias</option>
                  <option>Reliability and robustness</option>
                  <option>Governance evidence</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Message
                <textarea name="message" maxLength={1000} rows={5} className={field} />
              </label>
              <button type="submit" className={`${btnPrimary} sm:col-span-2 sm:justify-self-start`}>
                Submit (demo)
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
