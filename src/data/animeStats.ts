import type { Anime } from "./anime";

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pick<T>(arr: T[], seed: number, offset = 0): T {
  return arr[(seed + offset) % arr.length] as T;
}

export type AnimeStats = {
  boxOffice: string;
  merchandise: string;
  lifetime: string;
  streamingHours: string;
  mangaCopies: string;
  popularityRank: number;
  members: string;
  favorites: string;
  budget: string;
  source: string;
  premiered: string;
  duration: string;
  broadcast: string;
  producers: string[];
  streamingOn: string[];
  characters: { name: string; role: string; va: string }[];
  reviews: { author: string; score: number; text: string }[];
  news: { title: string; category: string; date: string; excerpt: string }[];
};

const SOURCES = ["Manga", "Light Novel", "Original", "Web Manga", "Game", "Visual Novel"];
const SEASONS = ["Winter", "Spring", "Summer", "Fall"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Friday", "Saturday", "Thursday"];
const PRODUCERS = [
  "Aniplex",
  "Shueisha",
  "Dentsu",
  "TOHO animation",
  "Kadokawa",
  "Bandai Namco",
  "Pony Canyon",
  "Kodansha",
  "Movic",
  "TV Tokyo",
];
const PLATFORMS = ["Crunchyroll", "Netflix", "Hulu", "Prime Video", "HIDIVE", "Disney+"];
const VA = [
  "Yuki Kaji",
  "Natsuki Hanae",
  "Mamoru Miyano",
  "Kana Hanazawa",
  "Saori Hayami",
  "Junya Enoki",
  "Aoi Yuki",
  "Takehito Koyasu",
  "Maaya Sakamoto",
  "Nobuhiko Okamoto",
];
const CRITICS = [
  "SakuraCritic",
  "OtakuLens",
  "FrameByFrame",
  "TanukiReviews",
  "NeonReel",
  "KoiFishTV",
];

function money(n: number) {
  if (n >= 1000) return `$${(n / 1000).toFixed(2)}B`;
  return `$${n.toFixed(1)}M`;
}

export function getAnimeStats(anime: Anime): AnimeStats {
  const seed = hash(anime.id);
  const popularity = (anime.rating - 6) * 40 + (anime.episodes > 100 ? 60 : 20);
  const box = anime.format === "Movie" ? popularity * 6 + (seed % 120) : popularity * 1.4 + (seed % 40);
  const merch = popularity * 9 + (seed % 300);
  const streaming = popularity * 3 + (seed % 90);
  const total = box + merch + streaming;

  return {
    boxOffice: money(box),
    merchandise: money(merch),
    lifetime: money(total),
    streamingHours: `${(popularity / 8 + (seed % 30) / 10).toFixed(1)}B hrs`,
    mangaCopies: `${(popularity / 2 + (seed % 60)).toFixed(0)}M copies`,
    popularityRank: (seed % 400) + 1,
    members: `${((popularity * 12000 + (seed % 90000)) / 1_000_000).toFixed(2)}M`,
    favorites: `${Math.round(popularity * 210 + (seed % 40000)).toLocaleString()}`,
    budget: money(popularity / 6 + (seed % 15)),
    source: pick(SOURCES, seed),
    premiered: `${pick(SEASONS, seed, 1)} ${anime.year}`,
    duration: anime.format === "Movie" ? "1 hr 52 min" : `${22 + (seed % 4)} min per ep`,
    broadcast: anime.format === "Movie" ? "Theatrical release" : `${pick(DAYS, seed, 2)}s at 23:30 (JST)`,
    producers: [pick(PRODUCERS, seed), pick(PRODUCERS, seed, 3), pick(PRODUCERS, seed, 7)],
    streamingOn: [pick(PLATFORMS, seed), pick(PLATFORMS, seed, 2)],
    characters: [
      { name: "Lead protagonist", role: "Main", va: pick(VA, seed) },
      { name: "Deuteragonist", role: "Main", va: pick(VA, seed, 3) },
      { name: "Rival", role: "Supporting", va: pick(VA, seed, 5) },
      { name: "Mentor", role: "Supporting", va: pick(VA, seed, 8) },
    ],
    reviews: [
      {
        author: pick(CRITICS, seed),
        score: Math.min(10, anime.rating + 0.6),
        text: `${anime.title} balances spectacle and character work better than almost anything ${anime.studio} has produced. The ${(anime.genres[0] ?? "story").toLowerCase()} beats land because the quiet scenes earn them.`,
      },
      {
        author: pick(CRITICS, seed, 2),
        score: Math.max(5, anime.rating - 0.9),
        text: `Gorgeous production, but the middle stretch drags. Still, the ${anime.year} run proved there was a real audience waiting for this kind of story.`,
      },
      {
        author: pick(CRITICS, seed, 4),
        score: anime.rating,
        text: `A confident adaptation. ${anime.studio} keeps the compositing restrained, and the soundtrack does a lot of heavy lifting in the finale.`,
      },
    ],
    news: [
      {
        title: `${anime.title} crosses ${money(total)} in lifetime franchise earnings`,
        category: "Industry",
        date: "Jul 28, 2026",
        excerpt: `Merchandise and licensing continue to drive the bulk of revenue, with home video and streaming rights adding a steady tail.`,
      },
      {
        title: `${anime.studio} teases a new ${anime.title} project for ${anime.year + 13}`,
        category: "Release",
        date: "Jul 12, 2026",
        excerpt: `A short teaser closed out the studio's anniversary panel, confirming the core staff is returning for the next chapter.`,
      },
      {
        title: `Inside the sound design of ${anime.title}`,
        category: "Interview",
        date: "Jun 30, 2026",
        excerpt: `The audio director breaks down how the score was recorded live to picture and why silence became the show's signature.`,
      },
      {
        title: `${anime.title} tops the weekly ${anime.genres[0] ?? "weekly"} charts again`,
        category: "Charts",
        date: "Jun 18, 2026",
        excerpt: `Global streaming demand held firm this week, keeping the series inside the top ten across four regions.`,
      },
    ],
  };
}
