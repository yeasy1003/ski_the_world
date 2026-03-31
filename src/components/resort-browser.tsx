"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";

import type { ResortRow } from "@/src/db/queries";
import type { Locale } from "@/src/lib/locale";
import { getResortClusterLabel, getResortDetailProfile } from "@/src/lib/site-data";

type ResortBrowserProps = {
  locale: Locale;
  resorts: ResortRow[];
};

type ClusterId = "all" | "chongli" | "xinjiang" | "northeast" | "overseas";

const clusterOrder: ClusterId[] = ["all", "chongli", "xinjiang", "northeast", "overseas"];

function getClusterId(resort: ResortRow): ClusterId {
  if (resort.country !== "China") {
    return "overseas";
  }

  if (["wanlong", "genting-secret-garden", "snow-ruyi", "thaiwoo", "fulong", "cuiyunshan-galaxy", "dolomiti", "shixuechuan"].includes(resort.slug)) {
    return "chongli";
  }

  if (["koktokay", "jikepulin", "jiangjunshan", "silk-road"].includes(resort.slug)) {
    return "xinjiang";
  }

  if (["songhua-lake", "beidahu", "changbaishan"].includes(resort.slug)) {
    return "northeast";
  }

  return "overseas";
}

function getCountryLabel(locale: Locale, country: string) {
  if (locale !== "zh") {
    return country;
  }

  if (country === "China") {
    return "中国";
  }

  if (country === "Japan") {
    return "日本";
  }

  if (country === "Canada") {
    return "加拿大";
  }

  if (country === "Switzerland") {
    return "瑞士";
  }

  return country;
}

export function ResortBrowser({ locale, resorts }: ResortBrowserProps) {
  const [activeCluster, setActiveCluster] = useState<ClusterId>("all");
  const [activeSlug, setActiveSlug] = useState<string | null>(resorts[0]?.slug ?? null);
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);

  const ui =
    locale === "zh"
      ? {
          search: "搜索雪场",
          searchPlaceholder: "输入雪场、地区或亮点",
          clear: "清除筛选",
          total: "总雪场数",
          domestic: "中国热门雪场",
          selected: "当前筛选",
          all: "全部",
          chongli: "崇礼",
          xinjiang: "新疆",
          northeast: "东北",
          overseas: "海外参照",
          noResultsTitle: "当前筛选下没有结果",
          noResultsBody: "换一个地区，或者清空关键词试试。",
          clusterLabel: "地区带",
          detail: "查看详情",
          selectedResort: "当前雪场",
          strengths: "为什么值得去",
          tripDesign: "怎么安排这趟行程",
          watchouts: "出发前要知道",
          terrain: "地形风格",
          access: "出行方式",
          season: "雪季窗口",
          goodFor: "适合人群"
        }
      : {
          search: "Search resorts",
          searchPlaceholder: "Mountain, region, or highlight",
          clear: "Clear filters",
          total: "Total resorts",
          domestic: "China set",
          selected: "Current filter",
          all: "All",
          chongli: "Chongli",
          xinjiang: "Xinjiang",
          northeast: "Northeast",
          overseas: "Overseas",
          noResultsTitle: "No resorts match the current filter",
          noResultsBody: "Try another region or clear the search terms.",
          clusterLabel: "Cluster",
          detail: "Inspect",
          selectedResort: "Selected resort",
          strengths: "Why go",
          tripDesign: "Trip design",
          watchouts: "Watchouts",
          terrain: "Terrain feel",
          access: "Access",
          season: "Season window",
          goodFor: "Good for"
        };

  const clusters = [
    { id: "all", label: ui.all },
    { id: "chongli", label: ui.chongli },
    { id: "xinjiang", label: ui.xinjiang },
    { id: "northeast", label: ui.northeast },
    { id: "overseas", label: ui.overseas }
  ] satisfies Array<{ id: ClusterId; label: string }>;

  const sortedResorts = useMemo(() => {
    return [...resorts].sort((left, right) => {
      const clusterDelta = clusterOrder.indexOf(getClusterId(left)) - clusterOrder.indexOf(getClusterId(right));

      if (clusterDelta !== 0) {
        return clusterDelta;
      }

      return left.name.localeCompare(right.name);
    });
  }, [resorts]);

  const filteredResorts = useMemo(() => {
    return sortedResorts.filter((resort) => {
      const searchValue = deferredSearch.trim().toLowerCase();
      const haystack = `${resort.name} ${resort.region} ${resort.highlight} ${resort.goodFor}`.toLowerCase();
      const matchesSearch = searchValue === "" || haystack.includes(searchValue);
      const matchesCluster = activeCluster === "all" || getClusterId(resort) === activeCluster;

      return matchesSearch && matchesCluster;
    });
  }, [activeCluster, deferredSearch, sortedResorts]);

  useEffect(() => {
    if (filteredResorts.length === 0) {
      setActiveSlug(null);
      return;
    }

    if (!activeSlug || !filteredResorts.some((resort) => resort.slug === activeSlug)) {
      setActiveSlug(filteredResorts[0]?.slug ?? null);
    }
  }, [activeSlug, filteredResorts]);

  const domesticCount = resorts.filter((resort) => resort.country === "China").length;
  const selectedLabel = clusters.find((cluster) => cluster.id === activeCluster)?.label ?? ui.all;
  const hasActiveFilters = activeCluster !== "all" || deferredSearch.trim() !== "";
  const selectedResort = filteredResorts.find((resort) => resort.slug === activeSlug) ?? filteredResorts[0] ?? null;
  const selectedProfile = selectedResort ? getResortDetailProfile(locale, selectedResort.slug) : null;

  return (
    <div className="resort-browser">
      <div className="resort-browser-head">
        <div className="section-heading">
          <h2>{ui.search}</h2>
          <p>{locale === "zh" ? "先按地区带缩小范围，再展开单个雪场看节奏、适配人群和旅行方式。" : "Narrow by cluster first, then inspect one mountain in more depth."}</p>
        </div>

        <label className="form-field resort-browser-search">
          <span>{ui.search}</span>
          <input
            onChange={(event) => setSearch(event.target.value)}
            placeholder={ui.searchPlaceholder}
            type="search"
            value={search}
          />
        </label>
      </div>

      <div className="record-chip-row">
        {clusters.map((cluster) => (
          <button
            aria-pressed={cluster.id === activeCluster}
            className={`filter-chip${cluster.id === activeCluster ? " is-active" : ""}`}
            key={cluster.id}
            onClick={() => setActiveCluster(cluster.id)}
            type="button"
          >
            {cluster.label}
          </button>
        ))}

        {hasActiveFilters ? (
          <button
            className="button button-secondary button-small"
            onClick={() => {
              setActiveCluster("all");
              setSearch("");
            }}
            type="button"
          >
            {ui.clear}
          </button>
        ) : null}
      </div>

      <div className="resort-summary-row">
        <article className="summary-tile">
          <span>{ui.total}</span>
          <strong>{resorts.length}</strong>
          <p className="muted">{ui.clusterLabel}</p>
        </article>
        <article className="summary-tile">
          <span>{ui.domestic}</span>
          <strong>{domesticCount}</strong>
          <p className="muted">{ui.chongli} / {ui.xinjiang} / {ui.northeast}</p>
        </article>
        <article className="summary-tile">
          <span>{ui.selected}</span>
          <strong>{selectedLabel}</strong>
          <p className="muted">{filteredResorts.length}</p>
        </article>
      </div>

      {filteredResorts.length > 0 && selectedResort && selectedProfile ? (
        <div className="resort-browser-layout">
          <div className="resort-grid resort-grid-curated">
            {filteredResorts.map((resort) => {
              const clusterLabel = getResortClusterLabel(locale, resort.slug);
              const isActive = resort.slug === selectedResort.slug;

              return (
                <article className={`resort-card resort-card-curated${isActive ? " is-active" : ""}`} key={resort.id}>
                  <div className="resort-card-topline">
                    <span className="tag">{clusterLabel}</span>
                    <span className="panel-label">{getCountryLabel(locale, resort.country)}</span>
                  </div>
                  <div className="card-title-row">
                    <h3>{resort.name}</h3>
                    <span className="tag">{resort.region}</span>
                  </div>
                  <p className="muted">{resort.highlight}</p>
                  <div className="meta-row">
                    <span>{resort.terrain}</span>
                    <span>{resort.seasonWindow}</span>
                    <span>{resort.access}</span>
                  </div>
                  <div className="resort-goodfor">
                    <p className="panel-label">{ui.goodFor}</p>
                    <p className="muted">{resort.goodFor}</p>
                  </div>
                  <div className="resort-card-footer">
                    <button
                      className="button button-secondary button-small"
                      onClick={() => setActiveSlug(resort.slug)}
                      type="button"
                    >
                      {ui.detail}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="panel resort-detail-panel">
            <div className="resort-detail-head">
              <div className="section-heading">
                <p className="panel-label">{ui.selectedResort}</p>
                <h2>{selectedResort.name}</h2>
                <p>{selectedProfile.summary}</p>
              </div>
              <span className="tag">{getResortClusterLabel(locale, selectedResort.slug)}</span>
            </div>

            <div className="resort-detail-summary">
              <div className="summary-tile">
                <span>{ui.terrain}</span>
                <strong>{selectedResort.terrain}</strong>
              </div>
              <div className="summary-tile">
                <span>{ui.access}</span>
                <strong>{selectedResort.access}</strong>
              </div>
              <div className="summary-tile">
                <span>{ui.season}</span>
                <strong>{selectedResort.seasonWindow}</strong>
              </div>
            </div>

            <div className="resort-detail-section">
              <p className="panel-label">{ui.strengths}</p>
              <div className="insight-list">
                {selectedProfile.strengths.map((item) => (
                  <div className="insight-item" key={item}>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="resort-detail-section">
              <p className="panel-label">{ui.tripDesign}</p>
              <div className="insight-list">
                {selectedProfile.tripDesign.map((item) => (
                  <div className="insight-item" key={item}>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="resort-detail-section">
              <p className="panel-label">{ui.watchouts}</p>
              <div className="insight-list">
                {selectedProfile.watchouts.map((item) => (
                  <div className="insight-item" key={item}>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      ) : (
        <article className="panel resort-empty-state">
          <div className="section-heading">
            <h3>{ui.noResultsTitle}</h3>
            <p>{ui.noResultsBody}</p>
          </div>
        </article>
      )}
    </div>
  );
}
