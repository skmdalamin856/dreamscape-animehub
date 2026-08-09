import { createFileRoute, notFound, redirect, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Bookmark, MonitorPlay, Play, Star, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { catalog, getAnimeById } from "@/data/catalog";
import { getSeasons } from "@/data/episodes";
import { isFranchiseChild, resolveAnimeId } from "@/data/franchise";
import { getAnimeStats } from "@/data/animeStats";
import { AnimeCard } from "@/components/site/AnimeCard";
import { TrailerDialog } from "@/components/site/TrailerDialog";
import { canonical } from "@/lib/site";

export const Route = createFileRoute("/anime/$id")({
  loader: ({ params }) => {
    if (isFranchiseChild(params.id)) {
      throw redirect({ to: "/anime/$id", params: { id: resolveAnimeId(params.id) } });
    }
    const anime = getAnimeById(params.id);
    if (!anime) throw notFound();
    return { anime };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Anime not found — AnimeVerse" }, { name: "robots", content: "noindex" }] };
    }
    const { anime } = loaderData;
    const title = `${anime.title} (${anime.year}) — Details, Earnings & News | AnimeVerse`;
    const description = `${anime.title}: synopsis, ratings, studio ${anime.studio}, lifetime earnings, reviews and the latest news.`;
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
      links: [{ rel: "canonical", href: canonical(`/anime/${anime.id}`) }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": anime.format === "Movie" ? "Movie" : "TVSeries",
            name: anime.title,
            image: anime.poster,
            description: anime.synopsis,
            genre: anime.genres,
            datePublished: String(anime.year),
            productionCompany: { "@type": "Organization", name: anime.studio },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: anime.rating,
              bestRating: 10,
              ratingCount: 1000,
            },
          }),
        },
      ],
    };
  },
  notFoundComponent: AnimeNotFound,
  component: AnimeDetail,
});

function AnimeNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">We couldn't find that anime</h1>
      <p className="mt-3 text-muted-foreground">It may have been renamed or removed from the catalogue.</p>
      <Button asChild className="mt-8 rounded-full" variant="secondary">
        <Link to="/explore">Back to Explore</Link>
      </Button>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="glass rounded-2xl p-5">
      <p className="text-xs tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className={`mt-2 text-2xl font-bold ${accent ? "text-aurora" : ""}`}>{value}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border/60 py-2.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}

function AnimeDetail() {
  const { anime } = Route.useLoaderData();
  const stats = getAnimeStats(anime);
  const [trailerOpen, setTrailerOpen] = useState(false);

  const seasons = getSeasons(anime);
  const tvSeasons = seasons.filter((s) => s.kind === "Season");
  const extras = seasons.filter((s) => s.kind !== "Season");

  const similar = catalog
    .filter((a) => a.id !== anime.id && a.genres.some((g) => anime.genres.includes(g)))
    .slice(0, 6);

  return (
    <div>
      <section className="relative overflow-hidden">
        <img
          src={anime.poster}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl opacity-30"
        />
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-veil)" }} />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> Back to Explore
          </Link>

          <div className="mt-8 grid gap-8 md:grid-cols-[260px_1fr]">
            <img
              src={anime.poster}
              alt={`${anime.title} poster art`}
              width={520}
              height={780}
              className="w-full max-w-[260px] rounded-2xl object-cover shadow-[var(--shadow-glow)]"
            />
            <div>
              <h1 className="text-3xl leading-tight font-bold sm:text-5xl">{anime.title}</h1>
              <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1 font-semibold text-foreground">
                  <Star className="size-4 fill-primary text-primary" />
                  {anime.rating.toFixed(1)}
                </span>
                <span>·</span>
                <span>{anime.year}</span>
                <span>·</span>
                <span>{anime.format}</span>
                <span>·</span>
                <span>{anime.episodes} episodes</span>
                <span>·</span>
                <span>{anime.status}</span>
                <span>·</span>
                <span>{anime.studio}</span>
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {anime.genres.map((g: string) => (
                  <span key={g} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                    {g}
                  </span>
                ))}
              </div>

              <p className="mt-6 max-w-3xl text-muted-foreground">{anime.synopsis}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-aurora animate-glow-pulse hover-scale rounded-full px-8 text-base font-semibold text-primary-foreground"
                >
                  <Link to="/watch/$id" params={{ id: anime.id }}>
                    <MonitorPlay className="size-5" /> Watch
                  </Link>
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="rounded-full"
                  onClick={() => setTrailerOpen(true)}
                >
                  <Play className="size-4 fill-current" /> Watch trailer
                </Button>
                <Button variant="secondary" size="lg" className="rounded-full">
                  <Bookmark className="size-4" /> Add to collection
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrailerDialog
        open={trailerOpen}
        onOpenChange={setTrailerOpen}
        title={anime.title}
        trailerId={anime.trailerId}
      />

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <section>
          <h2 className="flex items-center gap-2 text-2xl font-bold">
            <TrendingUp className="size-5 text-primary" /> Lifetime earnings & reach
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Estimated franchise performance across box office, merchandise and streaming.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Lifetime earnings" value={stats.lifetime} accent />
            <Stat label="Box office" value={stats.boxOffice} />
            <Stat label="Merchandise & licensing" value={stats.merchandise} />
            <Stat label="Streaming watch time" value={stats.streamingHours} />
            <Stat label="Manga / source sales" value={stats.mangaCopies} />
            <Stat label="Production budget" value={stats.budget} />
            <Stat label="Community members" value={stats.members} />
            <Stat label="Favorites" value={stats.favorites} />
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Seasons & episodes</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {tvSeasons.length} season{tvSeasons.length === 1 ? "" : "s"} ·{" "}
            {seasons.reduce((n, s) => n + s.episodes.length, 0)} entries
            {extras.length > 0 ? ` · ${extras.length} movie/OVA/special` : ""}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {seasons.map((s) => (
              <Link
                key={`${s.kind}-${s.number}`}
                to="/watch/$id"
                params={{ id: anime.id }}
                search={{ s: s.number }}
                className="glass glow-hover flex items-center gap-3 rounded-2xl p-3"
              >
                <img
                  src={s.cover ?? anime.poster}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  className="size-16 shrink-0 rounded-xl object-cover"
                />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-wide text-primary uppercase">
                    {s.title}
                  </span>
                  <span className="block truncate text-sm font-medium">{s.name ?? anime.title}</span>
                  <span className="block text-xs text-muted-foreground">
                    {s.episodes.length} ep · {s.year}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_340px]">
          <section>
            <h2 className="text-2xl font-bold">Latest news about {anime.title}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {stats.news.map((n) => (
                <article key={n.title} className="glass glow-hover rounded-2xl p-6">
                  <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                    {n.category} · {n.date}
                  </p>
                  <h3 className="mt-2 text-lg leading-snug font-semibold">{n.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{n.excerpt}</p>
                </article>
              ))}
            </div>

            <h2 className="mt-12 text-2xl font-bold">Reviews</h2>
            <div className="mt-6 space-y-4">
              {stats.reviews.map((r) => (
                <article key={r.author} className="glass rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{r.author}</p>
                    <span className="flex items-center gap-1 text-sm font-semibold">
                      <Star className="size-4 fill-primary text-primary" />
                      {r.score.toFixed(1)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
                </article>
              ))}
            </div>
          </section>

          <aside className="space-y-6">
            <div className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold">Information</h2>
              <div className="mt-3">
                <Row label="Format" value={anime.format} />
                <Row label="Episodes" value={String(anime.episodes)} />
                <Row label="Status" value={anime.status} />
                <Row label="Premiered" value={stats.premiered} />
                <Row label="Broadcast" value={stats.broadcast} />
                <Row label="Duration" value={stats.duration} />
                <Row label="Source" value={stats.source} />
                <Row label="Studio" value={anime.studio} />
                <Row label="Popularity" value={`#${stats.popularityRank}`} />
                <Row label="Producers" value={stats.producers.join(", ")} />
                <Row label="Streaming on" value={stats.streamingOn.join(", ")} />
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold">Characters & voice cast</h2>
              <ul className="mt-3 space-y-3 text-sm">
                {stats.characters.map((c) => (
                  <li key={c.role + c.va} className="flex justify-between gap-3">
                    <span>
                      {c.name}
                      <span className="block text-xs text-muted-foreground">{c.role}</span>
                    </span>
                    <span className="text-right text-muted-foreground">{c.va}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold">More like this</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {similar.map((a) => (
                <AnimeCard key={a.id} anime={a} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
