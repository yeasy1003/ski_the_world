import path from "node:path";
import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

import { buildSeededRecordsByResortSlug, seededResorts } from "@/src/db/seed";

const dataDir = path.join(process.cwd(), ".data");
const databaseFile = path.join(dataDir, "ski-the-world.sqlite");

declare global {
  var __skiTheWorldSqliteDb: DatabaseSync | undefined;
  var __skiTheWorldSqliteDbReady: boolean | undefined;
}

function createDatabase() {
  mkdirSync(dataDir, { recursive: true });

  return new DatabaseSync(databaseFile);
}

function bootstrapDatabase(db: DatabaseSync) {
  db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS resorts (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      country TEXT NOT NULL,
      region TEXT NOT NULL,
      terrain TEXT NOT NULL,
      season_window TEXT NOT NULL,
      access TEXT NOT NULL,
      highlight TEXT NOT NULL,
      good_for TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS ski_records (
      id TEXT PRIMARY KEY,
      external_record_id TEXT UNIQUE,
      source TEXT NOT NULL,
      date TEXT NOT NULL,
      season TEXT NOT NULL,
      resort_id TEXT REFERENCES resorts(id) ON DELETE SET NULL,
      resort_name TEXT NOT NULL,
      start_time TEXT,
      end_time TEXT,
      duration_minutes INTEGER NOT NULL,
      distance_km REAL NOT NULL,
      effective_ski_minutes INTEGER NOT NULL,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS import_jobs (
      id TEXT PRIMARY KEY,
      source TEXT NOT NULL,
      status TEXT NOT NULL,
      imported_count INTEGER NOT NULL DEFAULT 0,
      deduplicated_count INTEGER NOT NULL DEFAULT 0,
      note TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS ski_records_season_idx ON ski_records (season);
    CREATE INDEX IF NOT EXISTS ski_records_date_idx ON ski_records (date);
  `);

  const insertResort = db.prepare(`
    INSERT OR IGNORE INTO resorts (
      id,
      slug,
      name,
      country,
      region,
      terrain,
      season_window,
      access,
      highlight,
      good_for
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const resort of seededResorts) {
    insertResort.run(
      resort.id,
      resort.slug,
      resort.name,
      resort.country,
      resort.region,
      resort.terrain,
      resort.seasonWindow,
      resort.access,
      resort.highlight,
      resort.goodFor
    );
  }

  const resortRows = db.prepare("SELECT id, slug FROM resorts").all() as Array<{
    id: string;
    slug: string;
  }>;
  const resortIdBySlug = new Map(resortRows.map((resort) => [resort.slug, resort.id]));

  const insertRecord = db.prepare(`
    INSERT OR IGNORE INTO ski_records (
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
  `);

  for (const record of buildSeededRecordsByResortSlug()) {
    insertRecord.run(
      record.id,
      record.externalRecordId,
      record.source,
      record.date,
      record.season,
      resortIdBySlug.get(record.resortSlug) ?? null,
      record.resortName,
      record.startTime,
      record.endTime,
      record.durationMinutes,
      record.distanceKm,
      record.effectiveSkiMinutes,
      record.notes
    );
  }
}

export function getDb() {
  const db = globalThis.__skiTheWorldSqliteDb ?? (globalThis.__skiTheWorldSqliteDb = createDatabase());

  if (!globalThis.__skiTheWorldSqliteDbReady) {
    bootstrapDatabase(db);
    globalThis.__skiTheWorldSqliteDbReady = true;
  }

  return db;
}
