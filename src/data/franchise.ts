import { animeList, type Anime } from "./anime";

export type SeasonKind = "Season" | "Movie" | "OVA" | "Special";

export type FranchiseSeason = {
  /** Stable id of the underlying catalogue entry. */
  id: string;
  title: string;
  kind: SeasonKind;
  episodes: number;
  year: number;
  trailerId?: string | undefined;
  cover?: string | undefined;
};

type FranchisePart = { id: string; kind?: SeasonKind; label?: string };

/**
 * Franchise map: parent anime id -> ordered parts (seasons, movies, OVAs,
 * specials). Every part references an existing catalogue entry by id, so no
 * metadata is duplicated. The first part is normally the parent itself.
 */
const FRANCHISE_PARTS: Record<string, FranchisePart[]> = {
  "attack-on-titan": [
    { id: "attack-on-titan", label: "Season 1" },
    { id: "attack-on-titan-season-2" },
    { id: "attack-on-titan-season-3" },
    { id: "attack-on-titan-season-3-part-2" },
    { id: "attack-on-titan-final-season" },
    { id: "attack-on-titan-final-season-part-2" },
  ],
  "demon-slayer-kimetsu-no-yaiba": [
    { id: "demon-slayer-kimetsu-no-yaiba", label: "Season 1" },
    { id: "demon-slayer-kimetsu-no-yaiba-mugen-train-arc" },
    { id: "demon-slayer-kimetsu-no-yaiba-entertainment-district-arc" },
    { id: "demon-slayer-kimetsu-no-yaiba-swordsmith-village-arc" },
    { id: "demon-slayer-kimetsu-no-yaiba-the-movie-mugen-train", kind: "Movie" },
  ],
  "jujutsu-kaisen": [
    { id: "jujutsu-kaisen", label: "Season 1" },
    { id: "jujutsu-kaisen-season-2" },
    { id: "jujutsu-kaisen-0", kind: "Movie" },
  ],
  "my-hero-academia": [
    { id: "my-hero-academia", label: "Season 1" },
    { id: "my-hero-academia-season-2" },
    { id: "my-hero-academia-season-3" },
    { id: "my-hero-academia-season-4" },
    { id: "my-hero-academia-season-5" },
  ],
  "one-punch-man": [
    { id: "one-punch-man", label: "Season 1" },
    { id: "one-punch-man-season-2" },
  ],
  "tokyo-ghoul": [
    { id: "tokyo-ghoul", label: "Season 1" },
    { id: "tokyo-ghoul-a" },
  ],
  "sword-art-online": [
    { id: "sword-art-online", label: "Season 1" },
    { id: "sword-art-online-ii" },
  ],
  "mob-psycho-100": [
    { id: "mob-psycho-100", label: "Season 1" },
    { id: "mob-psycho-100-ii" },
  ],
  "re-zero-starting-life-in-another-world": [
    { id: "re-zero-starting-life-in-another-world", label: "Season 1" },
    { id: "re-zero-starting-life-in-another-world-season-2" },
  ],
  "the-promised-neverland": [
    { id: "the-promised-neverland", label: "Season 1" },
    { id: "the-promised-neverland-season-2" },
  ],
  "assassination-classroom": [
    { id: "assassination-classroom", label: "Season 1" },
    { id: "assassination-classroom-second-season" },
  ],
  haikyu: [
    { id: "haikyu", label: "Season 1" },
    { id: "haikyu-2nd-season" },
    { id: "haikyu-3rd-season" },
  ],
  "kaguya-sama-love-is-war": [
    { id: "kaguya-sama-love-is-war", label: "Season 1" },
    { id: "kaguya-sama-love-is-war-2" },
  ],
  "konosuba-god-s-blessing-on-this-wonderful-world": [
    { id: "konosuba-god-s-blessing-on-this-wonderful-world", label: "Season 1" },
    { id: "konosuba-god-s-blessing-on-this-wonderful-world-2" },
  ],
  "dr-stone": [
    { id: "dr-stone", label: "Season 1" },
    { id: "dr-stone-stone-wars" },
  ],
  "spy-x-family": [
    { id: "spy-x-family", label: "Season 1" },
    { id: "spy-x-family-cour-2" },
  ],
  "mushoku-tensei-jobless-reincarnation": [
    { id: "mushoku-tensei-jobless-reincarnation", label: "Season 1" },
    { id: "mushoku-tensei-jobless-reincarnation-cour-2" },
  ],
  "code-geass-lelouch-of-the-rebellion": [
    { id: "code-geass-lelouch-of-the-rebellion", label: "Season 1" },
    { id: "code-geass-lelouch-of-the-rebellion-r2" },
  ],
  "jojo-s-bizarre-adventure-tv": [
    { id: "jojo-s-bizarre-adventure-tv", label: "Part 1-2: Phantom Blood / Battle Tendency" },
    { id: "jojo-s-bizarre-adventure-stardust-crusaders" },
  ],
};

const byId = new Map<string, Anime>(animeList.map((a) => [a.id, a]));

function kindOf(anime: Anime, override?: SeasonKind): SeasonKind {
  if (override) return override;
  if (anime.format === "Movie") return "Movie";
  if (anime.format === "OVA") return "OVA";
  return "Season";
}

/** parentId -> resolved seasons, built from the catalogue (single source of truth). */
export const FRANCHISE: Record<string, FranchiseSeason[]> = Object.fromEntries(
  Object.entries(FRANCHISE_PARTS)
    .map(([parentId, parts]) => {
      const seasons = parts
        .map((part) => {
          const entry = byId.get(part.id);
          if (!entry) return null;
          return {
            id: entry.id,
            title: part.label ?? entry.title,
            kind: kindOf(entry, part.kind),
            episodes: entry.episodes,
            year: entry.year,
            trailerId: entry.trailerId,
            cover: entry.poster,
          } satisfies FranchiseSeason;
        })
        .filter((s): s is FranchiseSeason => s !== null);
      return [parentId, seasons] as const;
    })
    .filter(([, seasons]) => seasons.length > 0),
);

/** child entry id -> parent franchise id */
export const CHILD_TO_PARENT: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const [parentId, seasons] of Object.entries(FRANCHISE)) {
    for (const season of seasons) {
      if (season.id !== parentId) map[season.id] = parentId;
    }
  }
  return map;
})();

/** Resolve any (possibly legacy per-season) id to its canonical franchise id. */
export function resolveAnimeId(id: string): string {
  return CHILD_TO_PARENT[id] ?? id;
}

export function isFranchiseChild(id: string): boolean {
  return id in CHILD_TO_PARENT;
}

export function getFranchiseSeasons(id: string): FranchiseSeason[] {
  return FRANCHISE[id] ?? [];
}
