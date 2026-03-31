import type { Metadata } from "next";
import { unstable_noStore as noStore } from "next/cache";

import { ImportJobButton } from "@/src/components/import-job-button";
import { RecordEntryForm } from "@/src/components/record-entry-form";
import { RecordLogbook } from "@/src/components/record-logbook";
import { getCurrentSeasonSnapshot, listImportJobs, listResorts, listSkiRecords, toRecordView } from "@/src/db/queries";
import { getDictionary, getImportStatusLabel, getSourceLabel } from "@/src/lib/dictionary";
import { getFeishuImportDefaults } from "@/src/lib/feishu-bitable";
import { getCurrentLocale } from "@/src/lib/server-locale";
import { getLocalizedResortName, getRecordFields } from "@/src/lib/site-data";

export const metadata: Metadata = {
  title: "Records"
};

export default async function RecordsPage() {
  noStore();
  const locale = await getCurrentLocale();
  const dictionary = getDictionary(locale);
  const recordFields = getRecordFields(locale);
  const importDefaults = getFeishuImportDefaults();

  const [currentSeason, records, resorts, importJobs] = await Promise.all([
    getCurrentSeasonSnapshot(locale),
    listSkiRecords(),
    listResorts(),
    listImportJobs()
  ]);
  const recordViews = records.map((record) => toRecordView(record, locale));
  const resortOptions = resorts.map((resort) => ({
    id: resort.id,
    name: resort.name,
    label: getLocalizedResortName(locale, resort.name, resort.id)
  }));

  return (
    <main className="page">
      <section className="page-hero">
        <div className="page-copy">
          <span className="eyebrow">{dictionary.records.eyebrow}</span>
          <h1>{dictionary.records.title}</h1>
          <p className="lede">{dictionary.records.lede}</p>
        </div>
      </section>

      <section className="section">
        <div className="metric-grid">
          <article className="panel">
            <p className="panel-label">{dictionary.records.seasonTitle}</p>
            <div className="number-grid">
              <div className="number-card">
                <span>{dictionary.records.skiDays}</span>
                <strong>{currentSeason.skiDays}</strong>
              </div>
              <div className="number-card">
                <span>{dictionary.records.distance}</span>
                <strong>{currentSeason.distance}</strong>
              </div>
              <div className="number-card">
                <span>{dictionary.records.totalTime}</span>
                <strong>{currentSeason.duration}</strong>
              </div>
              <div className="number-card">
                <span>{dictionary.records.effective}</span>
                <strong>{currentSeason.effective}</strong>
              </div>
            </div>
          </article>

          <article className="panel">
            <div className="section-heading">
              <h2>{dictionary.records.importRulesTitle}</h2>
              <p>{dictionary.records.importRulesBody}</p>
            </div>
            <ImportJobButton defaults={importDefaults} locale={locale} />
            <div className="timeline-list">
              {dictionary.records.importRules.map((item) => (
                <div className="timeline-item" key={item.title}>
                  <h3>{item.title}</h3>
                  <p className="muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="section-heading">
              <h2>{dictionary.records.usefulTitle}</h2>
              <p>{dictionary.records.usefulBody}</p>
            </div>
            <div className="timeline-list">
              {dictionary.records.useful.map((item) => (
                <div className="timeline-item" key={item.title}>
                  <h3>{item.title}</h3>
                  <p className="muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section split-grid">
        <article className="panel">
          <div className="section-heading">
            <h2>{dictionary.records.manualTitle}</h2>
            <p>{dictionary.records.manualBody}</p>
          </div>

          <RecordEntryForm
            locale={locale}
            resorts={resortOptions}
          />
        </article>

        <article className="panel">
          <div className="section-heading">
            <h2>{dictionary.records.importJobsTitle}</h2>
            <p>{dictionary.records.importJobsBody}</p>
          </div>

          <div className="timeline-list">
            {importJobs.length > 0 ? (
              importJobs.map((job) => (
                <div className="timeline-item" key={job.id}>
                  <h3>{getSourceLabel(locale, job.source)}</h3>
                  <p className="muted">{dictionary.records.importJobLine(getImportStatusLabel(locale, job.status), job.importedCount, job.deduplicatedCount)}</p>
                  {job.note ? <p className="muted">{job.note}</p> : null}
                </div>
              ))
            ) : (
              <div className="timeline-item">
                <h3>{dictionary.records.noImportJobsTitle}</h3>
                <p className="muted">{dictionary.records.noImportJobsBody}</p>
              </div>
            )}
          </div>
        </article>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>{dictionary.records.fieldTitle}</h2>
          <p>{dictionary.records.fieldBody}</p>
        </div>

        <div className="field-grid">
          {recordFields.map((field) => (
            <article className="field-card" key={field.name}>
              <header>
                <h3>{field.name}</h3>
                <span className="tag">{field.required ? dictionary.common.required : dictionary.common.optional}</span>
              </header>
              <p className="muted">{field.description}</p>
              <div className="meta-row">
                <span>{field.type}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <RecordLogbook
        locale={locale}
        records={recordViews}
        resorts={resortOptions}
      />
    </main>
  );
}
