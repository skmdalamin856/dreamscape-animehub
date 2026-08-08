import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AUDIO_TRACKS, QUALITIES, type AudioTrack, type Quality } from "@/data/episodes";

const KEY = "animeverse.settings.v1";

type Prefs = { quality: Quality; audio: AudioTrack; autoplay: boolean };
const DEFAULTS: Prefs = { quality: "1080p", audio: "English Dub", autoplay: true };

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Playback Settings — AnimeVerse" },
      { name: "description", content: "Choose your default streaming quality, audio track and autoplay behaviour." },
      { property: "og:title", content: "Playback Settings — AnimeVerse" },
      { property: "og:description", content: "Choose your default streaming quality, audio track and autoplay behaviour." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Settings,
});

function Settings() {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setPrefs({ ...DEFAULTS, ...(JSON.parse(raw) as Partial<Prefs>) });
    } catch {
      /* storage unavailable */
    }
  }, []);

  const update = (next: Partial<Prefs>) => {
    const merged = { ...prefs, ...next };
    setPrefs(merged);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(merged));
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">
        Playback <span className="text-aurora">settings</span>
      </h1>
      <p className="mt-3 text-muted-foreground">Defaults applied when you open the player.</p>

      <div className="glass mt-8 space-y-6 rounded-2xl p-6">
        <div>
          <p className="text-sm font-semibold">Default quality</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {QUALITIES.map((q) => (
              <button
                key={q}
                onClick={() => update({ quality: q })}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  prefs.quality === q
                    ? "bg-aurora text-primary-foreground"
                    : "border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold">Default audio track</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {AUDIO_TRACKS.map((t) => (
              <button
                key={t}
                onClick={() => update({ audio: t })}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  prefs.audio === t
                    ? "bg-aurora text-primary-foreground"
                    : "border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold">Autoplay next episode</p>
          <div className="mt-3 flex gap-2">
            {[true, false].map((v) => (
              <button
                key={String(v)}
                onClick={() => update({ autoplay: v })}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  prefs.autoplay === v
                    ? "bg-aurora text-primary-foreground"
                    : "border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {v ? "On" : "Off"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Button asChild variant="secondary" className="mt-8 rounded-full">
        <Link to="/profile">Back to profile</Link>
      </Button>
    </div>
  );
}
