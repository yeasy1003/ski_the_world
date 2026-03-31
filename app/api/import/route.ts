import { createImportJob, listImportJobs, listResorts, updateImportJob, upsertImportedSkiRecord } from "@/src/db/queries";
import { getDictionary } from "@/src/lib/dictionary";
import {
  FeishuImportError,
  getFeishuImportDefaults,
  listFeishuBitableRecords,
  mapFeishuRecordToImportPayload,
  resolveFeishuImportTarget,
  type FeishuImportFormInput
} from "@/src/lib/feishu-bitable";
import { parseRecordPayload } from "@/src/lib/record-payload";
import { getCurrentLocale } from "@/src/lib/server-locale";
import { getImportSteps, getRecordFields } from "@/src/lib/site-data";

export const runtime = "nodejs";

export async function GET() {
  const locale = await getCurrentLocale();
  const jobs = await listImportJobs();

  return Response.json({
    mode: "manual-trigger",
    defaults: getFeishuImportDefaults(),
    templateFields: getRecordFields(locale),
    steps: getImportSteps(locale),
    recentJobs: jobs
  });
}

export async function POST(request: Request) {
  const locale = await getCurrentLocale();
  const dictionary = getDictionary(locale);
  const payload = ((await request.json().catch(() => ({}))) ?? {}) as FeishuImportFormInput;
  const job = await createImportJob({
    source: "feishu_bitable",
    status: "running",
    note: "Preparing Feishu Bitable import."
  });

  if (!job) {
    return Response.json(
      {
        ok: false,
        message: dictionary.api.importFailed
      },
      { status: 500 }
    );
  }

  try {
    const target = resolveFeishuImportTarget(payload);
    const [feishuRecords, resorts] = await Promise.all([listFeishuBitableRecords(target), listResorts()]);
    const resortIdByName = new Map(
      resorts.map((resort) => [normalizeResortName(resort.name), resort.id])
    );

    let importedCount = 0;
    let deduplicatedCount = 0;
    let invalidCount = 0;
    const invalidExamples: string[] = [];

    for (const record of feishuRecords) {
      try {
        const importedRecord = mapFeishuRecordToImportPayload(record, resortIdByName);
        const parsed = parseRecordPayload(importedRecord as Record<string, unknown>, locale);

        if (!parsed.ok) {
          throw new Error(parsed.message);
        }

        const result = await upsertImportedSkiRecord({
          ...parsed.data,
          source: "feishu_import",
          externalRecordId: importedRecord.externalRecordId
        });

        importedCount += 1;

        if (result.action === "updated") {
          deduplicatedCount += 1;
        }
      } catch (error) {
        invalidCount += 1;

        if (invalidExamples.length < 3) {
          invalidExamples.push(describeInvalidRecord(record, error));
        }
      }
    }

    const status = importedCount === 0 && feishuRecords.length > 0 ? "failed" : "succeeded";
    const note = buildImportJobNote({
      appToken: target.appToken,
      tableId: target.tableId,
      viewId: target.viewId,
      fetchedCount: feishuRecords.length,
      importedCount,
      deduplicatedCount,
      invalidCount,
      invalidExamples
    });

    const updatedJob = await updateImportJob(job.id, {
      status,
      importedCount,
      deduplicatedCount,
      note
    });

    if (status === "failed") {
      return Response.json(
        {
          ok: false,
          job: updatedJob ?? job,
          message: dictionary.api.importFailed
        },
        { status: 400 }
      );
    }

    return Response.json({
      ok: true,
      job: updatedJob ?? job,
      message:
        feishuRecords.length === 0
          ? dictionary.api.importEmpty
          : dictionary.api.importSucceeded(importedCount, deduplicatedCount, invalidCount)
    });
  } catch (error) {
    const updatedJob = await updateImportJob(job.id, {
      status: "failed",
      note: buildFailureNote(error)
    });

    return Response.json(
      {
        ok: false,
        job: updatedJob ?? job,
        message: getImportErrorMessage(locale, error)
      },
      {
        status: getImportErrorStatus(error)
      }
    );
  }
}

function normalizeResortName(value: string) {
  return value.trim().toLowerCase().replace(/[\s_\-()（）[\]【】/]+/g, "");
}

function describeInvalidRecord(record: { record_id?: string; recordId?: string }, error: unknown) {
  const recordId = record.record_id ?? record.recordId ?? "unknown-record";

  if (error instanceof Error && error.message) {
    return `${recordId}: ${error.message}`;
  }

  return `${recordId}: invalid record`;
}

function buildImportJobNote(input: {
  appToken: string;
  tableId: string;
  viewId: string | null;
  fetchedCount: number;
  importedCount: number;
  deduplicatedCount: number;
  invalidCount: number;
  invalidExamples: string[];
}) {
  const parts = [
    `app ${input.appToken}`,
    `table ${input.tableId}`,
    input.viewId ? `view ${input.viewId}` : null,
    `fetched ${input.fetchedCount}`,
    `imported ${input.importedCount}`,
    `deduplicated ${input.deduplicatedCount}`,
    input.invalidCount > 0 ? `invalid ${input.invalidCount}` : null,
    input.invalidExamples.length > 0 ? `samples ${input.invalidExamples.join(" | ")}` : null
  ];

  return parts.filter(Boolean).join(" · ");
}

function buildFailureNote(error: unknown) {
  if (error instanceof FeishuImportError) {
    return error.details ? `${error.message} (${error.details})` : error.message;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Import failed with an unknown error.";
}

function getImportErrorStatus(error: unknown) {
  if (!(error instanceof FeishuImportError)) {
    return 500;
  }

  if (error.code === "missing_credentials" || error.code === "missing_target" || error.code === "invalid_bitable_url") {
    return 400;
  }

  if (error.code === "auth_failed") {
    return 401;
  }

  return 502;
}

function getImportErrorMessage(locale: "zh" | "en", error: unknown) {
  const dictionary = getDictionary(locale);

  if (!(error instanceof FeishuImportError)) {
    return dictionary.api.importFailed;
  }

  if (error.code === "missing_credentials") {
    return dictionary.api.importConfigMissing;
  }

  if (error.code === "missing_target") {
    return dictionary.api.importTargetMissing;
  }

  if (error.code === "invalid_bitable_url") {
    return dictionary.api.importUrlInvalid;
  }

  if (error.code === "auth_failed") {
    return dictionary.api.importAuthFailed;
  }

  if (error.details) {
    return dictionary.api.importFetchFailed(error.details);
  }

  return dictionary.api.importFailed;
}
