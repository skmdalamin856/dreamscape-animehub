import { useCallback, useEffect, useState } from "react";
import { resolveAnimeId } from "@/data/franchise";
import { isCanonicalId } from "@/data/catalog";

export type Collection = {
  id: string;
  name: string;
  description: string;
  animeIds: string[];
  createdAt: number;
};

const KEY = "animeverse.collections.v1";

function read(): Collection[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Collection[];
    if (!Array.isArray(parsed)) return [];
    const seenCollectionIds = new Set<string>();
    return parsed
      .filter((c) => c && typeof c.id === "string" && !seenCollectionIds.has(c.id) && seenCollectionIds.add(c.id))
      .map((c) => ({
        ...c,
        // Migrate legacy per-season ids to their parent franchise id and drop
        // duplicates / entries no longer in the catalogue.
        animeIds: Array.from(
          new Set((c.animeIds ?? []).map(resolveAnimeId).filter(isCanonicalId)),
        ),
      }));
  } catch {
    return [];
  }
}

export function useCollections() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCollections(read());
    setHydrated(true);
  }, []);

  const persist = useCallback((next: Collection[]) => {
    setCollections(next);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const createCollection = useCallback(
    (name: string, description = "") => {
      const c: Collection = {
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        description,
        animeIds: [],
        createdAt: Date.now(),
      };
      persist([c, ...read()]);
      return c.id;
    },
    [persist],
  );

  const removeCollection = useCallback(
    (id: string) => persist(read().filter((c) => c.id !== id)),
    [persist],
  );

  const toggleAnime = useCallback(
    (collectionId: string, rawAnimeId: string) => {
      const animeId = resolveAnimeId(rawAnimeId);
      if (!isCanonicalId(animeId)) return;
      persist(
        read().map((c) =>
          c.id === collectionId
            ? {
                ...c,
                animeIds: c.animeIds.includes(animeId)
                  ? c.animeIds.filter((a) => a !== animeId)
                  : [...c.animeIds, animeId],
              }
            : c,
        ),
      );
    },
    [persist],
  );

  return { collections, hydrated, createCollection, removeCollection, toggleAnime };
}
