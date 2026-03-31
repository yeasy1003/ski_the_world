export function getSeasonLabel(dateString: string): string {
  const date = new Date(`${dateString}T00:00:00`);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;

  const startYear = month >= 7 ? year : year - 1;

  return `${startYear}-${startYear + 1}`;
}

export function compareSeasonLabels(left: string, right: string): number {
  return parseSeasonStartYear(left) - parseSeasonStartYear(right);
}

export function parseSeasonStartYear(label: string): number {
  const startYear = Number(label.split("-")[0]);

  return Number.isNaN(startYear) ? 0 : startYear;
}
