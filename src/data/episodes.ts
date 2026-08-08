import type { Anime } from "./anime";
import { FRANCHISE, type SeasonKind } from "./franchise";

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export type Episode = {
  number: number;
  seasonNumber: number;
  episodeInSeason: number;
  title: string;
  duration: string;
  airDate: string;
  synopsis: string;
  thumbnail: string;
};

export type Season = {
  number: number;
  title: string;
  year: number;
  kind: SeasonKind;
  sourceId?: string | undefined;
  name?: string | undefined;
  trailerId?: string | undefined;
  cover?: string | undefined;
  episodes: Episode[];
};

export const QUALITIES = ["1080p", "720p", "480p"] as const;
export type Quality = (typeof QUALITIES)[number];

export const AUDIO_TRACKS = ["English Dub", "Japanese (Subbed)"] as const;
export type AudioTrack = (typeof AUDIO_TRACKS)[number];

const TITLE_WORDS = [
  "The First Light",
  "Broken Blade",
  "Where the Wind Turns",
  "Nightfall",
  "A Promise Kept",
  "The Long Road",
  "Echoes",
  "Crimson Sky",
  "Silent Ground",
  "The Last Stand",
  "Homecoming",
  "Fractures",
  "Beyond the Gate",
  "Ashes and Rain",
  "The Hunter's Vow",
  "Two Truths",
  "Storm Season",
  "Hollow Heart",
  "The Turning Point",
  "Signal Fire",
  "Uncharted",
  "The Weight of Names",
  "Fading Star",
  "Bloodline",
  "Winter's Edge",
  "The Quiet War",
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function getSeasons(anime: Anime): Season[] {
  const seed = hash(anime.id);
  const total = Math.max(1, anime.episodes);

  if (anime.format === "Movie") {
    return [
      {
        number: 1,
        title: "Feature film",
        year: anime.year,
        kind: "Movie",
        sourceId: anime.id,
        episodes: [
          {
            number: 1,
            seasonNumber: 1,
            episodeInSeason: 1,
            title: anime.title,
            duration: "1 hr 52 min",
            airDate: `${MONTHS[seed % 12]} ${(seed % 27) + 1}, ${anime.year}`,
            synopsis: anime.synopsis,
            thumbnail: anime.poster,
          },
        ],
      },
    ];
  }

  const franchise = FRANCHISE[anime.id];
  if (franchise && franchise.length > 0) {
    let n = 0;
    return franchise.map((entry, i) => {
      const count = Math.max(1, Math.min(entry.episodes, 1200));
      const episodes: Episode[] = [];
      for (let e = 1; e <= count; e++) {
        n += 1;
        const k = seed + n * 7;
        episodes.push({
          number: n,
          seasonNumber: i + 1,
          episodeInSeason: e,
          title: TITLE_WORDS[k % TITLE_WORDS.length] as string,
          duration: `${22 + (k % 4)} min`,
          airDate: `${MONTHS[(k + e) % 12]} ${(k % 27) + 1}, ${entry.year || anime.year}`,
          synopsis: `Episode ${e} of ${entry.title}. The story pushes forward as new stakes surface for the main cast.`,
          thumbnail: entry.cover || anime.poster,
        });
      }
      return {
        number: i + 1,
        title:
          entry.kind === "Season"
            ? `Season ${franchise.slice(0, i + 1).filter((s) => s.kind === "Season").length}`
            : entry.kind,
        name: entry.title,
        kind: entry.kind,
        sourceId: entry.id,
        year: entry.year || anime.year,
        trailerId: entry.trailerId,
        cover: entry.cover,
        episodes,
      } satisfies Season;
    });
  }

  const perSeason = total > 120 ? 26 : total > 60 ? 24 : total > 26 ? 13 : total;
  const seasonCount = Math.max(1, Math.ceil(total / perSeason));

  const seasons: Season[] = [];
  let counter = 0;

  for (let s = 1; s <= seasonCount; s++) {
    const remaining = total - counter;
    const count = Math.min(perSeason, remaining);
    const episodes: Episode[] = [];

    for (let e = 1; e <= count; e++) {
      counter += 1;
      const k = seed + counter * 7;
      episodes.push({
        number: counter,
        seasonNumber: s,
        episodeInSeason: e,
        title: TITLE_WORDS[k % TITLE_WORDS.length] as string,
        duration: `${22 + (k % 4)} min`,
        airDate: `${MONTHS[(k + e) % 12]} ${(k % 27) + 1}, ${anime.year + s - 1}`,
        synopsis: `Episode ${e} of season ${s}. ${anime.title} pushes the story forward as new stakes surface for the main cast.`,
        thumbnail: anime.poster,
      });
    }

    seasons.push({
      number: s,
      title: seasonCount === 1 ? "Season 1" : `Season ${s}`,
      year: anime.year + s - 1,
      kind: "Season",
      sourceId: anime.id,
      episodes,
    });
  }

  return seasons;
}
