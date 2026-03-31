import { getDictionary } from "@/src/lib/dictionary";
import type { Locale } from "@/src/lib/locale";

export type ParsedRecordPayload = {
  date: string;
  resortName: string;
  durationMinutes: number;
  distanceKm: number;
  effectiveSkiMinutes: number;
  startTime: string | null;
  endTime: string | null;
  notes: string | null;
  resortId: string | null;
};

export function parseRecordPayload(payload: Record<string, unknown>, locale: Locale):
  | {
      ok: true;
      data: ParsedRecordPayload;
    }
  | {
      ok: false;
      message: string;
    } {
  const dictionary = getDictionary(locale);
  const date = typeof payload.date === "string" ? payload.date.trim() : "";
  const resortName = typeof payload.resortName === "string" ? payload.resortName.trim() : "";
  const durationMinutes = normalizeNumber(payload.durationMinutes);
  const distanceKm = normalizeNumber(payload.distanceKm);
  const effectiveSkiMinutes = normalizeNumber(payload.effectiveSkiMinutes);

  if (!date || !resortName) {
    return {
      ok: false,
      message: dictionary.api.recordRequired
    };
  }

  if (durationMinutes === null || distanceKm === null || effectiveSkiMinutes === null) {
    return {
      ok: false,
      message: dictionary.api.recordNumberInvalid
    };
  }

  if (durationMinutes <= 0 || distanceKm < 0 || effectiveSkiMinutes < 0) {
    return {
      ok: false,
      message: dictionary.api.recordNegative
    };
  }

  return {
    ok: true,
    data: {
      date,
      resortName,
      durationMinutes,
      distanceKm,
      effectiveSkiMinutes,
      startTime: typeof payload.startTime === "string" && payload.startTime.trim() ? payload.startTime : null,
      endTime: typeof payload.endTime === "string" && payload.endTime.trim() ? payload.endTime : null,
      notes: typeof payload.notes === "string" && payload.notes.trim() ? payload.notes.trim() : null,
      resortId: typeof payload.resortId === "string" && payload.resortId.trim() ? payload.resortId : null
    }
  };
}

function normalizeNumber(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);

    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}
