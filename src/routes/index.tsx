import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Flame, Library, Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimeCard } from "@/components/site/AnimeCard";
import { SmartImage } from "@/components/site/SmartImage";
import { genres, newsItems } from "@/data/anime";
import { catalog } from "@/data/catalog";
import { heroStats } from "@/data/stats";
import { useAuth } from "@/hooks/useAuth";
import { canonical, SITE_URL } from "@/lib/site";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AnimeVerse — Your Ultimate Anime Universe" },
      {
        name: "description",
        content:
          "Create collections, discover anime, read news and connect with anime fans on AnimeVerse.",
      },
      { property: "og:title", content: "AnimeVerse — Your Ultimate Anime Universe" },
      {
        property: "og:description",
        content: "Create collections, discover anime, read news and connect with anime fans.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/og-cover.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "AnimeVerse — Your Ultimate Anime Universe" },
      {
        name: "twitter:description",
        content: "Create collections, discover anime, read news and connect with anime fans.",
      },
      { name: "twitter:image", content: `${SITE_URL}/og-cover.jpg` },
    ],
    links: [{ rel: "canonical", href: canonical("/") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "AnimeVerse",
          url: SITE_URL,
          potentialAction: {
            "@type": "SearchAction",
            target: `${SITE_URL}/explore?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Row({
  title,
  eyebrow,
  items,
}: {
  title: string;
  eyebrow?: string;
  items: typeof catalog;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          {eyebrow && (
            <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              {eyebrow}
            </p>
          )}
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{title}</h2>
        </div>
        <Link
          to="/explore"
          className="hidden items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground sm:flex"
        >
          View all <ArrowRight className="size-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((a) => (
          <AnimeCard key={a.id} anime={a} />
        ))}
      </div>
    </section>
  );
}

function Index() {
  const featured = catalog[4]!;
  const { session } = useAuth();
  const navigate = useNavigate();
  const trending = catalog.slice(0, 12);
  const topRated = [...catalog].sort((a, b) => b.rating - a.rating).slice(0, 12);

  function onCreateCollection() {
    if (session) {
      navigate({ to: "/collection", search: { action: "create" } });
    } else {
      navigate({ to: "/auth", search: { mode: "login", redirect: "/collection" } });
    }
  }

  return (
    <>
      <section className="relative -mt-16 min-h-[92vh] overflow-hidden">
        <img
          src={hero}
          alt="Anime heroine overlooking a neon city skyline at night"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="animate-float absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-background/55" />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "var(--gradient-veil)" }}
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-4 pt-24 pb-16 sm:px-6">
          <span className="glass animate-rise flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted-foreground">
            <Flame className="size-3.5 text-primary" /> Spring 2026 season is live
          </span>
          <h1 className="animate-rise mt-6 max-w-3xl text-4xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl">
            Your Ultimate <span className="text-aurora">Anime Universe</span>
          </h1>
          <p className="animate-rise mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Create collections, discover anime, read news and connect with anime fans.
          </p>
          <div className="animate-rise mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-aurora rounded-full text-primary-foreground">
              <Link to="/explore">
                <Play className="size-4 fill-current" /> Explore Anime
              </Link>
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="rounded-full"
              onClick={onCreateCollection}
            >
              <Library className="size-4" /> Create Collection
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full">
              <Link to="/explore" search={{ q: "", filter: "trending" }}>
                <Flame className="size-4" /> Trending Now
              </Link>
            </Button>
          </div>

          <dl className="mt-14 grid max-w-2xl grid-cols-3 gap-3 sm:gap-4">
            {heroStats.map(({ value, label }) => (
              <div key={label} className="glass rounded-2xl p-3 sm:p-4">
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-xl font-bold sm:text-2xl">{value}</dd>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Row eyebrow="Right now" title="Trending Today" items={trending} />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="glass grid gap-8 overflow-hidden rounded-3xl p-6 md:grid-cols-[300px_1fr] md:p-8">
          <SmartImage
            src={featured.poster}
            alt={`${featured.title} poster art`}
            width={640}
            height={960}
            className="rounded-2xl"
          />
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Editor's choice
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{featured.title}</h2>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1 text-foreground">
                <Star className="size-4 fill-primary text-primary" />
                {featured.rating.toFixed(1)}
              </span>
              <span>{featured.year}</span>
              <span>{featured.format}</span>
              <span>{featured.studio}</span>
            </div>
            <p className="mt-4 max-w-2xl text-muted-foreground">{featured.synopsis}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {featured.genres.map((g) => (
                <span
                  key={g}
                  className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs"
                >
                  {g}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button className="bg-aurora rounded-full text-primary-foreground">
                <Play className="size-4 fill-current" /> Watch trailer
              </Button>
              <Button variant="secondary" className="rounded-full">
                Add to collection
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Row eyebrow="Highest scored" title="Top Rated" items={topRated} />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Popular Genres</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {genres.map((g) => (
            <Link
              key={g}
              to="/explore"
              className="glass glow-hover rounded-full px-5 py-2.5 text-sm font-medium"
            >
              {g}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold sm:text-3xl">Latest News</h2>
          <Link
            to="/news"
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            All news <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {newsItems.slice(0, 6).map((n) => (
            <article key={n.id} className="glass glow-hover overflow-hidden rounded-2xl">
              <SmartImage src={n.image} alt="" aspect="aspect-video" width={640} height={360} />
              <div className="p-5">
                <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                  {n.category} · {n.date}
                </p>
                <h3 className="mt-2 text-lg leading-snug font-semibold">{n.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{n.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
