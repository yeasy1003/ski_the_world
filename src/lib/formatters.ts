import type { Locale } from "@/src/lib/locale";

export function formatMinutes(totalMinutes: number, locale: Locale): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (locale === "zh") {
    if (hours === 0) {
      return `${minutes} 分`;
    }

    if (minutes === 0) {
      return `${hours} 小时`;
    }

    return `${hours} 小时 ${minutes} 分`;
  }

  if (hours === 0) {
    return `${minutes}m`;
  }

  return `${hours}h ${minutes}m`;
}

export function formatHours(totalMinutes: number, locale: Locale): string {
  const hours = Math.floor(totalMinutes / 60);

  return locale === "zh" ? `${hours} 小时` : `${hours}h`;
}

export function formatDistance(distanceKm: number, locale: Locale): string {
  return locale === "zh" ? `${distanceKm.toFixed(1)} 公里` : `${distanceKm.toFixed(1)} km`;
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
