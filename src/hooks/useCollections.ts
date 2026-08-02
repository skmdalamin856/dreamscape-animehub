import { useCallback, useEffect, useState } from "react";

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
    return raw ? (JSON.parse(raw) as Collection[]) : [];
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
    (collectionId: string, animeId: string) =>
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
      ),
    [persist],
  );

  return { collections, hydrated, createCollection, removeCollection, toggleAnime };
}
