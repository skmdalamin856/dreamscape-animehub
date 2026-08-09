import { createFileRoute } from "@tanstack/react-router";
import { Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import alaminPhoto from "@/assets/alamin.png.asset.json";
import { canonical } from "@/lib/site";

export const Route = createFileRoute("/creator")({
  head: () => ({
    meta: [
      { title: "Creator — Alamin | AnimeVerse" },
      {
        name: "description",
        content:
          "Meet Alamin, the creator of AnimeVerse. Contact skmdalamin856@gmail.com to get your own website built.",
      },
      { property: "og:title", content: "Creator — Alamin | AnimeVerse" },
      {
        property: "og:description",
        content: "Website creator Alamin — contact for custom website development.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/creator") }],
  }),
  component: Creator,
});

function Creator() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="glass animate-rise relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
        <div className="bg-aurora absolute -top-24 -right-24 size-64 rounded-full opacity-20 blur-3xl" />
        <div className="bg-aurora mx-auto size-40 rounded-full p-[3px] shadow-[var(--shadow-glow)] sm:size-48">
          <img
            src={alaminPhoto.url}
            alt="Alamin, creator of AnimeVerse"
            className="size-full rounded-full object-cover object-top"
            loading="lazy"
          />
        </div>
        <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          Website Creator
        </p>
        <h1 className="font-display mt-2 text-4xl font-bold sm:text-6xl">
          Ala<span className="text-aurora">min</span>
        </h1>

        <div className="mx-auto mt-8 grid max-w-md gap-3 text-left">
          <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
            <Sparkles className="size-4 text-primary" />
            <span className="text-sm text-muted-foreground">
              Website creator: <span className="text-foreground">Alamin</span>
            </span>
          </div>
          <a
            href="mailto:skmdalamin856@gmail.com"
            className="glass glow-hover flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors"
          >
            <Mail className="size-4 text-primary" />
            <span className="text-sm text-muted-foreground">
              Contact: <span className="text-foreground">skmdalamin856@gmail.com</span>
            </span>
          </a>
        </div>

        <p className="mx-auto mt-8 max-w-lg text-lg text-muted-foreground">
          For making a website, contact with me.
          <br />
          <span className="text-foreground">I will try my best for you.</span>
        </p>

        <Button
          asChild
          size="lg"
          className="bg-aurora mt-8 rounded-full text-primary-foreground"
        >
          <a href="mailto:skmdalamin856@gmail.com">Contact Alamin</a>
        </Button>
      </div>
    </div>
  );
}
