import { getDb } from "@/src/db/client";
import { getDictionary } from "@/src/lib/dictionary";
import { formatDistance, formatHours, formatMinutes } from "@/src/lib/formatters";
import type { Locale } from "@/src/lib/locale";
import { compareSeasonLabels, getSeasonLabel } from "@/src/lib/season";
import { getLocalizedResortName, type ComparisonMetric } from "@/src/lib/site-data";

type RawRow = Record<string, unknown>;

export type CreateSkiRecordInput = {
  date: string;
  resortName: string;
  durationMinutes: number;
  distanceKm: number;
  effectiveSkiMinutes: number;
  startTime?: string | null;
  endTime?: string | null;
  notes?: string | null;
  resortId?: string | null;
  source?: "manual" | "feishu_import";
  externalRecordId?: string | null;
};

export type UpdateSkiRecordInput = CreateSkiRecordInput;

export type CreateImportJobInput = {
  source: string;
  status: string;
  importedCount?: number;
  deduplicatedCount?: number;
  note?: string;
};

export type UpdateImportJobInput = {
  status?: string;
  importedCount?: number;
  deduplicatedCount?: number;
  note?: string | null;
};

export type ResortRow = {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: string;
  terrain: string;
  seasonWindow: string;
  access: string;
  highlight: string;
  goodFor: string;
  createdAt: string;
};

export type SkiRecordRow = {
  id: string;
  externalRecordId: string | null;
  source: string;
  date: string;
  season: string;
  resortId: string | null;
  resortName: string;
  startTime: string | null;
  endTime: string | null;
  durationMinutes: number;
  distanceKm: number;
  effectiveSkiMinutes: number;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ImportJobRow = {
  id: string;
  source: string;
  status: string;
  importedCount: number;
  deduplicatedCount: number;
  note: string | null;
  createdAt: string;
};

export type RecordView = {
  id: string;
  date: string;
  season: string;
  resortId: string | null;
  resortName: string;
  startTime: string | null;
  endTime: string | null;
  durationMinutes: number;
  distanceKm: number;
  effectiveSkiMinutes: number;
  notes: string | null;
  source: string;
  sourceLabel: string;
  durationLabel: string;
  distanceLabel: string;
  effectiveLabel: string;
};

export type UpsertImportedSkiRecordResult = {
  action: "created" | "updated";
  record: SkiRecordRow;
};

function toStringValue(value: unknown) {
  return typeof value === "string" ? value : String(value ?? "");
}

function toNullableString(value: unknown) {
  return value == null ? null : String(value);
}

function toNumberValue(value: unknown) {
  return typeof value === "number" ? value : Number(value ?? 0);
}

function mapResortRow(row: RawRow): ResortRow {
  return {
    id: toStringValue(row.id),
    slug: toStringValue(row.slug),
    name: toStringValue(row.name),
    country: toStringValue(row.country),
    region: toStringValue(row.region),
    terrain: toStringValue(row.terrain),
    seasonWindow: toStringValue(row.seasonWindow),
    access: toStringValue(row.access),
    highlight: toStringValue(row.highlight),
    goodFor: toStringValue(row.goodFor),
    createdAt: toStringValue(row.createdAt)
  };
}

function mapSkiRecordRow(row: RawRow): SkiRecordRow {
  return {
    id: toStringValue(row.id),
    externalRecordId: toNullableString(row.externalRecordId),
    source: toStringValue(row.source),
    date: toStringValue(row.date),
    season: toStringValue(row.season),
    resortId: toNullableString(row.resortId),
    resortName: toStringValue(row.resortName),
    startTime: toNullableString(row.startTime),
    endTime: toNullableString(row.endTime),
    durationMinutes: toNumberValue(row.durationMinutes),
    distanceKm: toNumberValue(row.distanceKm),
    effectiveSkiMinutes: toNumberValue(row.effectiveSkiMinutes),
    notes: toNullableString(row.notes),
    createdAt: toStringValue(row.createdAt),
    updatedAt: toStringValue(row.updatedAt)
  };
}

function mapImportJobRow(row: RawRow): ImportJobRow {
  return {
    id: toStringValue(row.id),
    source: toStringValue(row.source),
    status: toStringValue(row.status),
    importedCount: toNumberValue(row.importedCount),
    deduplicatedCount: toNumberValue(row.deduplicatedCount),
    note: toNullableString(row.note),
    createdAt: toStringValue(row.createdAt)
  };
}

export async function listResorts() {
  const db = getDb();

  return (db
    .prepare(`
      SELECT
        id,
        slug,
        name,
        country,
        region,
        terrain,
        season_window AS seasonWindow,
        access,
        highlight,
        good_for AS goodFor,
        created_at AS createdAt
      FROM resorts
      ORDER BY name ASC
    `)
    .all() as RawRow[]).map(mapResortRow);
}

export async function getResortBySlug(slug: string) {
  const db = getDb();
  const row = db
    .prepare(`
      SELECT
        id,
        slug,
        name,
        country,
        region,
        terrain,
        season_window AS seasonWindow,
        access,
        highlight,
        good_for AS goodFor,
        created_at AS createdAt
      FROM resorts
      WHERE slug = ?
      LIMIT 1
    `)
    .get(slug) as RawRow | undefined;

  return row ? mapResortRow(row) : null;
}

export async function listSkiRecords() {
  const db = getDb();

  return (db
    .prepare(`
      SELECT
        id,
        external_record_id AS externalRecordId,
        source,
        date,
        season,
        resort_id AS resortId,
        resort_name AS resortName,
        start_time AS startTime,
        end_time AS endTime,
        duration_minutes AS durationMinutes,
        distance_km AS distanceKm,
        effective_ski_minutes AS effectiveSkiMinutes,
        notes,
        created_at AS createdAt,
        updated_at AS updatedAt
      FROM ski_records
      ORDER BY date DESC, created_at DESC
    `)
    .all() as RawRow[]).map(mapSkiRecordRow);
}

export async function getSkiRecordById(recordId: string) {
  const db = getDb();
  const row = db
    .prepare(`
      SELECT
        id,
        external_record_id AS externalRecordId,
        source,
        date,
        season,
        resort_id AS resortId,
        resort_name AS resortName,
        start_time AS startTime,
        end_time AS endTime,
        duration_minutes AS durationMinutes,
        distance_km AS distanceKm,
        effective_ski_minutes AS effectiveSkiMinutes,
        notes,
        created_at AS createdAt,
        updated_at AS updatedAt
      FROM ski_records
      WHERE id = ?
      LIMIT 1
    `)
    .get(recordId) as RawRow | undefined;

  return row ? mapSkiRecordRow(row) : null;
}

export async function getSkiRecordByExternalRecordId(externalRecordId: string) {
  const db = getDb();
  const row = db
    .prepare(`
      SELECT
        id,
        external_record_id AS externalRecordId,
        source,
        date,
        season,
        resort_id AS resortId,
        resort_name AS resortName,
        start_time AS startTime,
        end_time AS endTime,
        duration_minutes AS durationMinutes,
        distance_km AS distanceKm,
        effective_ski_minutes AS effectiveSkiMinutes,
        notes,
        created_at AS createdAt,
        updated_at AS updatedAt
      FROM ski_records
      WHERE external_record_id = ?
      LIMIT 1
    `)
    .get(externalRecordId) as RawRow | undefined;

  return row ? mapSkiRecordRow(row) : null;
}

export async function createSkiRecord(input: CreateSkiRecordInput) {
  const db = getDb();
  const recordId = crypto.randomUUID();

  db.prepare(`
    INSERT INTO ski_records (
      id,
      external_record_id,
      source,
      date,
      season,
      resort_id,
      resort_name,
      start_time,
      end_time,
      duration_minutes,
      distance_km,
      effective_ski_minutes,
      notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    recordId,
    input.externalRecordId ?? null,
    input.source ?? "manual",
    input.date,
    getSeasonLabel(input.date),
    input.resortId ?? null,
    input.resortName,
    input.startTime ?? null,
    input.endTime ?? null,
    input.durationMinutes,
    input.distanceKm,
    input.effectiveSkiMinutes,
    input.notes ?? null
  );

  const record = await getSkiRecordById(recordId);

  if (!record) {
    throw new Error("Failed to load the created ski record.");
  }

  return record;
}

export async function upsertImportedSkiRecord(input: CreateSkiRecordInput): Promise<UpsertImportedSkiRecordResult> {
  if (!input.externalRecordId) {
    throw new Error("Imported records must include externalRecordId.");
  }

  const existingByExternalId = await getSkiRecordByExternalRecordId(input.externalRecordId);

  if (existingByExternalId) {
    const record = await updateSkiRecord(existingByExternalId.id, {
      ...input,
      source: "feishu_import"
    });

    if (!record) {
      throw new Error("Failed to update imported ski record.");
    }

    return {
      action: "updated",
      record
    };
  }

  const db = getDb();
  const contextMatch = db
    .prepare(`
      SELECT id
      FROM ski_records
      WHERE source = 'feishu_import'
        AND date = ?
        AND resort_name = ?
      LIMIT 1
    `)
    .get(input.date, input.resortName) as RawRow | undefined;

  if (contextMatch) {
    const record = await updateSkiRecord(toStringValue(contextMatch.id), {
      ...input,
      source: "feishu_import"
    });

    if (!record) {
      throw new Error("Failed to update context-matched imported ski record.");
    }

    return {
      action: "updated",
      record
    };
  }

  const record = await createSkiRecord({
    ...input,
    source: "feishu_import"
  });

  return {
    action: "created",
    record
  };
}

export async function updateSkiRecord(recordId: string, input: UpdateSkiRecordInput) {
  const db = getDb();

  db.prepare(`
    UPDATE ski_records
    SET
      external_record_id = ?,
      source = ?,
      date = ?,
      season = ?,
      resort_id = ?,
      resort_name = ?,
      start_time = ?,
      end_time = ?,
      duration_minutes = ?,
      distance_km = ?,
      effective_ski_minutes = ?,
      notes = ?,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(
    input.externalRecordId ?? null,
    input.source ?? "manual",
    input.date,
    getSeasonLabel(input.date),
    input.resortId ?? null,
    input.resortName,
    input.startTime ?? null,
    input.endTime ?? null,
    input.durationMinutes,
    input.distanceKm,
    input.effectiveSkiMinutes,
    input.notes ?? null,
    recordId
  );

  return getSkiRecordById(recordId);
}

export async function deleteSkiRecord(recordId: string) {
  const db = getDb();
  const existingRecord = await getSkiRecordById(recordId);

  if (!existingRecord) {
    return null;
  }

  db.prepare("DELETE FROM ski_records WHERE id = ?").run(recordId);

  return existingRecord;
}

export async function listImportJobs(limit = 5) {
  const db = getDb();

  return (db
    .prepare(`
      SELECT
        id,
        source,
        status,
        imported_count AS importedCount,
        deduplicated_count AS deduplicatedCount,
        note,
        created_at AS createdAt
      FROM import_jobs
      ORDER BY created_at DESC
      LIMIT ?
    `)
    .all(limit) as RawRow[]).map(mapImportJobRow);
}

export async function createImportJob(input: CreateImportJobInput) {
  const db = getDb();
  const jobId = crypto.randomUUID();

  db.prepare(`
    INSERT INTO import_jobs (
      id,
      source,
      status,
      imported_count,
      deduplicated_count,
      note
    ) VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    jobId,
    input.source,
    input.status,
    input.importedCount ?? 0,
    input.deduplicatedCount ?? 0,
    input.note ?? null
  );

  const row = db
    .prepare(`
      SELECT
        id,
        source,
        status,
        imported_count AS importedCount,
        deduplicated_count AS deduplicatedCount,
        note,
        created_at AS createdAt
      FROM import_jobs
      WHERE id = ?
      LIMIT 1
    `)
    .get(jobId) as RawRow | undefined;

  return row ? mapImportJobRow(row) : null;
}

export async function updateImportJob(jobId: string, input: UpdateImportJobInput) {
  const db = getDb();

  db.prepare(`
    UPDATE import_jobs
    SET
      status = COALESCE(?, status),
      imported_count = COALESCE(?, imported_count),
      deduplicated_count = COALESCE(?, deduplicated_count),
      note = COALESCE(?, note)
    WHERE id = ?
  `).run(
    input.status ?? null,
    input.importedCount ?? null,
    input.deduplicatedCount ?? null,
    input.note === undefined ? null : input.note,
    jobId
  );

  const row = db
    .prepare(`
      SELECT
        id,
        source,
        status,
        imported_count AS importedCount,
        deduplicated_count AS deduplicatedCount,
        note,
        created_at AS createdAt
      FROM import_jobs
      WHERE id = ?
      LIMIT 1
    `)
    .get(jobId) as RawRow | undefined;

  return row ? mapImportJobRow(row) : null;
}

export async function getSeasonSummaries(locale: Locale) {
  const records = await listSkiRecords();
  const seasonMap = new Map<
    string,
    {
      skiDays: number;
      durationMinutes: number;
      distanceKm: number;
      effectiveSkiMinutes: number;
      resortCounts: Map<string, number>;
    }
  >();

  for (const record of records) {
    const current =
      seasonMap.get(record.season) ??
      {
        skiDays: 0,
        durationMinutes: 0,
        distanceKm: 0,
        effectiveSkiMinutes: 0,
        resortCounts: new Map<string, number>()
      };

    current.skiDays += 1;
    current.durationMinutes += record.durationMinutes;
    current.distanceKm += record.distanceKm;
    current.effectiveSkiMinutes += record.effectiveSkiMinutes;
    const localizedResortName = getLocalizedResortName(locale, record.resortName, record.resortId);
    current.resortCounts.set(localizedResortName, (current.resortCounts.get(localizedResortName) ?? 0) + 1);

    seasonMap.set(record.season, current);
  }

  return [...seasonMap.entries()]
    .sort((left, right) => compareSeasonLabels(left[0], right[0]))
    .map(([season, summary]) => ({
      season,
      skiDays: summary.skiDays,
      duration: formatHours(summary.durationMinutes, locale),
      distance: formatDistance(summary.distanceKm, locale),
      effective: formatHours(summary.effectiveSkiMinutes, locale),
      favorite: [...summary.resortCounts.entries()].sort((left, right) => right[1] - left[1])[0]?.[0] ?? "N/A"
    }));
}

export async function getComparisonMetrics(locale: Locale): Promise<ComparisonMetric[]> {
  const dictionary = getDictionary(locale);
  const seasonSummaries = await getSeasonSummaries(locale);
  const current = seasonSummaries[seasonSummaries.length - 1];
  const previous = seasonSummaries[seasonSummaries.length - 2];

  if (!current || !previous) {
    return [];
  }

  const records = await listSkiRecords();
  const totals = new Map<string, { distanceKm: number; effectiveMinutes: number }>();

  for (const record of records) {
    const currentTotals = totals.get(record.season) ?? { distanceKm: 0, effectiveMinutes: 0 };
    currentTotals.distanceKm += record.distanceKm;
    currentTotals.effectiveMinutes += record.effectiveSkiMinutes;
    totals.set(record.season, currentTotals);
  }

  return [
    {
      label: dictionary.review.metrics.skiDays,
      current: current.skiDays,
      previous: previous.skiDays,
      unit: locale === "zh" ? "天" : "days",
      summary: dictionary.comparison.summary(current.skiDays, locale === "zh" ? "天" : "days", previous.skiDays)
    },
    {
      label: dictionary.review.metrics.distance,
      current: Number(totals.get(current.season)?.distanceKm.toFixed(1) ?? 0),
      previous: Number(totals.get(previous.season)?.distanceKm.toFixed(1) ?? 0),
      unit: locale === "zh" ? "公里" : "km",
      summary: dictionary.comparison.summary(
        Number(totals.get(current.season)?.distanceKm.toFixed(1) ?? 0),
        locale === "zh" ? "公里" : "km",
        Number(totals.get(previous.season)?.distanceKm.toFixed(1) ?? 0)
      )
    },
    {
      label: dictionary.review.metrics.effective,
      current: Math.floor((totals.get(current.season)?.effectiveMinutes ?? 0) / 60),
      previous: Math.floor((totals.get(previous.season)?.effectiveMinutes ?? 0) / 60),
      unit: locale === "zh" ? "小时" : "h",
      summary: dictionary.comparison.summary(
        Math.floor((totals.get(current.season)?.effectiveMinutes ?? 0) / 60),
        locale === "zh" ? "小时" : "h",
        Math.floor((totals.get(previous.season)?.effectiveMinutes ?? 0) / 60)
      )
    }
  ];
}

export async function getCurrentSeasonSnapshot(locale: Locale) {
  const seasonSummaries = await getSeasonSummaries(locale);

  return (
    seasonSummaries[seasonSummaries.length - 1] ?? {
      season: locale === "zh" ? "暂无雪季" : "No season",
      skiDays: 0,
      duration: formatHours(0, locale),
      distance: formatDistance(0, locale),
      effective: formatHours(0, locale),
      favorite: locale === "zh" ? "暂无" : "N/A"
    }
  );
}

export async function getReviewInsights(locale: Locale) {
  const seasonSummaries = await getSeasonSummaries(locale);
  const current = seasonSummaries[seasonSummaries.length - 1];
  const previous = seasonSummaries[seasonSummaries.length - 2];

  if (!current) {
    return [locale === "zh" ? "还没有任何滑雪记录可供分析。" : "No ski records are available yet."];
  }

  if (!previous) {
    return [
      locale === "zh"
        ? `${current.season} 是当前日志里记录到的第一个雪季。`
        : `${current.season} is the first recorded season in the logbook.`
    ];
  }

  const currentEffectiveHours = Number.parseInt(current.effective, 10);
  const previousEffectiveHours = Number.parseInt(previous.effective, 10);
  const dayDelta = current.skiDays - previous.skiDays;
  const effectivePerDayDelta =
    currentEffectiveHours / current.skiDays - previousEffectiveHours / previous.skiDays;

  return [
    locale === "zh"
      ? `${current.season} 相比 ${previous.season} ${dayDelta >= 0 ? "多" : "少"}记录了 ${Math.abs(dayDelta)} 天滑雪。`
      : `${current.season} logged ${Math.abs(dayDelta)} ${dayDelta >= 0 ? "more" : "fewer"} ski days than ${previous.season}.`,
    locale === "zh"
      ? current.favorite === previous.favorite
        ? `${current.favorite} 仍然是两个雪季里最常去的雪场。`
        : `最常去雪场从 ${previous.favorite} 变成了 ${current.favorite}。`
      : current.favorite === previous.favorite
        ? `${current.favorite} remained the most visited resort across both seasons.`
        : `Favorite resort shifted from ${previous.favorite} to ${current.favorite}.`,
    locale === "zh"
      ? effectivePerDayDelta >= 0
        ? `平均每天有效雪时提升了大约 ${formatMinutes(Math.round(effectivePerDayDelta * 60), locale)}。`
        : `平均每天有效雪时下降了大约 ${formatMinutes(Math.round(Math.abs(effectivePerDayDelta) * 60), locale)}。`
      : effectivePerDayDelta >= 0
        ? `Average effective ski time per day increased by about ${formatMinutes(Math.round(effectivePerDayDelta * 60), locale)}.`
        : `Average effective ski time per day decreased by about ${formatMinutes(Math.round(Math.abs(effectivePerDayDelta) * 60), locale)}.`
  ];
}

export function toRecordPreview(record: SkiRecordRow, locale: Locale) {
  const dictionary = getDictionary(locale);

  return {
    id: record.id,
    date: record.date,
    resort: getLocalizedResortName(locale, record.resortName, record.resortId),
    duration: formatMinutes(record.durationMinutes, locale),
    distance: formatDistance(record.distanceKm, locale),
    effective: formatMinutes(record.effectiveSkiMinutes, locale),
    note: record.notes ?? "",
    source: record.source,
    sourceLabel:
      record.source === "manual"
        ? dictionary.records.sourceLabels.manual
        : dictionary.records.sourceLabels.feishu_import
  };
}

export function toRecordView(record: SkiRecordRow, locale: Locale): RecordView {
  const dictionary = getDictionary(locale);

  return {
    id: record.id,
    date: record.date,
    season: record.season,
    resortId: record.resortId,
    resortName: getLocalizedResortName(locale, record.resortName, record.resortId),
    startTime: record.startTime,
    endTime: record.endTime,
    durationMinutes: record.durationMinutes,
    distanceKm: record.distanceKm,
    effectiveSkiMinutes: record.effectiveSkiMinutes,
    notes: record.notes,
    source: record.source,
    sourceLabel:
      record.source === "manual"
        ? dictionary.records.sourceLabels.manual
        : dictionary.records.sourceLabels.feishu_import,
    durationLabel: formatMinutes(record.durationMinutes, locale),
    distanceLabel: formatDistance(record.distanceKm, locale),
    effectiveLabel: formatMinutes(record.effectiveSkiMinutes, locale)
  };
}
