import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { animeList } from "@/data/anime";

export function SearchBox({
  className = "",
  autoFocusOnMount = false,
  onNavigate,
}: {
  className?: string;
  autoFocusOnMount?: boolean;
  onNavigate?: () => void;
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return animeList
      .filter(
        (a) =>
          a.title.toLowerCase().includes(term) ||
          a.studio.toLowerCase().includes(term) ||
          a.genres.some((g) => g.toLowerCase().includes(term)),
      )
      .slice(0, 8);
  }, [q]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  function close() {
    setOpen(false);
    onNavigate?.();
  }

  function goToExplore() {
    const term = q.trim();
    if (!term) return;
    close();
    navigate({ to: "/explore", search: { q: term } });
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const pick = results[active];
      if (pick) {
        close();
        setQ("");
        navigate({ to: "/anime/$id", params: { id: pick.id } });
      } else {
        goToExplore();
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={boxRef} className={`relative ${className}`}>
      <div className="glass flex h-9 items-center gap-2 rounded-full px-3">
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <input
          value={q}
          autoFocus={autoFocusOnMount}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          maxLength={80}
          placeholder="Search anime…"
          aria-label="Search anime"
          className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        {q && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQ("");
              setOpen(false);
            }}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {open && q.trim() && (
        <div className="glass animate-rise absolute top-11 right-0 left-0 z-50 max-h-96 overflow-auto rounded-2xl p-2">
          {results.length === 0 ? (
            <p className="px-3 py-4 text-sm text-muted-foreground">
              No anime found for “{q.trim()}”
            </p>
          ) : (
            <>
              {results.map((a, i) => (
                <Link
                  key={a.id}
                  to="/anime/$id"
                  params={{ id: a.id }}
                  onClick={() => {
                    setQ("");
                    close();
                  }}
                  onMouseEnter={() => setActive(i)}
                  className={`flex items-center gap-3 rounded-xl p-2 transition-colors ${
                    i === active ? "bg-secondary" : "hover:bg-secondary/60"
                  }`}
                >
                  <img
                    src={a.poster}
                    alt=""
                    loading="lazy"
                    width={36}
                    height={48}
                    className="h-12 w-9 rounded-md object-cover"
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium">{a.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {a.year} · {a.format} · ★ {a.rating}
                    </span>
                  </span>
                </Link>
              ))}
              <button
                type="button"
                onClick={goToExplore}
                className="mt-1 w-full rounded-xl px-3 py-2 text-left text-xs text-primary hover:bg-secondary/60"
              >
                See all results for “{q.trim()}”
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
