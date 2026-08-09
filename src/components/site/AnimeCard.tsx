import { memo } from "react";
import { Star, Play } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Anime } from "@/data/anime";
import { SmartImage } from "@/components/site/SmartImage";

function AnimeCardBase({ anime }: { anime: Anime }) {
  return (
    <article className="group glow-hover relative overflow-hidden rounded-2xl bg-card">
      <Link
        to="/anime/$id"
        params={{ id: anime.id }}
        aria-label={`View details for ${anime.title}`}
        className="block rounded-2xl focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
      <div className="relative aspect-[2/3] overflow-hidden">
        <SmartImage
          src={anime.poster}
          alt={`${anime.title} poster art`}
          width={640}
          height={960}
          className="absolute inset-0 h-full w-full"
          imgClassName="transition-transform duration-700 group-hover:scale-110"
        />
        <div
          className="absolute inset-0 opacity-90"
          style={{ backgroundImage: "var(--gradient-veil)" }}
        />
        <span className="absolute top-3 left-3 rounded-full bg-background/70 px-2.5 py-1 text-[11px] font-medium tracking-wide text-foreground backdrop-blur">
          {anime.format}
        </span>
        <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-background/70 px-2.5 py-1 text-[11px] font-semibold text-foreground backdrop-blur">
          <Star className="size-3 fill-primary text-primary" />
          {anime.rating.toFixed(1)}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3 className="line-clamp-2 text-base leading-snug font-semibold">{anime.title}</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {anime.year} · {anime.episodes} ep · {anime.status}
          </p>
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="bg-aurora flex size-14 items-center justify-center rounded-full text-primary-foreground shadow-[var(--shadow-glow)]">
            <Play className="size-6 fill-current" />
          </span>
        </div>
      </div>
      </Link>
    </article>
  );
}

export const AnimeCard = memo(AnimeCardBase);

export function AnimeCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl bg-card">
      <div className="aspect-[2/3] w-full bg-muted" />
    </div>
  );
}