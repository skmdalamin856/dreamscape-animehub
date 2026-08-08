import { createFileRoute, notFound, redirect, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { ArrowLeft, Check, ChevronDown, Play, Settings, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getAnimeById } from "@/data/catalog";
import { isFranchiseChild, resolveAnimeId } from "@/data/franchise";
import { getSeasons, QUALITIES, AUDIO_TRACKS, type Quality, type AudioTrack } from "@/data/episodes";

export const Route = createFileRoute("/watch/$id")({
  validateSearch: z.object({ s: z.coerce.number().int().min(1).optional() }),
  loader: ({ params }) => {
    if (isFranchiseChild(params.id)) {
      throw redirect({ to: "/watch/$id", params: { id: resolveAnimeId(params.id) } });
    }
    const anime = getAnimeById(params.id);
    if (!anime) throw notFound();
    return { anime };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Not available — AnimeVerse" }, { name: "robots", content: "noindex" }] };
    }
    const { anime } = loaderData;
    const title = `Watch ${anime.title} — All Episodes & Seasons | AnimeVerse`;
    const description = `Browse every ${anime.title} episode by season, switch between English dub and subs, and pick 1080p, 720p or 480p playback.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "video.tv_show" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(anime.poster.startsWith("https")
          ? [
              { property: "og:image", content: anime.poster },
              { name: "twitter:image", content: anime.poster },
            ]
          : []),
      ],
    };
  },
  notFoundComponent: WatchNotFound,
  component: WatchPage,
});

function WatchNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Nothing to play here</h1>
      <p className="mt-3 text-muted-foreground">That title isn't in the catalogue.</p>
      <Button asChild className="mt-8 rounded-full" variant="secondary">
        <Link to="/explore">Back to Explore</Link>
      </Button>
    </div>
  );
}

function WatchPage() {
  const { anime } = Route.useLoaderData();
  const { s: seasonParam } = Route.useSearch();
  const seasons = useMemo(() => getSeasons(anime), [anime]);

  const initialIndex = Math.min(Math.max((seasonParam ?? 1) - 1, 0), seasons.length - 1);
  const [seasonIndex, setSeasonIndex] = useState(initialIndex);
  const [episodeNumber, setEpisodeNumber] = useState(
    seasons[initialIndex]?.episodes[0]?.number ?? 1,
  );
  const [quality, setQuality] = useState<Quality>("1080p");
  const [audio, setAudio] = useState<AudioTrack>("English Dub");

  const allEpisodes = useMemo(() => seasons.flatMap((s) => s.episodes), [seasons]);
  const current = allEpisodes.find((e) => e.number === episodeNumber) ?? allEpisodes[0]!;
  const season = seasons[seasonIndex] ?? seasons[0]!;
  const currentSeason = seasons[current.seasonNumber - 1] ?? season;
  const videoId = currentSeason.trailerId ?? anime.trailerId;

  const goTo = (n: number) => {
    const ep = allEpisodes.find((e) => e.number === n);
    if (!ep) return;
    setEpisodeNumber(ep.number);
    setSeasonIndex(ep.seasonNumber - 1);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link
        to="/anime/$id"
        params={{ id: anime.id }}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back to {anime.title}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-black shadow-[var(--shadow-glow)]">
            <div className="aspect-video w-full">
              {videoId ? (
                <iframe
                  key={`${videoId}-${current.number}`}
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                  title={`${anime.title} — episode ${current.number}`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                  No playable source connected for this title yet.
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-border/60 bg-card/80 px-4 py-3 backdrop-blur">
              <Button
                size="sm"
                variant="secondary"
                className="rounded-full"
                disabled={current.number <= 1}
                onClick={() => goTo(current.number - 1)}
              >
                <SkipBack className="size-4" /> Prev
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="rounded-full"
                disabled={current.number >= allEpisodes.length}
                onClick={() => goTo(current.number + 1)}
              >
                Next <SkipForward className="size-4" />
              </Button>

              <div className="ml-auto flex flex-wrap items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" variant="secondary" className="rounded-full">
                      <Volume2 className="size-4" /> {audio} <ChevronDown className="size-3.5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Audio track</DropdownMenuLabel>
                    {AUDIO_TRACKS.map((t) => (
                      <DropdownMenuItem key={t} onSelect={() => setAudio(t)}>
                        <Check className={`size-4 ${audio === t ? "opacity-100" : "opacity-0"}`} /> {t}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" variant="secondary" className="rounded-full">
                      <Settings className="size-4" /> {quality} <ChevronDown className="size-3.5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Quality</DropdownMenuLabel>
                    {QUALITIES.map((q) => (
                      <DropdownMenuItem key={q} onSelect={() => setQuality(q)}>
                        <Check className={`size-4 ${quality === q ? "opacity-100" : "opacity-0"}`} /> {q}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>

          <h1 className="mt-6 text-2xl font-bold sm:text-3xl">
            {anime.title} — S{current.seasonNumber} · E{current.episodeInSeason}: {current.title}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {current.duration} · {current.airDate} · {audio} · {quality}
          </p>
          <p className="mt-4 max-w-3xl text-muted-foreground">{current.synopsis}</p>
          <p className="mt-6 rounded-xl border border-border/60 bg-card/50 p-4 text-xs text-muted-foreground">
            Playback currently streams the official trailer as a preview source. Connect a licensed streaming
            provider to serve full episodes in the selected dub and quality.
          </p>
        </div>

        <aside>
          <div className="glass rounded-2xl p-4">
            <h2 className="px-1 text-lg font-semibold">Episodes</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {seasons.map((s, i) => (
                <button
                  key={`${s.kind}-${s.number}`}
                  onClick={() => setSeasonIndex(i)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    i === seasonIndex
                      ? "bg-aurora text-primary-foreground"
                      : "border border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                className="rounded-full"
                disabled={seasonIndex <= 0}
                onClick={() => setSeasonIndex(seasonIndex - 1)}
              >
                <SkipBack className="size-4" /> Prev season
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="rounded-full"
                disabled={seasonIndex >= seasons.length - 1}
                onClick={() => setSeasonIndex(seasonIndex + 1)}
              >
                Next season <SkipForward className="size-4" />
              </Button>
            </div>

            <p className="mt-3 px-1 text-xs text-muted-foreground">
              {season.name ? `${season.name} · ` : ""}
              {season.episodes.length} episodes · {season.year}
            </p>

            <ul className="mt-3 max-h-[560px] space-y-2 overflow-y-auto pr-1">
              {season.episodes.map((ep) => {
                const active = ep.number === current.number;
                return (
                  <li key={ep.number}>
                    <button
                      onClick={() => goTo(ep.number)}
                      className={`flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors ${
                        active ? "bg-primary/15 ring-1 ring-primary/40" : "hover:bg-muted/60"
                      }`}
                    >
                      <span className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                        <img
                          src={ep.thumbnail}
                          alt=""
                          aria-hidden
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        {active && (
                          <span className="absolute inset-0 flex items-center justify-center bg-background/60">
                            <Play className="size-4 fill-current text-primary" />
                          </span>
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium">
                          E{ep.episodeInSeason} · {ep.title}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {ep.duration} · {ep.airDate}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
