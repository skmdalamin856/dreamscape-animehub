import { createFileRoute } from "@tanstack/react-router";
import { Bookmark, Heart, MessageCircle } from "lucide-react";
import { newsItems } from "@/data/anime";
import { SmartImage } from "@/components/site/SmartImage";
import { canonical } from "@/lib/site";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "Anime News — AnimeVerse" },
      {
        name: "description",
        content: "Release announcements, studio interviews, manga and industry news for anime fans.",
      },
      { property: "og:title", content: "Anime News — AnimeVerse" },
      {
        property: "og:description",
        content: "Release announcements, studio interviews, manga and industry news.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/news") }],
  }),
  component: News,
});

const categories = ["All", "Release", "Interview", "Manga", "Industry", "Movies", "Games"];

function News() {
  const [lead, ...rest] = newsItems as [typeof newsItems[number], ...typeof newsItems];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold sm:text-5xl">
        Anime <span className="text-aurora">News</span>
      </h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Announcements, interviews and industry reporting, updated daily.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((c, i) => (
          <span
            key={c}
            className={`rounded-full px-4 py-1.5 text-sm ${
              i === 0 ? "bg-aurora text-primary-foreground" : "glass text-muted-foreground"
            }`}
          >
            {c}
          </span>
        ))}
      </div>

      <article className="glass glow-hover mt-10 grid gap-6 overflow-hidden rounded-3xl md:grid-cols-2">
        <SmartImage
          src={lead.image}
          alt=""
          aspect="aspect-[4/3]"
          width={640}
          height={480}
          priority
          className="h-64 md:h-full"
        />
        <div className="flex flex-col justify-center p-6 md:p-10">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">
            {lead.category} · {lead.date}
          </p>
          <h2 className="mt-3 text-2xl leading-tight font-bold sm:text-3xl">{lead.title}</h2>
          <p className="mt-3 text-muted-foreground">{lead.excerpt}</p>
          <div className="mt-6 flex gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Heart className="size-4" /> 1.2k
            </span>
            <span className="flex items-center gap-1.5">
              <MessageCircle className="size-4" /> 318
            </span>
            <span className="flex items-center gap-1.5">
              <Bookmark className="size-4" /> Save
            </span>
          </div>
        </div>
      </article>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {rest.map((n) => (
          <article key={n.id} className="glass glow-hover overflow-hidden rounded-2xl">
            <SmartImage src={n.image} alt="" aspect="aspect-video" width={640} height={360} />
            <div className="p-6">
              <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                {n.category} · {n.date}
              </p>
              <h3 className="mt-2 text-xl leading-snug font-semibold">{n.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{n.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}