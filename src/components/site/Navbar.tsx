import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Bell, Crown, LogOut, Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { SearchBox } from "@/components/site/SearchBox";

const links = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/collection", label: "Collection" },
  { to: "/news", label: "News" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, displayName, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function handleSignOut() {
    await signOut();
    setOpen(false);
    navigate({ to: "/", replace: true });
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass" : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-4 sm:px-6"
        aria-label="Main navigation"
      >
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="AnimeVerse home">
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
              activeProps={{ "aria-current": "page" }}
              className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/creator"
            className="bg-aurora ml-1 flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_-4px_hsl(258_90%_66%/0.9)] ring-1 ring-white/20 transition-transform hover:scale-105 data-[status=active]:scale-105"
          >
            <Crown className="size-4" />
            Creator
          </Link>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <SearchBox className="hidden w-56 lg:block" />
          <Button variant="ghost" size="icon" className="rounded-full" aria-label="Notifications">
            <Bell className="size-4" />
          </Button>
          {user ? (
            <>
              <span className="hidden max-w-[10rem] truncate text-sm text-muted-foreground sm:inline">
                {displayName}
              </span>
              <Button
                variant="ghost"
                className="hidden rounded-full sm:inline-flex"
                onClick={handleSignOut}
              >
                <LogOut className="mr-1 size-4" /> Log out
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" className="hidden rounded-full sm:inline-flex">
                <Link to="/auth" search={{ mode: "login" }}>
                  Log in
                </Link>
              </Button>
              <Button asChild className="bg-aurora hidden rounded-full text-primary-foreground sm:inline-flex">
                <Link to="/auth" search={{ mode: "signup" }}>
                  Sign up
                </Link>
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="min-h-11 min-w-11 rounded-full md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="glass animate-rise mx-4 mb-3 rounded-2xl p-3 md:hidden">
          <SearchBox className="mb-2" onNavigate={() => setOpen(false)} />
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
          <Link
            to="/creator"
            onClick={() => setOpen(false)}
            className="bg-aurora mt-2 flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-primary-foreground ring-1 ring-white/20"
          >
            <Crown className="size-4" /> Creator
          </Link>
          <div className="mt-2 flex gap-2">
            {user ? (
              <Button variant="secondary" className="flex-1 rounded-xl" onClick={handleSignOut}>
                Log out
              </Button>
            ) : (
              <>
                <Button asChild variant="secondary" className="flex-1 rounded-xl">
                  <Link to="/auth" search={{ mode: "login" }} onClick={() => setOpen(false)}>
                    Log in
                  </Link>
                </Button>
                <Button asChild className="bg-aurora flex-1 rounded-xl text-primary-foreground">
                  <Link to="/auth" search={{ mode: "signup" }} onClick={() => setOpen(false)}>
                    Sign up
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
