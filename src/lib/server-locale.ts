import { cookies } from "next/headers";

import { LOCALE_COOKIE_NAME, resolveLocale, type Locale } from "@/src/lib/locale";

export async function getCurrentLocale(): Promise<Locale> {
  const cookieStore = await cookies();

  return resolveLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value);
}
