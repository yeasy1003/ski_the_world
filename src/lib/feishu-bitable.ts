type FeishuImportErrorCode =
  | "missing_credentials"
  | "missing_target"
  | "invalid_bitable_url"
  | "auth_failed"
  | "fetch_failed"
  | "invalid_response";

export class FeishuImportError extends Error {
  code: FeishuImportErrorCode;
  details?: string;

  constructor(code: FeishuImportErrorCode, message: string, details?: string) {
    super(message);
    this.name = "FeishuImportError";
    this.code = code;
    this.details = details;
  }
}

type FeishuApiPayload<T> = {
  code?: number;
  msg?: string;
  data?: T;
  tenant_access_token?: string;
  expire?: number;
};

export type FeishuImportFormInput = {
  bitableUrl?: string | null;
  appToken?: string | null;
  tableId?: string | null;
  viewId?: string | null;
};

export type FeishuImportDefaults = {
  bitableUrl: string;
  appToken: string;
  tableId: string;
  viewId: string;
  hasCredentials: boolean;
  hasDefaultTarget: boolean;
};

export type FeishuImportTarget = {
  bitableUrl: string | null;
  appToken: string;
  tableId: string;
  viewId: string | null;
};

export type FeishuBitableRecord = {
  record_id?: string;
  recordId?: string;
  fields?: Record<string, unknown>;
};

export type ImportedFeishuRecord = {
  externalRecordId: string;
  date: string | null;
  resortName: string | null;
  startTime: string | null;
  endTime: string | null;
  durationMinutes: number | null;
  distanceKm: number | null;
  effectiveSkiMinutes: number | null;
  notes: string | null;
  resortId: string | null;
};

type ParsedBitableUrl = {
  appToken?: string;
  tableId?: string;
  viewId?: string;
};

type TokenCache = {
  accessToken: string;
  expiresAt: number;
};

const FEISHU_API_BASE_URL = trimValue(process.env.FEISHU_OPEN_BASE_URL) ?? "https://open.feishu.cn";

const FIELD_ALIASES = {
  date: ["date", "日期", "滑雪日期", "ski_date", "session_date", "day"],
  resortName: ["resort_name", "雪场", "雪场名称", "resort", "mountain", "地点", "山头"],
  startTime: ["start_time", "开始时间", "开始", "session_start", "start"],
  endTime: ["end_time", "结束时间", "结束", "session_end", "end"],
  durationMinutes: ["duration_minutes", "运动时间", "运动时长", "时长", "时长分钟", "duration", "duration_min"],
  distanceKm: ["distance_km", "滑行里程", "里程", "距离", "distance", "km"],
  effectiveSkiMinutes: [
    "effective_ski_minutes",
    "有效雪时",
    "有效时长",
    "有效滑行时长",
    "effective",
    "effective_minutes"
  ],
  notes: ["notes", "备注", "说明", "总结", "note", "comment", "comments"]
} as const;

declare global {
  var __skiTheWorldFeishuTokenCache: TokenCache | undefined;
}

export function getFeishuImportDefaults(): FeishuImportDefaults {
  const bitableUrl = trimValue(process.env.FEISHU_BITABLE_URL) ?? "";
  const appToken = trimValue(process.env.FEISHU_BITABLE_APP_TOKEN) ?? "";
  const tableId = trimValue(process.env.FEISHU_BITABLE_TABLE_ID) ?? "";
  const viewId = trimValue(process.env.FEISHU_BITABLE_VIEW_ID) ?? "";

  return {
    bitableUrl,
    appToken,
    tableId,
    viewId,
    hasCredentials: Boolean(trimValue(process.env.FEISHU_APP_ID) && trimValue(process.env.FEISHU_APP_SECRET)),
    hasDefaultTarget: Boolean(appToken && tableId)
  };
}

export function resolveFeishuImportTarget(input: FeishuImportFormInput): FeishuImportTarget {
  const defaults = getFeishuImportDefaults();
  const bitableUrl = trimValue(input.bitableUrl) ?? (defaults.bitableUrl || null);
  const parsedUrl = parseBitableUrl(bitableUrl);
  const appToken = trimValue(input.appToken) ?? parsedUrl.appToken ?? defaults.appToken;
  const tableId = trimValue(input.tableId) ?? parsedUrl.tableId ?? defaults.tableId;
  const viewId = trimValue(input.viewId) ?? parsedUrl.viewId ?? defaults.viewId ?? null;

  if (!defaults.hasCredentials) {
    throw new FeishuImportError("missing_credentials", "Missing FEISHU_APP_ID or FEISHU_APP_SECRET.");
  }

  if (!appToken || !tableId) {
    throw new FeishuImportError("missing_target", "Unable to resolve the Feishu Bitable app token or table id.");
  }

  return {
    bitableUrl,
    appToken,
    tableId,
    viewId
  };
}

export async function listFeishuBitableRecords(target: FeishuImportTarget) {
  const tenantAccessToken = await getTenantAccessToken();
  const items: FeishuBitableRecord[] = [];
  let pageToken: string | null = null;
  let hasMore = true;

  while (hasMore) {
    const url = new URL(
      `/open-apis/bitable/v1/apps/${encodeURIComponent(target.appToken)}/tables/${encodeURIComponent(target.tableId)}/records`,
      FEISHU_API_BASE_URL
    );
    url.searchParams.set("page_size", "500");

    if (pageToken) {
      url.searchParams.set("page_token", pageToken);
    }

    if (target.viewId) {
      url.searchParams.set("view_id", target.viewId);
    }

    const payload = await fetchFeishuPayload<{
      items?: FeishuBitableRecord[];
      page_token?: string;
      has_more?: boolean;
    }>(url.toString(), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${tenantAccessToken}`
      }
    });

    const pageItems = Array.isArray(payload.data?.items) ? payload.data.items : [];
    items.push(...pageItems);
    pageToken = payload.data?.page_token ?? null;
    hasMore = Boolean(payload.data?.has_more);

    if (hasMore && !pageToken) {
      throw new FeishuImportError("invalid_response", "Feishu pagination response is missing page_token.");
    }
  }

  return items;
}

export function mapFeishuRecordToImportPayload(
  record: FeishuBitableRecord,
  resortIdByNormalizedName: Map<string, string>
): ImportedFeishuRecord {
  const externalRecordId = trimValue(record.record_id) ?? trimValue(record.recordId);

  if (!externalRecordId) {
    throw new FeishuImportError("invalid_response", "A Feishu record is missing record_id.");
  }

  const fields = isRecord(record.fields) ? record.fields : {};
  const resortName = normalizeTextField(getFieldValue(fields, FIELD_ALIASES.resortName));

  return {
    externalRecordId,
    date: normalizeDateField(getFieldValue(fields, FIELD_ALIASES.date)),
    resortName,
    startTime: normalizeTimeField(getFieldValue(fields, FIELD_ALIASES.startTime)),
    endTime: normalizeTimeField(getFieldValue(fields, FIELD_ALIASES.endTime)),
    durationMinutes: normalizeNumberField(getFieldValue(fields, FIELD_ALIASES.durationMinutes)),
    distanceKm: normalizeNumberField(getFieldValue(fields, FIELD_ALIASES.distanceKm)),
    effectiveSkiMinutes: normalizeNumberField(getFieldValue(fields, FIELD_ALIASES.effectiveSkiMinutes)),
    notes: normalizeTextField(getFieldValue(fields, FIELD_ALIASES.notes)),
    resortId: resortName ? resortIdByNormalizedName.get(normalizeFieldName(resortName)) ?? null : null
  };
}

function parseBitableUrl(value: string | null): ParsedBitableUrl {
  if (!value) {
    return {};
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(value);
  } catch {
    throw new FeishuImportError("invalid_bitable_url", "Invalid Feishu Bitable URL.");
  }

  const pathnameMatch = parsedUrl.pathname.match(/\/base\/([^/?#]+)/i);

  return {
    appToken: pathnameMatch?.[1],
    tableId:
      parsedUrl.searchParams.get("table") ??
      parsedUrl.searchParams.get("tableId") ??
      parsedUrl.searchParams.get("table_id") ??
      undefined,
    viewId:
      parsedUrl.searchParams.get("view") ??
      parsedUrl.searchParams.get("viewId") ??
      parsedUrl.searchParams.get("view_id") ??
      undefined
  };
}

async function getTenantAccessToken() {
  const cached = globalThis.__skiTheWorldFeishuTokenCache;

  if (cached && cached.expiresAt > Date.now() + 60_000) {
    return cached.accessToken;
  }

  const appId = trimValue(process.env.FEISHU_APP_ID);
  const appSecret = trimValue(process.env.FEISHU_APP_SECRET);

  if (!appId || !appSecret) {
    throw new FeishuImportError("missing_credentials", "Missing FEISHU_APP_ID or FEISHU_APP_SECRET.");
  }

  const payload = await fetchFeishuPayload<{
    tenant_access_token?: string;
    expire?: number;
  }>(new URL("/open-apis/auth/v3/tenant_access_token/internal", FEISHU_API_BASE_URL).toString(), {
    method: "POST",
    body: JSON.stringify({
      app_id: appId,
      app_secret: appSecret
    })
  });

  const accessToken = trimValue(payload.tenant_access_token) ?? trimValue(payload.data?.tenant_access_token);
  const expireSeconds = normalizeNumberField(payload.expire) ?? normalizeNumberField(payload.data?.expire) ?? 7200;

  if (!accessToken) {
    throw new FeishuImportError("auth_failed", "Feishu auth succeeded without returning tenant_access_token.");
  }

  globalThis.__skiTheWorldFeishuTokenCache = {
    accessToken,
    expiresAt: Date.now() + expireSeconds * 1000
  };

  return accessToken;
}

async function fetchFeishuPayload<T>(url: string, init: RequestInit) {
  const response = await fetch(url, {
    ...init,
    cache: "no-store",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(init.headers ?? {})
    }
  });

  let payload: FeishuApiPayload<T>;

  try {
    payload = (await response.json()) as FeishuApiPayload<T>;
  } catch {
    throw new FeishuImportError("invalid_response", "Feishu API returned a non-JSON response.");
  }

  if (!response.ok || payload.code !== 0) {
    const message = payload.msg ?? `${response.status} ${response.statusText}`.trim();
    const code = response.status === 401 || response.status === 403 ? "auth_failed" : "fetch_failed";

    throw new FeishuImportError(code, `Feishu API request failed: ${message}`, message);
  }

  return payload;
}

function getFieldValue(
  fields: Record<string, unknown>,
  aliases: readonly string[]
): unknown {
  const normalizedFields = new Map<string, unknown>();

  for (const [key, value] of Object.entries(fields)) {
    normalizedFields.set(normalizeFieldName(key), value);
  }

  for (const alias of aliases) {
    const match = normalizedFields.get(normalizeFieldName(alias));

    if (match !== undefined) {
      return match;
    }
  }

  return null;
}

function normalizeFieldName(value: string) {
  return value.trim().toLowerCase().replace(/[\s_\-()（）[\]【】/]+/g, "");
}

function normalizeTextField(value: unknown): string | null {
  if (typeof value === "string") {
    const trimmed = value.trim();

    return trimmed ? trimmed : null;
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  if (Array.isArray(value)) {
    const parts = value.map((entry) => normalizeTextField(entry)).filter(Boolean);

    return parts.length > 0 ? parts.join(", ") : null;
  }

  if (isRecord(value)) {
    return (
      normalizeTextField(value.text) ??
      normalizeTextField(value.name) ??
      normalizeTextField(value.title) ??
      normalizeTextField(value.value)
    );
  }

  return null;
}

function normalizeNumberField(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const matched = value.replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);

    if (!matched) {
      return null;
    }

    const parsed = Number(matched[0]);

    return Number.isFinite(parsed) ? parsed : null;
  }

  if (Array.isArray(value) && value.length > 0) {
    return normalizeNumberField(value[0]);
  }

  if (isRecord(value)) {
    return (
      normalizeNumberField(value.value) ??
      normalizeNumberField(value.number) ??
      normalizeNumberField(value.amount) ??
      normalizeNumberField(value.text)
    );
  }

  return null;
}

function normalizeDateField(value: unknown): string | null {
  if (typeof value === "string") {
    const trimmed = value.trim();

    if (!trimmed) {
      return null;
    }

    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      return trimmed;
    }

    if (/^\d{4}\/\d{1,2}\/\d{1,2}$/.test(trimmed)) {
      const [year, month, day] = trimmed.split("/");

      return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    }

    if (/^\d{10,13}$/.test(trimmed)) {
      return timestampToDateLabel(Number(trimmed));
    }

    const timestamp = Date.parse(trimmed);

    return Number.isNaN(timestamp) ? null : timestampToDateLabel(timestamp);
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    return timestampToDateLabel(value);
  }

  if (Array.isArray(value) && value.length > 0) {
    return normalizeDateField(value[0]);
  }

  if (isRecord(value)) {
    return normalizeDateField(value.value) ?? normalizeDateField(value.text);
  }

  return null;
}

function normalizeTimeField(value: unknown): string | null {
  if (typeof value === "string") {
    const trimmed = value.trim();

    if (!trimmed) {
      return null;
    }

    const clockMatch = trimmed.match(/(\d{1,2}):(\d{2})/);

    if (clockMatch) {
      return `${clockMatch[1].padStart(2, "0")}:${clockMatch[2]}`;
    }

    if (/^\d{10,13}$/.test(trimmed)) {
      return timestampToTimeLabel(Number(trimmed));
    }

    const timestamp = Date.parse(trimmed);

    return Number.isNaN(timestamp) ? null : timestampToTimeLabel(timestamp);
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    return timestampToTimeLabel(value);
  }

  if (Array.isArray(value) && value.length > 0) {
    return normalizeTimeField(value[0]);
  }

  if (isRecord(value)) {
    return normalizeTimeField(value.value) ?? normalizeTimeField(value.text);
  }

  return null;
}

function timestampToDateLabel(value: number) {
  const timestamp = value > 9999999999 ? value : value * 1000;
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });

  return formatter.format(new Date(timestamp));
}

function timestampToTimeLabel(value: number) {
  const timestamp = value > 9999999999 ? value : value * 1000;
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  return formatter.format(new Date(timestamp));
}

function trimValue(value: string | null | undefined) {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();

  return trimmed ? trimmed : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
