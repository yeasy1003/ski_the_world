"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { formatDistance, formatMinutes } from "@/src/lib/formatters";
import { getDictionary } from "@/src/lib/dictionary";
import type { Locale } from "@/src/lib/locale";
import { getSeasonLabel } from "@/src/lib/season";

type ResortOption = {
  id: string;
  name: string;
  label?: string;
};

type RecordEntryFormProps = {
  locale: Locale;
  resorts: ResortOption[];
};

const initialState = {
  date: "",
  resortId: "",
  durationMinutes: "300",
  distanceKm: "28.0",
  effectiveSkiMinutes: "220",
  startTime: "",
  endTime: "",
  notes: ""
};

function getSessionMinutes(startTime: string, endTime: string) {
  if (!startTime || !endTime) {
    return null;
  }

  const [startHour, startMinute] = startTime.split(":").map(Number);
  const [endHour, endMinute] = endTime.split(":").map(Number);

  if ([startHour, startMinute, endHour, endMinute].some((value) => Number.isNaN(value))) {
    return null;
  }

  const startTotal = startHour * 60 + startMinute;
  const endTotal = endHour * 60 + endMinute;

  if (endTotal <= startTotal) {
    return null;
  }

  return endTotal - startTotal;
}

export function RecordEntryForm({ locale, resorts }: RecordEntryFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [formState, setFormState] = useState(initialState);
  const [message, setMessage] = useState<string | null>(null);
  const dictionary = getDictionary(locale);
  const sessionMinutes = getSessionMinutes(formState.startTime, formState.endTime);
  const selectedResort = resorts.find((resort) => resort.id === formState.resortId);
  const numericDuration = Number(formState.durationMinutes || 0);
  const numericDistance = Number(formState.distanceKm || 0);
  const numericEffective = Number(formState.effectiveSkiMinutes || 0);
  const seasonPreview = formState.date ? getSeasonLabel(formState.date) : null;
  const efficiency = numericDuration > 0 ? Math.min(100, Math.round((numericEffective / numericDuration) * 100)) : 0;
  const previewCopy =
    locale === "zh"
      ? {
          season: "雪季标签",
          resort: "当前雪场",
          session: "时间段预估",
          efficiency: "有效占比",
          sessionHint: "根据开始和结束时间计算",
          sessionMissing: "填写开始和结束时间后可预估整段时长",
          useSession: "用时间段填充时长",
          noResort: "尚未选择",
          noSeason: "选择日期后自动生成"
        }
      : {
          season: "Season label",
          resort: "Selected resort",
          session: "Session estimate",
          efficiency: "Effective ratio",
          sessionHint: "Calculated from start and end time",
          sessionMissing: "Add both start and end time to estimate the session length",
          useSession: "Use session range",
          noResort: "Not selected yet",
          noSeason: "Generated after a date is chosen"
        };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);

    if (!selectedResort) {
      setMessage(dictionary.records.form.selectResortBeforeCreate);
      return;
    }

    const response = await fetch("/api/records", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        date: formState.date,
        resortId: selectedResort.id,
        resortName: selectedResort.name,
        durationMinutes: formState.durationMinutes,
        distanceKm: formState.distanceKm,
        effectiveSkiMinutes: formState.effectiveSkiMinutes,
        startTime: formState.startTime || null,
        endTime: formState.endTime || null,
        notes: formState.notes || null
      })
    });

    const payload = (await response.json()) as { message?: string; ok?: boolean };

    if (!response.ok || !payload.ok) {
      setMessage(payload.message ?? dictionary.records.form.saveFailed);
      return;
    }

    setFormState(initialState);
    setMessage(payload.message ?? dictionary.records.form.saveSuccess);

    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="form-preview-grid form-field-wide">
        <article className="form-preview-card">
          <span>{previewCopy.season}</span>
          <strong>{seasonPreview ?? "--"}</strong>
          <p className="muted">{seasonPreview ? seasonPreview : previewCopy.noSeason}</p>
        </article>

        <article className="form-preview-card">
          <span>{previewCopy.resort}</span>
          <strong>{selectedResort ? selectedResort.label ?? selectedResort.name : "--"}</strong>
          <p className="muted">{selectedResort ? selectedResort.label ?? selectedResort.name : previewCopy.noResort}</p>
        </article>

        <article className="form-preview-card">
          <span>{previewCopy.session}</span>
          <strong>{sessionMinutes ? formatMinutes(sessionMinutes, locale) : "--"}</strong>
          <p className="muted">{sessionMinutes ? previewCopy.sessionHint : previewCopy.sessionMissing}</p>
        </article>

        <article className="form-preview-card">
          <span>{previewCopy.efficiency}</span>
          <strong>{numericDuration > 0 ? `${efficiency}%` : "--"}</strong>
          <p className="muted">
            {numericDuration > 0
              ? `${formatDistance(numericDistance, locale)} · ${formatMinutes(numericEffective, locale)}`
              : previewCopy.sessionMissing}
          </p>
        </article>
      </div>

      <label className="form-field">
        <span>{dictionary.records.form.date}</span>
        <input
          onChange={(event) => setFormState((current) => ({ ...current, date: event.target.value }))}
          required
          type="date"
          value={formState.date}
        />
      </label>

      <label className="form-field">
        <span>{dictionary.records.form.resort}</span>
        <select
          onChange={(event) => setFormState((current) => ({ ...current, resortId: event.target.value }))}
          required
          value={formState.resortId}
        >
          <option value="">{dictionary.records.form.selectResort}</option>
          {resorts.map((resort) => (
            <option key={resort.id} value={resort.id}>
              {resort.label ?? resort.name}
            </option>
          ))}
        </select>
      </label>

      <label className="form-field">
        <span>{dictionary.records.form.durationMinutes}</span>
        <input
          min="1"
          onChange={(event) =>
            setFormState((current) => ({ ...current, durationMinutes: event.target.value }))
          }
          required
          type="number"
          value={formState.durationMinutes}
        />
      </label>

      <label className="form-field">
        <span>{dictionary.records.form.distanceKm}</span>
        <input
          min="0"
          onChange={(event) => setFormState((current) => ({ ...current, distanceKm: event.target.value }))}
          required
          step="0.1"
          type="number"
          value={formState.distanceKm}
        />
      </label>

      <label className="form-field">
        <span>{dictionary.records.form.effectiveMinutes}</span>
        <input
          min="0"
          onChange={(event) =>
            setFormState((current) => ({ ...current, effectiveSkiMinutes: event.target.value }))
          }
          required
          type="number"
          value={formState.effectiveSkiMinutes}
        />
      </label>

      <label className="form-field">
        <span>{dictionary.records.form.startTime}</span>
        <input
          onChange={(event) => setFormState((current) => ({ ...current, startTime: event.target.value }))}
          type="time"
          value={formState.startTime}
        />
      </label>

      <label className="form-field">
        <span>{dictionary.records.form.endTime}</span>
        <input
          onChange={(event) => setFormState((current) => ({ ...current, endTime: event.target.value }))}
          type="time"
          value={formState.endTime}
        />
      </label>

      {sessionMinutes ? (
        <div className="form-inline-actions form-field-wide">
          <p className="form-hint">{`${formState.startTime} - ${formState.endTime} = ${formatMinutes(sessionMinutes, locale)}`}</p>
          <button
            className="button button-secondary button-small"
            onClick={() =>
              setFormState((current) => ({
                ...current,
                durationMinutes: String(sessionMinutes)
              }))
            }
            type="button"
          >
            {previewCopy.useSession}
          </button>
        </div>
      ) : null}

      <label className="form-field form-field-wide">
        <span>{dictionary.records.form.notes}</span>
        <textarea
          onChange={(event) => setFormState((current) => ({ ...current, notes: event.target.value }))}
          placeholder={dictionary.records.form.notesPlaceholder}
          rows={4}
          value={formState.notes}
        />
      </label>

      <div className="form-actions form-field-wide">
        <button className="button" disabled={isPending} type="submit">
          {isPending ? dictionary.records.form.savingRecord : dictionary.records.form.saveRecord}
        </button>
        {message ? <p className="form-message">{message}</p> : null}
      </div>
    </form>
  );
}
