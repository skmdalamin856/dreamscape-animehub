import { Link } from "@tanstack/react-router";
import { Github, Instagram, Twitter, Sparkles } from "lucide-react";

const columns = [
  { title: "Discover", items: ["Trending", "Top rated", "Seasonal", "Genres"] },
  { title: "Community", items: ["Forum", "Clubs", "Collections", "Members"] },
  { title: "Company", items: ["About", "Privacy", "Terms", "Contact"] },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-card/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-aurora flex size-8 items-center justify-center rounded-xl text-primary-foreground">
              <Sparkles className="size-4" />
            </span>
            <span className="font-display text-lg font-bold">
              Anime<span className="text-aurora">Verse</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Collections, discovery, news and community for people who take anime seriously.
          </p>
          <div className="mt-5 flex gap-3">
            {[Twitter, Instagram, Github].map((Icon, i) => (
              <span
                key={i}
                className="glass flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon className="size-4" />
              </span>
            ))}
          </div>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold">{col.title}</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {col.items.map((item) => (
                <li key={item}>
                  <Link to="/explore" className="transition-colors hover:text-foreground">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/60 px-4 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} AnimeVerse. Built for fans, not algorithms.
      </div>
    </footer>
  );
}