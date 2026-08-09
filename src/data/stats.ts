import { catalog } from "./catalog";
import { FRANCHISE } from "./franchise";
import { genres, newsItems } from "./anime";

function compact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
}

const totalEpisodes = catalog.reduce((sum, a) => sum + (a.episodes || 0), 0);
const totalSeasons = Object.values(FRANCHISE).reduce(
  (sum, parts) => sum + parts.length,
  0,
);

/** Live counts derived from the catalogue — no invented numbers. */
export const siteStats = {
  titles: catalog.length,
  episodes: totalEpisodes,
  seasons: totalSeasons || catalog.length,
  genres: genres.length,
  news: newsItems.length,
};

export const heroStats: { value: string; label: string }[] = [
  { value: compact(siteStats.titles), label: "Anime titles" },
  { value: compact(siteStats.episodes), label: "Episodes tracked" },
  { value: compact(siteStats.news), label: "News stories" },
];