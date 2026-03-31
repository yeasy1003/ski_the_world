"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { getDictionary } from "@/src/lib/dictionary";
import type { FeishuImportDefaults } from "@/src/lib/feishu-bitable";
import type { Locale } from "@/src/lib/locale";

type ImportJobButtonProps = {
  locale: Locale;
  defaults: FeishuImportDefaults;
};

type ImportFormState = {
  bitableUrl: string;
  appToken: string;
  tableId: string;
  viewId: string;
};

type ParsedTarget = {
  appToken?: string;
  tableId?: string;
  viewId?: string;
};

function buildInitialState(defaults: FeishuImportDefaults): ImportFormState {
  return {
    bitableUrl: defaults.bitableUrl,
    appToken: defaults.appToken,
    tableId: defaults.tableId,
    viewId: defaults.viewId
  };
}

export function ImportJobButton({ locale, defaults }: ImportJobButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formState, setFormState] = useState(() => buildInitialState(defaults));
  const [message, setMessage] = useState<string | null>(null);
  const dictionary = getDictionary(locale);
  const parsedTarget = parseBitableUrlPreview(formState.bitableUrl);
  const resolvedAppToken = formState.appToken || parsedTarget.appToken || defaults.appToken;
  const resolvedTableId = formState.tableId || parsedTarget.tableId || defaults.tableId;
  const resolvedViewId = formState.viewId || parsedTarget.viewId || defaults.viewId;
  const importCopy =
    locale === "zh"
      ? {
          credentials: "应用凭证",
          target: "解析后的目标",
          view: "视图范围",
          ready: "已就绪",
          missing: "缺失",
          defaults: "环境默认值",
          manual: "表单输入",
          parsed: "链接解析",
          missingView: "全部视图",
          applyParsed: "应用链接解析结果"
        }
      : {
          credentials: "App credentials",
          target: "Resolved target",
          view: "View scope",
          ready: "Ready",
          missing: "Missing",
          defaults: "Environment defaults",
          manual: "Form fields",
          parsed: "Parsed from URL",
          missingView: "All views",
          applyParsed: "Apply parsed values"
        };
  const canApplyParsed = Boolean(parsedTarget.appToken || parsedTarget.tableId || parsedTarget.viewId);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/import", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formState)
      });

      const payload = (await response.json()) as { message?: string; ok?: boolean };
      setMessage(payload.message ?? dictionary.records.importJobCreated);

      if (!response.ok || !payload.ok) {
        return;
      }

      startTransition(() => {
        router.refresh();
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="stack-row">
      <p className="muted">{dictionary.records.importForm.helper}</p>
      <div className="import-preview-grid">
        <article className="import-preview-card">
          <span>{importCopy.credentials}</span>
          <strong>{defaults.hasCredentials ? importCopy.ready : importCopy.missing}</strong>
          <p className="muted">{defaults.hasCredentials ? importCopy.defaults : dictionary.records.importForm.missingCredentials}</p>
        </article>

        <article className="import-preview-card">
          <span>{importCopy.target}</span>
          <strong>{resolvedAppToken && resolvedTableId ? `${resolvedAppToken} / ${resolvedTableId}` : "--"}</strong>
          <p className="muted">
            {formState.appToken || formState.tableId
              ? importCopy.manual
              : parsedTarget.appToken || parsedTarget.tableId
                ? importCopy.parsed
                : importCopy.defaults}
          </p>
        </article>

        <article className="import-preview-card">
          <span>{importCopy.view}</span>
          <strong>{resolvedViewId || "--"}</strong>
          <p className="muted">{resolvedViewId || importCopy.missingView}</p>
        </article>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="form-field form-field-wide">
          <span>{dictionary.records.importForm.bitableUrl}</span>
          <input
            onChange={(event) => setFormState((current) => ({ ...current, bitableUrl: event.target.value }))}
            placeholder={dictionary.records.importForm.bitableUrlPlaceholder}
            type="url"
            value={formState.bitableUrl}
          />
        </label>

        <label className="form-field">
          <span>{dictionary.records.importForm.appToken}</span>
          <input
            onChange={(event) => setFormState((current) => ({ ...current, appToken: event.target.value }))}
            placeholder={dictionary.records.importForm.appTokenPlaceholder}
            value={formState.appToken}
          />
        </label>

        <label className="form-field">
          <span>{dictionary.records.importForm.tableId}</span>
          <input
            onChange={(event) => setFormState((current) => ({ ...current, tableId: event.target.value }))}
            placeholder={dictionary.records.importForm.tableIdPlaceholder}
            value={formState.tableId}
          />
        </label>

        <label className="form-field form-field-wide">
          <span>{dictionary.records.importForm.viewId}</span>
          <input
            onChange={(event) => setFormState((current) => ({ ...current, viewId: event.target.value }))}
            placeholder={dictionary.records.importForm.viewIdPlaceholder}
            value={formState.viewId}
          />
        </label>

        <div className="form-actions form-field-wide">
          {canApplyParsed ? (
            <button
              className="button button-secondary button-small"
              onClick={() =>
                setFormState((current) => ({
                  ...current,
                  appToken: current.appToken || parsedTarget.appToken || "",
                  tableId: current.tableId || parsedTarget.tableId || "",
                  viewId: current.viewId || parsedTarget.viewId || ""
                }))
              }
              type="button"
            >
              {importCopy.applyParsed}
            </button>
          ) : null}
          <button className="button button-secondary" disabled={isSubmitting || isPending} type="submit">
            {isSubmitting || isPending
              ? dictionary.records.importForm.submitting
              : dictionary.records.importForm.submit}
          </button>
          <p className="form-hint">
            {defaults.hasCredentials
              ? dictionary.records.importForm.useDefaults
              : dictionary.records.importForm.missingCredentials}
          </p>
          {!defaults.hasDefaultTarget ? (
            <p className="form-hint">{dictionary.records.importForm.missingTarget}</p>
          ) : null}
          {message ? <p className="form-message">{message}</p> : null}
        </div>
      </form>
    </div>
  );
}

function parseBitableUrlPreview(value: string): ParsedTarget {
  if (!value) {
    return {};
  }

  try {
    const parsedUrl = new URL(value);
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
  } catch {
    return {};
  }
}
