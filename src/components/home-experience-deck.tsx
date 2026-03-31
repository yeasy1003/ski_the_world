"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { getDictionary } from "@/src/lib/dictionary";
import type { Locale } from "@/src/lib/locale";
import { getPlanningPrinciples, getSampleItinerary, type ComparisonMetric } from "@/src/lib/site-data";

type FeatureTrack = {
  href: string;
  name: string;
  summary: string;
};

type StepItem = {
  step: string;
  title: string;
  detail: string;
};

type SeasonSnapshot = {
  season: string;
  skiDays: number;
  distance: string;
  effective: string;
  favorite: string;
};

type HomeExperienceDeckProps = {
  locale: Locale;
  tracks: FeatureTrack[];
  importSteps: StepItem[];
  currentSeason: SeasonSnapshot;
  comparisonMetrics: ComparisonMetric[];
};

type SurfaceCard = {
  eyebrow?: string;
  title: string;
  detail: string;
};

export function HomeExperienceDeck({
  locale,
  tracks,
  importSteps,
  currentSeason,
  comparisonMetrics
}: HomeExperienceDeckProps) {
  const dictionary = getDictionary(locale);
  const planningPrinciples = getPlanningPrinciples(locale);
  const sampleItinerary = getSampleItinerary(locale);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeTrack = tracks[activeIndex] ?? tracks[0];
  const previousLabel = locale === "zh" ? "上一屏" : "Previous";
  const nextLabel = locale === "zh" ? "下一屏" : "Next";

  const discoverCards = dictionary.resorts.filters.map((item) => ({
    eyebrow: locale === "zh" ? "筛选视角" : "Decision lens",
    title: item.title,
    detail: item.detail
  }));

  const discoverRail = locale === "zh"
    ? [
        {
          eyebrow: "策展雪场",
          title: "二世谷",
          detail: "目的地型粉雪雪场，适合多日停留和混合水平同行。"
        },
        {
          eyebrow: "策展雪场",
          title: "野泽温泉",
          detail: "更强调滑完之后的村落体验和完整旅行节奏。"
        },
        {
          eyebrow: "策展雪场",
          title: "韦尔比耶",
          detail: "高海拔和更严肃的地形，适合明确目标型旅程。"
        }
      ]
    : [
        {
          eyebrow: "Curated mountain",
          title: "Niseko United",
          detail: "Destination powder terrain with strong fit for repeat multi-day trips."
        },
        {
          eyebrow: "Curated mountain",
          title: "Nozawa Onsen",
          detail: "Built for a more complete village rhythm before and after skiing."
        },
        {
          eyebrow: "Curated mountain",
          title: "Verbier",
          detail: "High-alpine terrain for trips with a clear technical objective."
        }
      ];

  const planCards = planningPrinciples.map((item) => ({
    eyebrow: dictionary.common.heuristic,
    title: item.title,
    detail: item.description
  }));

  const planRail = sampleItinerary.map((item) => ({
    eyebrow: item.day,
    title: item.title,
    detail: item.detail
  }));

  const logCards = importSteps.map((item) => ({
    eyebrow: item.step,
    title: item.title,
    detail: item.detail
  }));

  const logRail = [
    {
      eyebrow: currentSeason.season,
      title: `${currentSeason.skiDays}`,
      detail: dictionary.records.skiDays
    },
    {
      eyebrow: locale === "zh" ? "累计" : "Total",
      title: currentSeason.distance,
      detail: dictionary.records.distance
    },
    {
      eyebrow: locale === "zh" ? "有效" : "Effective",
      title: currentSeason.effective,
      detail: dictionary.records.effective
    }
  ];

  const reviewCards =
    comparisonMetrics.length > 0
      ? comparisonMetrics.map((metric) => ({
          eyebrow: locale === "zh" ? "雪季对比" : "Season delta",
          title: metric.label,
          detail: metric.summary
        }))
      : [
          {
            eyebrow: locale === "zh" ? "当前雪季" : "Current season",
            title: currentSeason.season,
            detail:
              locale === "zh"
                ? "先把一季的数据完整记录下来，再去做更复杂的趋势判断。"
                : "Complete one season cleanly before leaning on deeper trend analysis."
          }
        ];

  const reviewRail = [
    {
      eyebrow: locale === "zh" ? "常去雪场" : "Favorite resort",
      title: currentSeason.favorite,
      detail: locale === "zh" ? "这个雪季出现频率最高的雪场。" : "Most visited mountain in the active season."
    },
    {
      eyebrow: locale === "zh" ? "回顾视角" : "Review lens",
      title: currentSeason.effective,
      detail:
        locale === "zh"
          ? "有效雪时比总时长更接近真实下滑量。"
          : "Effective ski time is closer to real downhill volume than total duration."
    }
  ];

  const surfaces = [
    {
      intro:
        locale === "zh"
          ? "先缩小目标范围，再决定哪座山值得你飞过去。"
          : "Reduce the field first, then decide which mountain deserves the trip.",
      cards: discoverCards,
      rail: discoverRail
    },
    {
      intro:
        locale === "zh"
          ? "规划不是生成梦想行程，而是把一个四天滑雪周做得真实可执行。"
          : "Planning is about making a four-day ski block real, not fantasizing about perfection.",
      cards: planCards,
      rail: planRail
    },
    {
      intro:
        locale === "zh"
          ? "记录页要同时服务手动录入和飞书导入，并保持一个稳定的数据契约。"
          : "The logbook has to support manual entry and Feishu import without breaking the data contract.",
      cards: logCards,
      rail: logRail
    },
    {
      intro:
        locale === "zh"
          ? "回顾不是表格转储，而是让你几秒内读懂这一个雪季。"
          : "Review should not feel like exported rows. It should read like a season in seconds.",
      cards: reviewCards,
      rail: reviewRail
    }
  ] as const;

  const activeSurface = surfaces[activeIndex] ?? surfaces[0];

  useEffect(() => {
    if (isPaused || tracks.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % tracks.length);
    }, 4800);

    return () => {
      window.clearInterval(timer);
    };
  }, [isPaused, tracks.length]);

  return (
    <div
      className="experience-shell"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <aside className="experience-rail">
        <p className="panel-label">{dictionary.home.surfacesTitle}</p>
        <div className="experience-tab-list" role="tablist" aria-label={dictionary.home.surfacesTitle}>
          {tracks.map((track, index) => (
            <button
              aria-selected={index === activeIndex}
              className={`experience-tab${index === activeIndex ? " is-active" : ""}`}
              key={track.name}
              onClick={() => setActiveIndex(index)}
              role="tab"
              type="button"
            >
              <span className="story-index">{String(index + 1).padStart(2, "0")}</span>
              <strong>{track.name}</strong>
              <span>{track.summary}</span>
            </button>
          ))}
        </div>
      </aside>

      <article className="experience-canvas" key={activeTrack.name}>
        <div className="experience-header">
          <div className="experience-heading">
            <p className="panel-label">{dictionary.home.surfacesTitle}</p>
            <h3>{activeTrack.name}</h3>
            <p className="muted">{activeSurface.intro}</p>
          </div>
          <Link className="button button-secondary button-small" href={activeTrack.href}>
            {dictionary.common.open}
          </Link>
        </div>

        <div className="experience-layout">
          <div className="experience-card-grid">
            {activeSurface.cards.map((card) => (
              <article className="experience-card" key={`${card.title}-${card.detail}`}>
                {card.eyebrow ? <span className="step-badge">{card.eyebrow}</span> : null}
                <h4>{card.title}</h4>
                <p className="muted">{card.detail}</p>
              </article>
            ))}
          </div>

          <div className="experience-side-panel">
            {activeSurface.rail.map((item) => (
              <div className="experience-side-row" key={`${item.title}-${item.detail}`}>
                <span className="panel-label">{item.eyebrow}</span>
                <strong>{item.title}</strong>
                <p className="muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="experience-footer">
          <div className="experience-dots" aria-label={dictionary.home.surfacesTitle}>
            {tracks.map((track, index) => (
              <button
                aria-label={track.name}
                aria-pressed={index === activeIndex}
                className={`experience-dot${index === activeIndex ? " is-active" : ""}`}
                key={track.name}
                onClick={() => setActiveIndex(index)}
                type="button"
              />
            ))}
          </div>

          <div className="experience-footer-actions">
            <button
              className="button button-secondary button-small"
              onClick={() => setActiveIndex((current) => (current - 1 + tracks.length) % tracks.length)}
              type="button"
            >
              {previousLabel}
            </button>
            <button
              className="button button-secondary button-small"
              onClick={() => setActiveIndex((current) => (current + 1) % tracks.length)}
              type="button"
            >
              {nextLabel}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
