export const LOCALE_COOKIE_NAME = "stw_locale";

export const locales = ["zh", "en"] as const;

export type Locale = (typeof locales)[number];

export function resolveLocale(value: string | null | undefined): Locale {
  return value === "en" ? "en" : "zh";
}
