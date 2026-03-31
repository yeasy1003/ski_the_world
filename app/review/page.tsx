import type { Metadata } from "next";
import { unstable_noStore as noStore } from "next/cache";

import { ComparisonBars } from "@/src/components/comparison-bars";
import { getComparisonMetrics, getReviewInsights, getSeasonSummaries } from "@/src/db/queries";
import { getDictionary } from "@/src/lib/dictionary";
import { getCurrentLocale } from "@/src/lib/server-locale";

export const metadata: Metadata = {
  title: "Review"
};

export default async function ReviewPage() {
  noStore();
  const locale = await getCurrentLocale();
  const dictionary = getDictionary(locale);

  const [seasonSummaries, comparisonMetrics, reviewInsights] = await Promise.all([
    getSeasonSummaries(locale),
    getComparisonMetrics(locale),
    getReviewInsights(locale)
  ]);

  return (
    <main className="page">
      <section className="page-hero">
        <div className="page-copy">
          <span className="eyebrow">{dictionary.review.eyebrow}</span>
          <h1>{dictionary.review.title}</h1>
          <p className="lede">{dictionary.review.lede}</p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>{dictionary.review.seasonCardsTitle}</h2>
          <p>{dictionary.review.seasonCardsBody}</p>
        </div>

        <div className="season-grid">
          {seasonSummaries.map((season) => (
            <article className="season-card" key={season.season}>
              <div className="season-topline">
                <span>{season.season}</span>
                <span>{season.favorite}</span>
              </div>
              <div className="season-metrics">
                <div className="season-metric">
                  <span>{dictionary.review.metrics.skiDays}</span>
                  <strong>{season.skiDays}</strong>
                </div>
                <div className="season-metric">
                  <span>{dictionary.review.metrics.totalTime}</span>
                  <strong>{season.duration}</strong>
                </div>
                <div className="season-metric">
                  <span>{dictionary.review.metrics.distance}</span>
                  <strong>{season.distance}</strong>
                </div>
                <div className="season-metric">
                  <span>{dictionary.review.metrics.effective}</span>
                  <strong>{season.effective}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>{dictionary.review.comparisonTitle}</h2>
          <p>{dictionary.review.comparisonBody}</p>
        </div>

        {comparisonMetrics.length > 0 ? (
          <ComparisonBars locale={locale} metrics={comparisonMetrics} />
        ) : (
          <article className="panel">
            <p className="muted">{dictionary.review.comparisonEmpty}</p>
          </article>
        )}
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>{dictionary.review.machineTitle}</h2>
          <p>{dictionary.review.machineBody}</p>
        </div>

        <article className="panel">
          <div className="insight-list">
            {reviewInsights.map((insight) => (
              <div className="insight-item" key={insight}>
                <h3>{dictionary.common.insight}</h3>
                <p className="muted">{insight}</p>
              </div>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
