import poster1 from "@/assets/poster-1.jpg";
import poster2 from "@/assets/poster-2.jpg";
import poster3 from "@/assets/poster-3.jpg";
import poster4 from "@/assets/poster-4.jpg";
import poster5 from "@/assets/poster-5.jpg";
import poster6 from "@/assets/poster-6.jpg";

export type Anime = {
  id: string;
  title: string;
  poster: string;
  year: number;
  rating: number;
  episodes: number;
  status: "Ongoing" | "Completed" | "Upcoming";
  format: "TV" | "Movie" | "OVA" | "ONA";
  studio: string;
  genres: string[];
  synopsis: string;
};

export const animeList: Anime[] = [
  {
    id: "crimson-moon-edge",
    title: "Crimson Moon Edge",
    poster: poster1,
    year: 2025,
    rating: 9.1,
    episodes: 24,
    status: "Ongoing",
    format: "TV",
    studio: "Studio Kagerou",
    genres: ["Action", "Supernatural", "Historical"],
    synopsis:
      "A wandering swordswoman bound to a cursed blade hunts the spirits that devoured her village beneath a blood-red moon.",
  },
  {
    id: "orbital-lament",
    title: "Orbital Lament",
    poster: poster2,
    year: 2024,
    rating: 8.7,
    episodes: 12,
    status: "Completed",
    format: "TV",
    studio: "Helix Animation",
    genres: ["Mecha", "Sci-Fi", "Drama"],
    synopsis:
      "Teenage pilots defend a dying orbital colony while the war they fight rewrites everything they were told about home.",
  },
  {
    id: "violet-fox-hours",
    title: "Violet Fox Hours",
    poster: poster3,
    year: 2025,
    rating: 8.4,
    episodes: 13,
    status: "Ongoing",
    format: "TV",
    studio: "Yoruba Studio",
    genres: ["Fantasy", "Slice of Life", "Magic"],
    synopsis:
      "A girl who can hear the forest's memories befriends a spirit fox that only appears in the hour between dusk and night.",
  },
  {
    id: "the-last-rooftop",
    title: "The Last Rooftop",
    poster: poster4,
    year: 2023,
    rating: 8.9,
    episodes: 1,
    status: "Completed",
    format: "Movie",
    studio: "Amber Lantern",
    genres: ["Romance", "Drama", "School"],
    synopsis:
      "Two students promise to meet on the same rooftop every sunset until one of them finally says what they mean.",
  },
  {
    id: "neon-static",
    title: "Neon Static",
    poster: poster5,
    year: 2026,
    rating: 9.3,
    episodes: 10,
    status: "Upcoming",
    format: "ONA",
    studio: "Circuit Nine",
    genres: ["Cyberpunk", "Thriller", "Action"],
    synopsis:
      "A freelance memory-hacker takes one last job in the rain-soaked lower districts and finds her own deleted past inside it.",
  },
  {
    id: "skywhale-atlas",
    title: "Skywhale Atlas",
    poster: poster6,
    year: 2024,
    rating: 8.6,
    episodes: 26,
    status: "Ongoing",
    format: "TV",
    studio: "Cloudforge",
    genres: ["Adventure", "Fantasy"],
    synopsis:
      "A young cartographer chases the migration of the sky whales across floating islands to map a world nobody has finished.",
  },
];

export const genres = [
  "Action",
  "Romance",
  "Fantasy",
  "Sci-Fi",
  "Mecha",
  "Slice of Life",
  "Thriller",
  "Adventure",
  "Supernatural",
  "Comedy",
  "Horror",
  "Sports",
];

export type NewsItem = {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  image: string;
};

export const newsItems: NewsItem[] = [
  {
    id: "neon-static-date",
    title: "Neon Static locks a spring premiere and drops its first trailer",
    category: "Release",
    excerpt:
      "Circuit Nine confirms a ten-episode run with an original score recorded live in Shibuya.",
    date: "Mar 14, 2026",
    image: poster5,
  },
  {
    id: "kagerou-interview",
    title: "Inside Studio Kagerou: the hand-inked fight scenes of Crimson Moon Edge",
    category: "Interview",
    excerpt:
      "The animation director on why every sword clash is drawn twice before it reaches the screen.",
    date: "Mar 09, 2026",
    image: poster1,
  },
  {
    id: "skywhale-manga",
    title: "Skywhale Atlas manga crosses eight million copies in circulation",
    category: "Manga",
    excerpt:
      "The adventure series continues its climb as the second cour approaches its finale.",
    date: "Mar 02, 2026",
    image: poster6,
  },
];