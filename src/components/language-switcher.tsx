"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { getDictionary } from "@/src/lib/dictionary";
import type { Locale } from "@/src/lib/locale";

type LanguageSwitcherProps = {
  locale: Locale;
};

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const dictionary = getDictionary(locale);

  async function setLanguage(nextLocale: Locale) {
    if (nextLocale === locale) {
      return;
    }

    await fetch("/api/preferences/language", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        locale: nextLocale
      })
    });

    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div aria-label={dictionary.site.language.label} className="locale-switcher">
      <button
        className={`locale-button${locale === "zh" ? " is-active" : ""}`}
        disabled={isPending}
        onClick={() => setLanguage("zh")}
        type="button"
      >
        {dictionary.site.language.chinese}
      </button>
      <button
        className={`locale-button${locale === "en" ? " is-active" : ""}`}
        disabled={isPending}
        onClick={() => setLanguage("en")}
        type="button"
      >
        {dictionary.site.language.english}
      </button>
    </div>
  );
}
