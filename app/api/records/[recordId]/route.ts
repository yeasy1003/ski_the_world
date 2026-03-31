import { deleteSkiRecord, getSkiRecordById, toRecordView, updateSkiRecord } from "@/src/db/queries";
import { getDictionary } from "@/src/lib/dictionary";
import { parseRecordPayload } from "@/src/lib/record-payload";
import { getCurrentLocale } from "@/src/lib/server-locale";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{
    recordId: string;
  }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  const locale = await getCurrentLocale();
  const dictionary = getDictionary(locale);
  const { recordId } = await context.params;
  const existingRecord = await getSkiRecordById(recordId);

  if (!existingRecord) {
    return Response.json(
      {
        ok: false,
        message: dictionary.api.recordNotFound
      },
      { status: 404 }
    );
  }

  const payload = (await request.json()) as Record<string, unknown>;
  const parsed = parseRecordPayload(payload, locale);

  if (!parsed.ok) {
    return Response.json(
      {
        ok: false,
        message: parsed.message
      },
      { status: 400 }
    );
  }

  const record = await updateSkiRecord(recordId, {
    ...parsed.data,
    source: existingRecord.source as "manual" | "feishu_import",
    externalRecordId: existingRecord.externalRecordId
  });

  return Response.json({
    ok: true,
    message: dictionary.records.editSaved,
    record: record ? toRecordView(record, locale) : null
  });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const locale = await getCurrentLocale();
  const dictionary = getDictionary(locale);
  const { recordId } = await context.params;
  const deleted = await deleteSkiRecord(recordId);

  if (!deleted) {
    return Response.json(
      {
        ok: false,
        message: dictionary.api.recordNotFound
      },
      { status: 404 }
    );
  }

  return Response.json({
    ok: true,
    message: dictionary.records.deleteSuccess,
    recordId
  });
}
