"use client";

import { useDeferredValue, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import type { RecordView } from "@/src/db/queries";
import { getDictionary, getSourceLabel } from "@/src/lib/dictionary";
import { formatDistance, formatMinutes } from "@/src/lib/formatters";
import type { Locale } from "@/src/lib/locale";

type ResortOption = {
  id: string;
  name: string;
  label?: string;
};

type RecordLogbookProps = {
  locale: Locale;
  records: RecordView[];
  resorts: ResortOption[];
};

type EditState = {
  date: string;
  resortId: string;
  resortName: string;
  durationMinutes: string;
  distanceKm: string;
  effectiveSkiMinutes: string;
  startTime: string;
  endTime: string;
  notes: string;
};

type SortMode = "latest" | "duration" | "distance" | "effective";

function getFavoriteResort(records: RecordView[]) {
  if (records.length === 0) {
    return null;
  }

  const counts = new Map<string, number>();

  records.forEach((record) => {
    counts.set(record.resortName, (counts.get(record.resortName) ?? 0) + 1);
  });

  return [...counts.entries()].sort((left, right) => right[1] - left[1])[0]?.[0] ?? null;
}

function getHighlightedRecord(records: RecordView[]) {
  return records.reduce<RecordView | null>((best, record) => {
    if (!best) {
      return record;
    }

    if (record.distanceKm > best.distanceKm) {
      return record;
    }

    if (record.distanceKm === best.distanceKm && record.effectiveSkiMinutes > best.effectiveSkiMinutes) {
      return record;
    }

    return best;
  }, null);
}

export function RecordLogbook({ locale, records, resorts }: RecordLogbookProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [editingRecordId, setEditingRecordId] = useState<string | null>(null);
  const [expandedRecordId, setExpandedRecordId] = useState<string | null>(records[0]?.id ?? null);
  const [editState, setEditState] = useState<EditState | null>(null);
  const [search, setSearch] = useState("");
  const [season, setSeason] = useState("all");
  const [source, setSource] = useState("all");
  const [resort, setResort] = useState("all");
  const [sortMode, setSortMode] = useState<SortMode>("latest");
  const [message, setMessage] = useState<string | null>(null);
  const deferredSearch = useDeferredValue(search);
  const dictionary = getDictionary(locale);
  const ui =
    locale === "zh"
      ? {
          sort: "排序",
          clearFilters: "清除筛选",
          quickFilters: "快速筛选",
          currentSeasonOnly: "只看当前雪季",
          manualOnly: "只看手动记录",
          importsOnly: "只看飞书导入",
          latest: "最新优先",
          longest: "时长优先",
          farthest: "里程优先",
          mostEffective: "有效雪时优先",
          filteredSnapshot: "当前筛选快照",
          filteredBody: "下面这些统计会随着筛选条件和排序实时变化。",
          favoriteResort: "最常去雪场",
          highlightTitle: "先看这一条",
          highlightBody: "默认按滑行里程优先，方便快速找到当前筛选里的代表性单次。",
          showDetails: "展开详情",
          hideDetails: "收起详情",
          sessionMissing: "未记录时间段",
          sortHint: "排序只影响当前视图，不会改动原始数据。",
          filteredDuration: "累计时长",
          filteredDistance: "累计里程",
          filteredEffective: "累计有效雪时"
        }
      : {
          sort: "Sort",
          clearFilters: "Clear filters",
          quickFilters: "Quick filters",
          currentSeasonOnly: "Current season",
          manualOnly: "Manual only",
          importsOnly: "Feishu only",
          latest: "Latest first",
          longest: "Longest duration",
          farthest: "Farthest distance",
          mostEffective: "Most effective time",
          filteredSnapshot: "Filtered snapshot",
          filteredBody: "These totals update live as the filters and sort order change.",
          favoriteResort: "Favorite resort",
          highlightTitle: "Start with this session",
          highlightBody: "Distance wins by default so the standout session is easy to spot inside the current filters.",
          showDetails: "Show details",
          hideDetails: "Hide details",
          sessionMissing: "No session range recorded",
          sortHint: "Sorting only affects this view and does not change stored data.",
          filteredDuration: "Total duration",
          filteredDistance: "Total distance",
          filteredEffective: "Total effective time"
        };

  const seasonOptions = [...new Set(records.map((record) => record.season))];
  const sourceOptions = [...new Set(records.map((record) => record.source))];
  const resortOptions = [...new Set(records.map((record) => record.resortName))];
  const featuredSeason = seasonOptions[0] ?? "all";

  const filteredRecords = records
    .filter((record) => {
      const searchValue = deferredSearch.trim().toLowerCase();
      const matchesSearch =
        searchValue === "" ||
        record.resortName.toLowerCase().includes(searchValue) ||
        (record.notes ?? "").toLowerCase().includes(searchValue) ||
        record.date.includes(searchValue);
      const matchesSeason = season === "all" || record.season === season;
      const matchesSource = source === "all" || record.source === source;
      const matchesResort = resort === "all" || record.resortName === resort;

      return matchesSearch && matchesSeason && matchesSource && matchesResort;
    })
    .sort((left, right) => {
      if (sortMode === "duration") {
        return right.durationMinutes - left.durationMinutes || right.date.localeCompare(left.date);
      }

      if (sortMode === "distance") {
        return right.distanceKm - left.distanceKm || right.date.localeCompare(left.date);
      }

      if (sortMode === "effective") {
        return right.effectiveSkiMinutes - left.effectiveSkiMinutes || right.date.localeCompare(left.date);
      }

      return right.date.localeCompare(left.date);
    });

  const filteredSkiDays = new Set(filteredRecords.map((record) => record.date)).size;
  const filteredDurationMinutes = filteredRecords.reduce((total, record) => total + record.durationMinutes, 0);
  const filteredDistanceKm = filteredRecords.reduce((total, record) => total + record.distanceKm, 0);
  const filteredEffectiveMinutes = filteredRecords.reduce((total, record) => total + record.effectiveSkiMinutes, 0);
  const filteredFavoriteResort = getFavoriteResort(filteredRecords) ?? dictionary.common.unknown;
  const highlightedRecord = getHighlightedRecord(filteredRecords);
  const hasActiveFilters =
    deferredSearch.trim() !== "" || season !== "all" || source !== "all" || resort !== "all" || sortMode !== "latest";

  function clearFilters() {
    setSearch("");
    setSeason("all");
    setSource("all");
    setResort("all");
    setSortMode("latest");
    setMessage(null);
  }

  function beginEdit(record: RecordView) {
    const matchedResort = resorts.find((item) => item.id === record.resortId || item.name === record.resortName);

    setEditingRecordId(record.id);
    setExpandedRecordId(record.id);
    setEditState({
      date: record.date,
      resortId: matchedResort?.id ?? "",
      resortName: record.resortName,
      durationMinutes: String(record.durationMinutes),
      distanceKm: String(record.distanceKm),
      effectiveSkiMinutes: String(record.effectiveSkiMinutes),
      startTime: record.startTime ?? "",
      endTime: record.endTime ?? "",
      notes: record.notes ?? ""
    });
    setMessage(null);
  }

  function cancelEdit() {
    setEditingRecordId(null);
    setEditState(null);
  }

  async function saveEdit(recordId: string) {
    if (!editState) {
      return;
    }

    const selectedResort = resorts.find((item) => item.id === editState.resortId);

    if (!selectedResort) {
      setMessage(dictionary.records.selectResortBeforeSave);
      return;
    }

    const response = await fetch(`/api/records/${recordId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        date: editState.date,
        resortId: selectedResort.id,
        resortName: selectedResort.name,
        durationMinutes: editState.durationMinutes,
        distanceKm: editState.distanceKm,
        effectiveSkiMinutes: editState.effectiveSkiMinutes,
        startTime: editState.startTime || null,
        endTime: editState.endTime || null,
        notes: editState.notes || null
      })
    });

    const payload = (await response.json()) as { ok?: boolean; message?: string };

    if (!response.ok || !payload.ok) {
      setMessage(payload.message ?? dictionary.records.editFailed);
      return;
    }

    setMessage(payload.message ?? dictionary.records.editSaved);
    cancelEdit();
    startTransition(() => {
      router.refresh();
    });
  }

  async function removeRecord(recordId: string) {
    const shouldDelete = window.confirm(dictionary.records.deleteConfirm);

    if (!shouldDelete) {
      return;
    }

    const response = await fetch(`/api/records/${recordId}`, {
      method: "DELETE"
    });

    const payload = (await response.json()) as { ok?: boolean; message?: string };

    if (!response.ok || !payload.ok) {
      setMessage(payload.message ?? dictionary.records.deleteFailed);
      return;
    }

    setMessage(dictionary.records.deleteSuccess);

    if (editingRecordId === recordId) {
      cancelEdit();
    }

    if (expandedRecordId === recordId) {
      setExpandedRecordId(null);
    }

    startTransition(() => {
      router.refresh();
    });
  }

  function toggleExpanded(recordId: string) {
    setExpandedRecordId((current) => (current === recordId ? null : recordId));
  }

  return (
    <section className="section">
      <div className="section-heading">
        <h2>{dictionary.records.logbookTitle}</h2>
        <p>{dictionary.records.logbookBody}</p>
      </div>

      <article className="panel record-command">
        <div className="record-command-head">
          <div className="section-heading">
            <p className="panel-label">{ui.quickFilters}</p>
            <h3>{ui.filteredSnapshot}</h3>
            <p>{ui.filteredBody}</p>
          </div>

          <div className="record-chip-row">
            {featuredSeason !== "all" ? (
              <button
                aria-pressed={season === featuredSeason}
                className={`filter-chip${season === featuredSeason ? " is-active" : ""}`}
                onClick={() => setSeason((current) => (current === featuredSeason ? "all" : featuredSeason))}
                type="button"
              >
                {ui.currentSeasonOnly}
              </button>
            ) : null}
            <button
              aria-pressed={source === "manual"}
              className={`filter-chip${source === "manual" ? " is-active" : ""}`}
              onClick={() => setSource((current) => (current === "manual" ? "all" : "manual"))}
              type="button"
            >
              {ui.manualOnly}
            </button>
            <button
              aria-pressed={source === "feishu_import"}
              className={`filter-chip${source === "feishu_import" ? " is-active" : ""}`}
              onClick={() => setSource((current) => (current === "feishu_import" ? "all" : "feishu_import"))}
              type="button"
            >
              {ui.importsOnly}
            </button>
          </div>
        </div>

        <div className="record-toolbar">
          <label className="form-field">
            <span>{dictionary.records.search}</span>
            <input
              onChange={(event) => setSearch(event.target.value)}
              placeholder={dictionary.records.searchPlaceholder}
              type="search"
              value={search}
            />
          </label>

          <label className="form-field">
            <span>{dictionary.records.season}</span>
            <select onChange={(event) => setSeason(event.target.value)} value={season}>
              <option value="all">{dictionary.common.allSeasons}</option>
              {seasonOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>{dictionary.records.source}</span>
            <select onChange={(event) => setSource(event.target.value)} value={source}>
              <option value="all">{dictionary.common.allSources}</option>
              {sourceOptions.map((option) => (
                <option key={option} value={option}>
                  {getSourceLabel(locale, option)}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>{dictionary.records.resort}</span>
            <select onChange={(event) => setResort(event.target.value)} value={resort}>
              <option value="all">{dictionary.common.allResorts}</option>
              {resortOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>{ui.sort}</span>
            <select onChange={(event) => setSortMode(event.target.value as SortMode)} value={sortMode}>
              <option value="latest">{ui.latest}</option>
              <option value="duration">{ui.longest}</option>
              <option value="distance">{ui.farthest}</option>
              <option value="effective">{ui.mostEffective}</option>
            </select>
          </label>
        </div>

        <div className="record-toolbar-footer">
          <div className="record-toolbar-meta">
            <p className="muted">{dictionary.records.showCount(filteredRecords.length, records.length)}</p>
            <p className="muted">{ui.sortHint}</p>
          </div>

          <div className="record-toolbar-actions">
            {message ? <p className="form-message">{message}</p> : null}
            {hasActiveFilters ? (
              <button className="button button-secondary button-small" onClick={clearFilters} type="button">
                {ui.clearFilters}
              </button>
            ) : null}
          </div>
        </div>
      </article>

      <div className="record-summary-grid">
        <article className="summary-tile">
          <span>{dictionary.records.skiDays}</span>
          <strong>{filteredSkiDays}</strong>
          <p className="muted">{dictionary.records.showCount(filteredRecords.length, records.length)}</p>
        </article>

        <article className="summary-tile">
          <span>{ui.filteredDuration}</span>
          <strong>{formatMinutes(filteredDurationMinutes, locale)}</strong>
          <p className="muted">{dictionary.records.totalTime}</p>
        </article>

        <article className="summary-tile">
          <span>{ui.filteredDistance}</span>
          <strong>{formatDistance(filteredDistanceKm, locale)}</strong>
          <p className="muted">{dictionary.records.distance}</p>
        </article>

        <article className="summary-tile">
          <span>{ui.filteredEffective}</span>
          <strong>{formatMinutes(filteredEffectiveMinutes, locale)}</strong>
          <p className="muted">{dictionary.records.effective}</p>
        </article>

        <article className="summary-tile">
          <span>{ui.favoriteResort}</span>
          <strong>{filteredFavoriteResort}</strong>
          <p className="muted">{dictionary.records.resort}</p>
        </article>
      </div>

      {highlightedRecord ? (
        <article className="panel record-highlight">
          <div className="record-highlight-head">
            <div className="section-heading">
              <p className="panel-label">{ui.highlightTitle}</p>
              <h3>{highlightedRecord.resortName}</h3>
              <p>{ui.highlightBody}</p>
            </div>
            <span className="tag">{highlightedRecord.season}</span>
          </div>

          <div className="record-highlight-metrics">
            <div className="record-stat-pill">
              <span>{dictionary.records.durationLabel}</span>
              <strong>{highlightedRecord.durationLabel}</strong>
            </div>
            <div className="record-stat-pill">
              <span>{dictionary.records.distanceLabel}</span>
              <strong>{highlightedRecord.distanceLabel}</strong>
            </div>
            <div className="record-stat-pill">
              <span>{dictionary.records.effectiveLabel}</span>
              <strong>{highlightedRecord.effectiveLabel}</strong>
            </div>
            <div className="record-stat-pill">
              <span>{dictionary.records.sessionLabel}</span>
              <strong>
                {highlightedRecord.startTime && highlightedRecord.endTime
                  ? dictionary.records.sessionRange(highlightedRecord.startTime, highlightedRecord.endTime)
                  : ui.sessionMissing}
              </strong>
            </div>
          </div>

          <p className="muted">{highlightedRecord.notes ?? dictionary.records.noNote}</p>
        </article>
      ) : null}

      {filteredRecords.length > 0 ? (
        <div className="record-grid record-grid-rich">
          {filteredRecords.map((record) => {
            const isEditing = editingRecordId === record.id && editState !== null;
            const isExpanded = Boolean(isEditing) || expandedRecordId === record.id;
            const currentEditState = isEditing ? editState : null;

            return (
              <article className={`record-card${isExpanded ? " is-expanded" : ""}${isEditing ? " is-editing" : ""}`} key={record.id}>
                <div className="record-card-header">
                  <div className="record-card-copy">
                    <div className="record-topline">
                      <span>{record.date}</span>
                      <span>{record.sourceLabel}</span>
                    </div>
                    <h3>{record.resortName}</h3>
                    <div className="meta-row">
                      <span>{record.season}</span>
                      <span>
                        {record.startTime && record.endTime
                          ? dictionary.records.sessionRange(record.startTime, record.endTime)
                          : ui.sessionMissing}
                      </span>
                    </div>
                  </div>

                  <div className="record-card-actions">
                    <button
                      className="button button-secondary button-small"
                      onClick={() => toggleExpanded(record.id)}
                      type="button"
                    >
                      {isExpanded ? ui.hideDetails : ui.showDetails}
                    </button>
                    <button className="button button-secondary button-small" onClick={() => beginEdit(record)} type="button">
                      {dictionary.common.edit}
                    </button>
                    <button
                      className="button button-danger button-small"
                      disabled={isPending}
                      onClick={() => removeRecord(record.id)}
                      type="button"
                    >
                      {dictionary.common.delete}
                    </button>
                  </div>
                </div>

                <div className="record-stat-strip">
                  <div className="record-stat-pill">
                    <span>{dictionary.records.durationLabel}</span>
                    <strong>{record.durationLabel}</strong>
                  </div>
                  <div className="record-stat-pill">
                    <span>{dictionary.records.distanceLabel}</span>
                    <strong>{record.distanceLabel}</strong>
                  </div>
                  <div className="record-stat-pill">
                    <span>{dictionary.records.effectiveLabel}</span>
                    <strong>{record.effectiveLabel}</strong>
                  </div>
                </div>

                {isEditing ? (
                  <div className="record-edit-grid">
                    <label className="form-field">
                      <span>{dictionary.records.form.date}</span>
                      <input
                        onChange={(event) =>
                          setEditState((current) => (current ? { ...current, date: event.target.value } : current))
                        }
                        type="date"
                        value={currentEditState?.date ?? ""}
                      />
                    </label>

                    <label className="form-field">
                      <span>{dictionary.records.form.resort}</span>
                      <select
                        onChange={(event) => {
                          const selectedResort = resorts.find((item) => item.id === event.target.value);
                          setEditState((current) =>
                            current
                              ? {
                                  ...current,
                                  resortId: event.target.value,
                                  resortName: selectedResort?.name ?? current.resortName
                                }
                              : current
                          );
                        }}
                        value={currentEditState?.resortId ?? ""}
                      >
                        <option value="">{dictionary.records.form.selectResort}</option>
                        {resorts.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.label ?? item.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="form-field">
                      <span>{dictionary.records.form.durationMinutes}</span>
                      <input
                        onChange={(event) =>
                          setEditState((current) =>
                            current ? { ...current, durationMinutes: event.target.value } : current
                          )
                        }
                        type="number"
                        value={currentEditState?.durationMinutes ?? ""}
                      />
                    </label>

                    <label className="form-field">
                      <span>{dictionary.records.form.distanceKm}</span>
                      <input
                        onChange={(event) =>
                          setEditState((current) =>
                            current ? { ...current, distanceKm: event.target.value } : current
                          )
                        }
                        step="0.1"
                        type="number"
                        value={currentEditState?.distanceKm ?? ""}
                      />
                    </label>

                    <label className="form-field">
                      <span>{dictionary.records.form.effectiveMinutes}</span>
                      <input
                        onChange={(event) =>
                          setEditState((current) =>
                            current ? { ...current, effectiveSkiMinutes: event.target.value } : current
                          )
                        }
                        type="number"
                        value={currentEditState?.effectiveSkiMinutes ?? ""}
                      />
                    </label>

                    <label className="form-field">
                      <span>{dictionary.records.form.startTime}</span>
                      <input
                        onChange={(event) =>
                          setEditState((current) => (current ? { ...current, startTime: event.target.value } : current))
                        }
                        type="time"
                        value={currentEditState?.startTime ?? ""}
                      />
                    </label>

                    <label className="form-field">
                      <span>{dictionary.records.form.endTime}</span>
                      <input
                        onChange={(event) =>
                          setEditState((current) => (current ? { ...current, endTime: event.target.value } : current))
                        }
                        type="time"
                        value={currentEditState?.endTime ?? ""}
                      />
                    </label>

                    <label className="form-field form-field-wide">
                      <span>{dictionary.records.form.notes}</span>
                      <textarea
                        onChange={(event) =>
                          setEditState((current) => (current ? { ...current, notes: event.target.value } : current))
                        }
                        rows={3}
                        value={currentEditState?.notes ?? ""}
                      />
                    </label>

                    <div className="form-actions form-field-wide">
                      <button className="button button-small" disabled={isPending} onClick={() => saveEdit(record.id)} type="button">
                        {isPending ? dictionary.records.saving : dictionary.records.saveChanges}
                      </button>
                      <button className="button button-secondary button-small" onClick={cancelEdit} type="button">
                        {dictionary.common.cancel}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="record-detail-stack">
                    <p className="muted">{record.notes ?? dictionary.records.noNote}</p>

                    {isExpanded ? (
                      <div className="record-detail-meta">
                        <span>{`${dictionary.records.sessionLabel}: ${
                          record.startTime && record.endTime
                            ? dictionary.records.sessionRange(record.startTime, record.endTime)
                            : ui.sessionMissing
                        }`}</span>
                        <span>{`${dictionary.records.source}: ${record.sourceLabel}`}</span>
                        <span>{`${dictionary.records.resort}: ${record.resortName}`}</span>
                      </div>
                    ) : null}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <article className="panel record-empty-state">
          <div className="section-heading">
            <h3>{dictionary.common.noMatchingRecords}</h3>
            <p>{ui.filteredBody}</p>
          </div>
          {hasActiveFilters ? (
            <button className="button button-secondary" onClick={clearFilters} type="button">
              {ui.clearFilters}
            </button>
          ) : null}
        </article>
      )}
    </section>
  );
}
