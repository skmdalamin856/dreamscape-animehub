import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/auth")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { mode?: "login" | "signup"; redirect?: string } => ({
    mode: search['mode'] === "signup" ? "signup" : "login",
    ...(typeof search['redirect'] === "string" ? { redirect: search['redirect'] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Log in or Sign up — AnimeVerse" },
      {
        name: "description",
        content:
          "Create your AnimeVerse account with email or Google to save collections and follow anime news.",
      },
      { property: "og:title", content: "Log in or Sign up — AnimeVerse" },
      { property: "og:description", content: "Join AnimeVerse to build and save anime collections." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://aanimeverse.lovable.app/auth" }],
  }),
  component: Auth,
});

const schema = z.object({
  name: z.string().trim().max(60).optional(),
  email: z.string().trim().email({ message: "Enter a valid email" }).max(255),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }).max(72),
});

function Auth() {
  const search = Route.useSearch();
  const mode = search.mode ?? "login";
  const redirect = search.redirect;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const { session, loading } = useAuth();

  const setMode = (next: "login" | "signup") =>
    navigate({ to: "/auth", search: { mode: next, ...(redirect ? { redirect } : {}) } });

  const afterAuth = () =>
    navigate({ to: (redirect as "/") ?? "/", replace: true });

  useEffect(() => {
    if (!loading && session) navigate({ to: (redirect as "/") ?? "/", replace: true });
  }, [loading, session, navigate, redirect]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse({ name, email, password });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Check your details");
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { display_name: parsed.data.name || parsed.data.email.split("@")[0] },
          },
        });
        if (error) throw error;
        if (!data.session) {
          toast.success("Check your email to confirm your account.");
          return;
        }
        toast.success("Welcome to AnimeVerse!");
        afterAuth();
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: parsed.data.email,
          password: parsed.data.password,
        });
        if (error) throw error;
        toast.success("Signed in");
        afterAuth();
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  async function onGoogle() {
    setBusy(true);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      setBusy(false);
      toast.error("Google sign-in failed. Please try again.");
      return;
    }
    if (result.redirected) return;
    afterAuth();
  }

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6">
      <div className="glass animate-rise rounded-3xl p-8">
        <span className="bg-aurora flex size-10 items-center justify-center rounded-xl text-primary-foreground">
          <Sparkles className="size-5" />
        </span>
        <h1 className="mt-5 text-2xl font-bold">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "login"
            ? "Log in to sync your anime collections."
            : "Sign up to build and save your anime collections."}
        </p>

        <Button
          type="button"
          variant="secondary"
          className="mt-6 w-full rounded-xl"
          onClick={onGoogle}
          disabled={busy}
        >
          Continue with Google
        </Button>

        <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {mode === "signup" && (
            <div className="space-y-1.5">
              <Label htmlFor="name">Display name</Label>
              <Input
                id="name"
                value={name}
                maxLength={60}
                onChange={(e) => setName(e.target.value)}
                placeholder="Otaku Senpai"
              />
            </div>
          )}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <Button
            type="submit"
            disabled={busy}
            className="bg-aurora w-full rounded-xl text-primary-foreground"
          >
            {busy && <Loader2 className="mr-2 size-4 animate-spin" />}
            {mode === "login" ? "Log in" : "Sign up"}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          {mode === "login" ? "New to AnimeVerse?" : "Already have an account?"}{" "}
          <button
            type="button"
            className="text-primary underline-offset-4 hover:underline"
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
          >
            {mode === "login" ? "Create an account" : "Log in"}
          </button>
        </p>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          <Link to="/creator" className="hover:text-foreground">
            Built by Alamin
          </Link>
        </p>
      </div>
    </div>
  );
}
