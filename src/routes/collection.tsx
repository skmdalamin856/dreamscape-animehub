import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, FolderPlus, Plus, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SmartImage } from "@/components/site/SmartImage";
import { catalog } from "@/data/catalog";
import { useCollections } from "@/hooks/useCollections";
import { canonical } from "@/lib/site";
import { toast } from "sonner";

export const Route = createFileRoute("/collection")({
  validateSearch: (search: Record<string, unknown>) => ({
    action: search['action'] === "create" ? ("create" as const) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "My Collections — AnimeVerse" },
      {
        name: "description",
        content:
          "Build and manage your own anime collections — watchlists, favourites and seasonal picks, saved on your device.",
      },
      { property: "og:title", content: "My Collections — AnimeVerse" },
      {
        property: "og:description",
        content: "Create custom anime lists and keep track of everything you want to watch.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/collection") }],
  }),
  component: CollectionPage,
});

function CollectionPage() {
  const { action } = Route.useSearch();
  const { collections, hydrated, createCollection, removeCollection, toggleAnime } =
    useCollections();
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (action === "create") nameRef.current?.focus();
  }, [action]);

  const active = collections.find((c) => c.id === activeId) ?? collections[0] ?? null;

  const picker = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return catalog.filter((a) => a.title.toLowerCase().includes(q)).slice(0, 12);
  }, [query]);

  const items = useMemo(
    () => (active ? catalog.filter((a) => active.animeIds.includes(a.id)) : []),
    [active],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold sm:text-5xl">
        My <span className="text-aurora">Collections</span>
      </h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Build watchlists, favourites and seasonal picks. Everything is saved on this device.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) return;
              const id = createCollection(name.trim(), desc.trim());
              setActiveId(id);
              setName("");
              setDesc("");
              toast.success("Collection created");
            }}
            className="glass space-y-3 rounded-2xl p-5"
          >
            <p className="flex items-center gap-2 text-sm font-semibold">
              <FolderPlus className="size-4 text-primary" /> New collection
            </p>
            <input
              ref={nameRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Winter watchlist"
              aria-label="Collection name"
              className={`w-full rounded-xl bg-secondary px-3 py-2 text-sm outline-none placeholder:text-muted-foreground ${
                action === "create" ? "ring-2 ring-primary" : ""
              }`}
            />
            <input
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Short description (optional)"
              aria-label="Collection description"
              className="w-full rounded-xl bg-secondary px-3 py-2 text-sm outline-none placeholder:text-muted-foreground"
            />
            <Button type="submit" className="bg-aurora w-full rounded-xl text-primary-foreground">
              <Plus className="size-4" /> Create
            </Button>
          </form>

          <div className="space-y-2">
            {hydrated && collections.length === 0 && (
              <p className="text-sm text-muted-foreground">No collections yet.</p>
            )}
            {collections.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className={`glass flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-colors ${
                  active?.id === c.id ? "ring-1 ring-primary" : ""
                }`}
              >
                <span>
                  <span className="block text-sm font-semibold">{c.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {c.animeIds.length} title{c.animeIds.length === 1 ? "" : "s"}
                  </span>
                </span>
                <Trash2
                  className="size-4 text-muted-foreground hover:text-destructive"
                  role="button"
                  aria-label={`Delete ${c.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    removeCollection(c.id);
                    if (activeId === c.id) setActiveId(null);
                  }}
                />
              </button>
            ))}
          </div>
        </aside>

        <section>
          {!active ? (
            <div className="glass rounded-3xl p-10 text-center text-muted-foreground">
              Create your first collection to start adding anime.
            </div>
          ) : (
            <>
              <div className="glass rounded-3xl p-6">
                <h2 className="text-xl font-semibold">{active.name}</h2>
                {active.description && (
                  <p className="mt-1 text-sm text-muted-foreground">{active.description}</p>
                )}
                <div className="mt-5 flex items-center gap-2 rounded-full bg-secondary px-4 py-2">
                  <Search className="size-4 text-muted-foreground" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search anime to add…"
                    aria-label="Search anime to add"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                </div>
                {picker.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {picker.map((a) => {
                      const added = active.animeIds.includes(a.id);
                      return (
                        <li key={a.id}>
                          <button
                            onClick={() => toggleAnime(active.id, a.id)}
                            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-secondary"
                          >
                            <img
                              src={a.poster}
                              alt=""
                              loading="lazy"
                              className="h-12 w-8 rounded object-cover"
                            />
                            <span className="flex-1 text-sm">{a.title}</span>
                            <span className="text-xs text-muted-foreground">
                              {added ? <Check className="size-4 text-primary" /> : "Add"}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {items.map((a) => (
                  <article key={a.id} className="group relative overflow-hidden rounded-2xl bg-card">
                    <Link to="/anime/$id" params={{ id: a.id }}>
                      <img
                        src={a.poster}
                        alt={`${a.title} poster art`}
                        loading="lazy"
                        className="aspect-[2/3] w-full object-cover"
                      />
                      <div className="p-3">
                        <h3 className="line-clamp-2 text-sm font-semibold">{a.title}</h3>
                      </div>
                    </Link>
                    <button
                      onClick={() => toggleAnime(active.id, a.id)}
                      aria-label={`Remove ${a.title}`}
                      className="absolute top-2 right-2 rounded-full bg-background/70 p-2 backdrop-blur"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </article>
                ))}
              </div>
              {items.length === 0 && (
                <p className="mt-6 text-sm text-muted-foreground">
                  This collection is empty — search above to add anime.
                </p>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
