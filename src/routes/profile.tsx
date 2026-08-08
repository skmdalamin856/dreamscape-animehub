import { createFileRoute, Link } from "@tanstack/react-router";
import { LogOut, Library, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useCollections } from "@/hooks/useCollections";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Your Profile — AnimeVerse" },
      { name: "description", content: "Your AnimeVerse account, saved collections and watch preferences." },
      { property: "og:title", content: "Your Profile — AnimeVerse" },
      { property: "og:description", content: "Your AnimeVerse account, saved collections and watch preferences." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Profile,
});

function Profile() {
  const { user, displayName, loading, signOut } = useAuth();
  const { collections, hydrated } = useCollections();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">
        Your <span className="text-aurora">profile</span>
      </h1>

      {loading ? (
        <p className="mt-6 text-muted-foreground">Loading your account…</p>
      ) : user ? (
        <>
          <div className="glass mt-8 flex flex-wrap items-center gap-4 rounded-2xl p-6">
            <span className="bg-aurora flex size-14 items-center justify-center rounded-full text-primary-foreground">
              <UserIcon className="size-6" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold">{displayName}</p>
              <p className="truncate text-sm text-muted-foreground">{user.email}</p>
            </div>
            <Button variant="secondary" className="ml-auto rounded-full" onClick={() => void signOut()}>
              <LogOut className="size-4" /> Sign out
            </Button>
          </div>

          <div className="glass mt-6 rounded-2xl p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Library className="size-5 text-primary" /> Collections
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {hydrated ? `${collections.length} saved collection${collections.length === 1 ? "" : "s"}` : "Loading…"}
            </p>
            <Button asChild className="mt-4 rounded-full" variant="secondary">
              <Link to="/collection">Manage collections</Link>
            </Button>
          </div>
        </>
      ) : (
        <div className="glass mt-8 rounded-2xl p-8 text-center">
          <p className="text-muted-foreground">Sign in to see your profile and saved collections.</p>
          <Button asChild className="bg-aurora mt-6 rounded-full text-primary-foreground">
            <Link to="/auth">Sign in</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
