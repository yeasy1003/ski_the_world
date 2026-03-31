import type { Metadata } from "next";

import { getDictionary } from "@/src/lib/dictionary";
import { getCurrentLocale } from "@/src/lib/server-locale";
import { getPlanningPrinciples, getSampleItinerary } from "@/src/lib/site-data";

export const metadata: Metadata = {
  title: "Plan"
};

export default async function PlanPage() {
  const locale = await getCurrentLocale();
  const dictionary = getDictionary(locale);
  const planningPrinciples = getPlanningPrinciples(locale);
  const sampleItinerary = getSampleItinerary(locale);

  return (
    <main className="page">
      <section className="page-hero">
        <div className="page-copy">
          <span className="eyebrow">{dictionary.plan.eyebrow}</span>
          <h1>{dictionary.plan.title}</h1>
          <p className="lede">{dictionary.plan.lede}</p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>{dictionary.plan.principlesTitle}</h2>
          <p>{dictionary.plan.principlesBody}</p>
        </div>

        <div className="card-grid">
          {planningPrinciples.map((principle) => (
            <article className="panel" key={principle.title}>
              <div className="card-title-row">
                <h3>{principle.title}</h3>
                <span className="accent-chip">{dictionary.common.heuristic}</span>
              </div>
              <p className="muted">{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section split-grid">
        <article className="panel">
          <div className="section-heading">
            <h2>{dictionary.plan.inputsTitle}</h2>
            <p>{dictionary.plan.inputsBody}</p>
          </div>
          <div className="timeline-list">
            {dictionary.plan.inputs.map((item) => (
              <div className="timeline-item" key={item.title}>
                <h3>{item.title}</h3>
                <p className="muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="section-heading">
            <h2>{dictionary.plan.outputTitle}</h2>
            <p>{dictionary.plan.outputBody}</p>
          </div>
          <div className="itinerary-grid">
            {sampleItinerary.map((item) => (
              <article className="itinerary-card" key={item.day}>
                <div className="card-title-row">
                  <h3>{item.title}</h3>
                  <span className="tag">{item.day}</span>
                </div>
                <p className="muted">{item.detail}</p>
              </article>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
