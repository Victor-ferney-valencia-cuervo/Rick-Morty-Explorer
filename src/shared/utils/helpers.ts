export function extractIdFromUrl(url: string): number {
  const parts = url.split("/");
  return Number(parts[parts.length - 1]);
}

export function formatEpisodeCode(code: string): { season: number; episode: number } | null {
  const match = code.match(/S(\d{2})E(\d{2})/i);
  if (!match) return null;
  return {
    season: parseInt(match[1], 10),
    episode: parseInt(match[2], 10),
  };
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
