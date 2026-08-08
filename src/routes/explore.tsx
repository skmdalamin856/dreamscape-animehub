import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimeCard, AnimeCardSkeleton } from "@/components/site/AnimeCard";
import { genres } from "@/data/anime";
import { catalog } from "@/data/catalog";

const searchSchema = z.object({
  q: z.string().optional().default(""),
});

export const Route = createFileRoute("/explore")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Explore Anime — AnimeVerse" },
      {
        name: "description",
        content: "Search and filter thousands of anime by genre, studio, year, format and rating.",
      },
      { property: "og:title", content: "Explore Anime — AnimeVerse" },
      {
        property: "og:description",
        content: "Search and filter thousands of anime by genre, studio, year, format and rating.",
      },
    ],
  }),
  component: Explore,
});

const formats = ["All", "TV", "Movie", "ONA", "OVA"] as const;
const sorts = ["Most Popular", "Highest Rated", "Newest", "Alphabetical"] as const;

function Explore() {
  const { q } = Route.useSearch();
  const [query, setQuery] = useState(q ?? "");

  useEffect(() => {
    setQuery(q ?? "");
  }, [q]);
  const [format, setFormat] = useState<(typeof formats)[number]>("All");
  const [genre, setGenre] = useState<string | null>(null);
  const [sort, setSort] = useState<(typeof sorts)[number]>("Most Popular");

  const results = useMemo(() => {
    let out = catalog.filter(
      (a) =>
        a.title.toLowerCase().includes(query.toLowerCase()) &&
        (format === "All" || a.format === format) &&
        (!genre || a.genres.includes(genre)),
    );
    if (sort === "Highest Rated") out = [...out].sort((a, b) => b.rating - a.rating);
    if (sort === "Newest") out = [...out].sort((a, b) => b.year - a.year);
    if (sort === "Alphabetical") out = [...out].sort((a, b) => a.title.localeCompare(b.title));
    return out;
  }, [query, format, genre, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold sm:text-5xl">
        Explore the <span className="text-aurora">catalogue</span>
      </h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Filter by genre, format and rating to find your next obsession.
      </p>

      <div className="glass mt-8 rounded-3xl p-5">
        <div className="flex items-center gap-3 rounded-2xl bg-secondary/60 px-4 py-3">
          <Search className="size-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, studio or character…"
            aria-label="Search anime"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {formats.map((f) => (
            <button
              key={f}
              onClick={() => setFormat(f)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                format === f
                  ? "bg-aurora text-primary-foreground"
                  : "bg-secondary/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
          <span className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
            <SlidersHorizontal className="size-4" />
            {sorts.map((s) => (
              <button
                key={s}
                onClick={() => setSort(s)}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  sort === s ? "text-foreground" : "hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setGenre(genre === g ? null : g)}
              className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                genre === g
                  ? "border-primary text-primary"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="glass mt-10 rounded-3xl p-14 text-center">
          <h2 className="text-xl font-semibold">No anime matched those filters</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Try clearing the genre or switching the format.
          </p>
          <Button
            className="mt-6 rounded-full"
            variant="secondary"
            onClick={() => {
              setQuery("");
              setGenre(null);
              setFormat("All");
            }}
          >
            Reset filters
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {results.map((a) => (
            <AnimeCard key={a.id} anime={a} />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <AnimeCardSkeleton key={i} />
          ))}
        </div>
      )}
    </div>
  );
}