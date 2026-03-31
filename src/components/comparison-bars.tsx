import { getDictionary } from "@/src/lib/dictionary";
import type { Locale } from "@/src/lib/locale";
import type { ComparisonMetric } from "@/src/lib/site-data";

type ComparisonBarsProps = {
  locale: Locale;
  metrics: ComparisonMetric[];
};

export function ComparisonBars({ locale, metrics }: ComparisonBarsProps) {
  const dictionary = getDictionary(locale);
  const maxValue = Math.max(...metrics.flatMap((metric) => [metric.current, metric.previous]));

  return (
    <div className="comparison-list">
      {metrics.map((metric) => {
        const currentWidth = `${(metric.current / maxValue) * 100}%`;
        const previousWidth = `${(metric.previous / maxValue) * 100}%`;

        return (
          <article className="comparison-card" key={metric.label}>
            <div className="comparison-header">
              <h3>{metric.label}</h3>
              <p>{metric.summary}</p>
            </div>

            <div className="bar-stack">
              <div>
                <div className="bar-label">
                  <span>{dictionary.common.current}</span>
                  <strong>
                    {metric.current} {metric.unit}
                  </strong>
                </div>
                <div className="bar-track">
                  <div className="bar-fill current" style={{ width: currentWidth }} />
                </div>
              </div>

              <div>
                <div className="bar-label">
                  <span>{dictionary.common.previous}</span>
                  <strong>
                    {metric.previous} {metric.unit}
                  </strong>
                </div>
                <div className="bar-track">
                  <div className="bar-fill previous" style={{ width: previousWidth }} />
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
