import { date, doublePrecision, integer, pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const resorts = pgTable(
  "resorts",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    country: text("country").notNull(),
    region: text("region").notNull(),
    terrain: text("terrain").notNull(),
    seasonWindow: text("season_window").notNull(),
    access: text("access").notNull(),
    highlight: text("highlight").notNull(),
    goodFor: text("good_for").notNull(),
    createdAt: timestamp("created_at", { withTimezone: false }).defaultNow().notNull()
  },
  (table) => [uniqueIndex("resorts_slug_unique").on(table.slug)]
);

export const skiRecords = pgTable(
  "ski_records",
  {
    id: text("id").primaryKey(),
    externalRecordId: text("external_record_id"),
    source: text("source").notNull(),
    date: date("date", { mode: "string" }).notNull(),
    season: text("season").notNull(),
    resortId: text("resort_id").references(() => resorts.id, { onDelete: "set null" }),
    resortName: text("resort_name").notNull(),
    startTime: text("start_time"),
    endTime: text("end_time"),
    durationMinutes: integer("duration_minutes").notNull(),
    distanceKm: doublePrecision("distance_km").notNull(),
    effectiveSkiMinutes: integer("effective_ski_minutes").notNull(),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: false }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: false }).defaultNow().notNull()
  },
  (table) => [uniqueIndex("ski_records_external_record_id_unique").on(table.externalRecordId)]
);

export const importJobs = pgTable("import_jobs", {
  id: text("id").primaryKey(),
  source: text("source").notNull(),
  status: text("status").notNull(),
  importedCount: integer("imported_count").notNull().default(0),
  deduplicatedCount: integer("deduplicated_count").notNull().default(0),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: false }).defaultNow().notNull()
});

export const schema = {
  resorts,
  skiRecords,
  importJobs
};
