import { createSkiRecord, listSkiRecords, toRecordView } from "@/src/db/queries";
import { getDictionary } from "@/src/lib/dictionary";
import { parseRecordPayload } from "@/src/lib/record-payload";
import { getCurrentLocale } from "@/src/lib/server-locale";

export const runtime = "nodejs";

export async function GET() {
  const locale = await getCurrentLocale();
  const records = await listSkiRecords();

  return Response.json({
    records: records.map((record) => toRecordView(record, locale))
  });
}

export async function POST(request: Request) {
  const locale = await getCurrentLocale();
  const dictionary = getDictionary(locale);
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

  const record = await createSkiRecord({
    ...parsed.data,
    source: "manual"
  });

  return Response.json(
    {
      ok: true,
      message: dictionary.records.form.saveSuccess,
      record: toRecordView(record, locale)
    },
    { status: 201 }
  );
}
