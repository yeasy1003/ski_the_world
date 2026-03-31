import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";

import { ComparisonBars } from "@/src/components/comparison-bars";
import { HomeExperienceDeck } from "@/src/components/home-experience-deck";
import { getComparisonMetrics, getCurrentSeasonSnapshot, listResorts } from "@/src/db/queries";
import { getDictionary } from "@/src/lib/dictionary";
import { getCurrentLocale } from "@/src/lib/server-locale";
import { getFeatureTracks, getImportSteps, getProductPillars } from "@/src/lib/site-data";

export default async function HomePage() {
  noStore();
  const locale = await getCurrentLocale();
  const dictionary = getDictionary(locale);
  const productPillars = getProductPillars(locale);
  const featureTracks = getFeatureTracks(locale);
  const importSteps = getImportSteps(locale);

  const [currentSeason, comparisonMetrics, resorts] = await Promise.all([
    getCurrentSeasonSnapshot(locale),
    getComparisonMetrics(locale),
    listResorts()
  ]);
  const chinaResortCount = resorts.filter((resort) => resort.country === "China").length;
  const launchCopy =
    locale === "zh"
      ? {
          heroLabel: "产品概览",
          heroTitle: "把雪场选择、滑雪记录和雪季洞察，整理成一套连续产品。",
          heroBody: `当前已经整理 ${resorts.length} 座策展雪场，其中 ${chinaResortCount} 座来自崇礼、新疆和东北。产品重点不是做信息大全，而是把出发前判断、雪季中记录和雪季后回顾放进一条连续路径。`,
          destinationBadge: "中国热门雪场库",
          importBadge: "飞书导入与日志合流",
          surfacesLabel: "核心能力",
          surfacesTitle: "首页不再讲概念，而是直接展示产品闭环。",
          surfacesBody: "信息结构围绕用户真实路径展开：先判断去哪滑，再稳定记录，再回看整个雪季。",
          entryTitle: "四个主要入口承接完整旅程。",
          entryBody: "每个入口都承担真实使用，不只是演示页面。"
        }
      : {
          heroLabel: "Product overview",
          heroTitle: "Turn resort selection, ski logging, and season insight into one continuous product.",
          heroBody: `${resorts.length} curated mountains are live, including ${chinaResortCount} domestic destinations across Chongli, Xinjiang, and the Northeast. The product is designed as one connected flow across trip planning, in-season logging, and season review.`,
          destinationBadge: "China destination set",
          importBadge: "Feishu import connected",
          surfacesLabel: "Core capabilities",
          surfacesTitle: "The overview leads with product structure, not presentation filler.",
          surfacesBody: "Each block maps to a real user path: decide where to go, log the day cleanly, and read the season back with clarity.",
          entryTitle: "Four entry points carry the full journey.",
          entryBody: "Each entry is meant for real use, not just demo framing."
        };

  return (
    <main className="page">
      <section className="hero hero-home">
        <div className="hero-copy">
          <span className="eyebrow">{dictionary.home.eyebrow}</span>
          <p className="hero-kicker">ski_the_world</p>
          <h1 className="display">{dictionary.home.title}</h1>
          <p className="lede">{dictionary.home.lede}</p>
          <div className="cta-row">
            <Link className="button" href="/records">
              {dictionary.home.openLogbook}
            </Link>
            <Link className="button button-secondary" href="/resorts">
              {featureTracks[0]?.name ?? "Resorts"}
            </Link>
            <Link className="button button-secondary" href="/review">
              {dictionary.home.seeReview}
            </Link>
          </div>
          <div className="hero-inline-stats">
            <div className="hero-inline-stat">
              <strong>{currentSeason.skiDays}</strong>
              <span>{dictionary.records.skiDays}</span>
            </div>
            <div className="hero-inline-stat">
              <strong>{currentSeason.distance}</strong>
              <span>{dictionary.records.distance}</span>
            </div>
            <div className="hero-inline-stat">
              <strong>{currentSeason.effective}</strong>
              <span>{dictionary.records.effective}</span>
            </div>
          </div>
        </div>

        <div className="overview-stage">
          <article className="hero-panel overview-lead">
            <div className="overview-lead-copy">
              <p className="panel-label">{launchCopy.heroLabel}</p>
              <h2>{launchCopy.heroTitle}</h2>
              <p className="muted">{launchCopy.heroBody}</p>
            </div>

            <div className="overview-track-grid">
              {featureTracks.map((track, index) => (
                <Link className="overview-track-card" href={track.href} key={track.name}>
                  <div className="overview-track-copy">
                    <span className="story-index">{String(index + 1).padStart(2, "0")}</span>
                    <strong>{track.name}</strong>
                    <span>{track.summary}</span>
                  </div>
                  <span className="accent-chip accent-chip-muted">{dictionary.common.open}</span>
                </Link>
              ))}
            </div>

            <div className="overview-badge-row">
              <span className="accent-chip">{launchCopy.destinationBadge}</span>
              <span className="accent-chip accent-chip-muted">{launchCopy.importBadge}</span>
            </div>
          </article>

          <div className="overview-side">
            <aside className="hero-panel hero-panel-primary overview-snapshot">
              <p className="panel-label">{dictionary.home.snapshotTitle}</p>
              <div className="number-grid hero-number-grid">
                <div className="number-card">
                  <span>{dictionary.records.skiDays}</span>
                  <strong>{currentSeason.skiDays}</strong>
                </div>
                <div className="number-card">
                  <span>{dictionary.records.distance}</span>
                  <strong>{currentSeason.distance}</strong>
                </div>
                <div className="number-card">
                  <span>{dictionary.records.effective}</span>
                  <strong>{currentSeason.effective}</strong>
                </div>
                <div className="number-card">
                  <span>{dictionary.common.current}</span>
                  <strong>{currentSeason.favorite}</strong>
                </div>
              </div>
              <p className="hero-panel-note">{dictionary.home.snapshotDays(currentSeason.season)}</p>
            </aside>

            <article className="hero-panel hero-panel-secondary overview-import">
              <p className="panel-label">{dictionary.home.importTitle}</p>
              <div className="hero-stage-copy">
                <h2>{dictionary.home.importBody}</h2>
              </div>
              <div className="hero-metrics">
                {importSteps.map((item) => (
                  <div className="hero-metric hero-metric-compact" key={item.step}>
                    <span className="step-badge">{item.step}</span>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading section-heading-wide">
          <p className="panel-label">{launchCopy.surfacesLabel}</p>
          <h2>{launchCopy.surfacesTitle}</h2>
          <p>{launchCopy.surfacesBody}</p>
        </div>

        <div className="editorial-strip">
          {productPillars.map((pillar, index) => (
            <article className="story-card story-card-balanced editorial-card" key={pillar.title}>
              <div className="story-card-topline">
                <span className="story-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="accent-chip">{pillar.accent}</span>
              </div>
              <h3>{pillar.title}</h3>
              <p className="muted">{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>{launchCopy.entryTitle}</h2>
          <p>{launchCopy.entryBody}</p>
        </div>
        <HomeExperienceDeck
          comparisonMetrics={comparisonMetrics}
          currentSeason={currentSeason}
          importSteps={importSteps}
          locale={locale}
          tracks={featureTracks}
        />
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>{dictionary.home.comparisonTitle}</h2>
          <p>{dictionary.home.comparisonBody}</p>
        </div>

        {comparisonMetrics.length > 0 ? (
          <ComparisonBars locale={locale} metrics={comparisonMetrics} />
        ) : (
          <article className="panel">
            <p className="muted">{dictionary.home.comparisonEmpty}</p>
          </article>
        )}
      </section>
    </main>
  );
}
