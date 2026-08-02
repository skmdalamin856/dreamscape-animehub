import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Bell, Menu, Search, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/collection", label: "Collection" },
  { to: "/news", label: "News" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="bg-aurora flex size-8 items-center justify-center rounded-xl text-primary-foreground">
            <Sparkles className="size-4" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            Anime<span className="text-aurora">Verse</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="glass hidden h-9 items-center gap-2 rounded-full px-3 lg:flex">
            <Search className="size-4 text-muted-foreground" />
            <input
              placeholder="Search anime…"
              aria-label="Search anime"
              className="w-40 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          <Button variant="ghost" size="icon" className="rounded-full" aria-label="Notifications">
            <Bell className="size-4" />
          </Button>
          <Button variant="ghost" className="hidden rounded-full sm:inline-flex">
            Log in
          </Button>
          <Button className="bg-aurora hidden rounded-full text-primary-foreground sm:inline-flex">
            Sign up
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full md:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      {open && (
        <div className="glass animate-rise mx-4 mb-3 rounded-2xl p-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-2">
            <Button variant="secondary" className="flex-1 rounded-xl">
              Log in
            </Button>
            <Button className="bg-aurora flex-1 rounded-xl text-primary-foreground">Sign up</Button>
          </div>
        </div>
      )}
    </header>
  );
}