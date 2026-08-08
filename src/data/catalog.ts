import { animeList, type Anime } from "./anime";
import { CHILD_TO_PARENT, FRANCHISE, resolveAnimeId } from "./franchise";

/**
 * Browsable catalogue: one entry per franchise. Per-season entries are folded
 * into their parent so searching "Attack on Titan" returns a single page.
 */
export const catalog: Anime[] = animeList
  .filter((a) => !(a.id in CHILD_TO_PARENT))
  .map((a) => {
    const seasons = FRANCHISE[a.id];
    if (!seasons) return a;
    const tv = seasons.filter((s) => s.kind === "Season");
    const totalEpisodes = tv.reduce((sum, s) => sum + s.episodes, 0) || a.episodes;
    return { ...a, episodes: totalEpisodes };
  });

const catalogById = new Map<string, Anime>(catalog.map((a) => [a.id, a]));

/** Look up a franchise by any id, including legacy per-season ids. */
export function getAnimeById(id: string): Anime | undefined {
  return catalogById.get(resolveAnimeId(id));
}

export function isCanonicalId(id: string): boolean {
  return catalogById.has(id);
}

export type ValidationIssue = { code: string; message: string };

/** Data-integrity checks: duplicate ids, duplicate titles, dangling references. */
export function validateCatalog(): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();

  for (const a of animeList) {
    if (seenIds.has(a.id)) issues.push({ code: "duplicate-id", message: `Duplicate anime id: ${a.id}` });
    seenIds.add(a.id);
    const key = a.title.trim().toLowerCase();
    if (seenTitles.has(key)) issues.push({ code: "duplicate-title", message: `Duplicate title: ${a.title}` });
    seenTitles.add(key);
    if (a.episodes < 0) issues.push({ code: "bad-episodes", message: `Negative episode count: ${a.id}` });
  }

  for (const [parentId, seasons] of Object.entries(FRANCHISE)) {
    if (!seenIds.has(parentId)) {
      issues.push({ code: "dangling-parent", message: `Franchise parent missing: ${parentId}` });
    }
    const seenSeasonIds = new Set<string>();
    seasons.forEach((s, i) => {
      if (!seenIds.has(s.id)) {
        issues.push({ code: "dangling-season", message: `Season references unknown anime: ${s.id}` });
      }
      if (seenSeasonIds.has(s.id)) {
        issues.push({ code: "duplicate-season", message: `Season ${s.id} listed twice in ${parentId}` });
      }
      seenSeasonIds.add(s.id);
      if (i > 0 && s.kind === "Season" && s.year < (seasons[i - 1]?.year ?? 0)) {
        issues.push({ code: "season-order", message: `Season order looks wrong in ${parentId}: ${s.id}` });
      }
    });
  }

  return issues;
}

if (import.meta.env?.DEV) {
  const issues = validateCatalog();
  if (issues.length > 0) {
    console.warn("[catalog] data validation issues:", issues);
  }
}
