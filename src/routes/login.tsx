import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { authClient, GROK_PROVIDERS, signIn } from "@/lib/auth/client";
import { emailAndPasswordEnabled } from "@/lib/auth/email-password";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useEntry } from "@/components/campus-context";
import { SkeletonApp } from "@/components/shell";
import { Button, TextField, Wordmark } from "@/components/ui";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>) => ({
    mode: search.mode === "up" ? ("up" as const) : ("in" as const),
  }),
  component: LoginPage,
});

function friendly(message: string): string {
  const text = message.toLowerCase();
  if (text.includes("already")) return "An account with that email already exists. Sign in instead.";
  if (text.includes("invalid") || text.includes("credential")) return "That email and password do not match.";
  if (text.includes("password")) return "Use at least 8 characters.";
  if (text.includes("origin")) return "Sign-in could not start from this page. Try again.";
  return message;
}

function LoginPage() {
  const entry = useEntry();
  const { mode } = Route.useSearch();
  if (entry === "loading") return <SkeletonApp />;
  if (entry === "in") return <RedirectToSignIn to="/" />;
  return <LoginForm initial={mode} />;
}

function LoginForm({ initial }: { initial: "in" | "up" }) {
  const [mode, setMode] = useState(initial);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Use at least 8 characters.");
      return;
    }
    if (mode === "up") {
      if (name.trim().length < 2) {
        setError("Add the name crews should see.");
        return;
      }
      if (password !== confirm) {
        setError("Those passwords do not match.");
        return;
      }
    }
    setBusy(true);
    try {
      const result =
        mode === "up"
          ? await authClient.signUp.email({
              email: email.trim(),
              password,
              name: name.trim(),
              callbackURL: "/",
            })
          : await authClient.signIn.email({
              email: email.trim(),
              password,
              callbackURL: "/",
            });
      if (result.error) {
        setError(friendly(result.error.message ?? "Could not sign you in."));
        setBusy(false);
        return;
      }
      window.location.assign("/");
    } catch (err) {
      setError(friendly(err instanceof Error ? err.message : "Could not sign you in."));
      setBusy(false);
    }
  }

  return (
    <main className="min-h-dvh bg-paper px-5 py-8 text-ink">
      <div className="mx-auto w-full max-w-md">
        <Link to="/" className="no-underline">
          <Wordmark />
        </Link>
        <h1 className="mt-8 text-3xl">{mode === "up" ? "Create your account" : "Sign in"}</h1>
        <p className="mt-2 text-sm text-muted">
          {mode === "up"
            ? "Use this account to report problems and follow them."
            : "Welcome back. Your requests stay with this account."}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-paper-2 p-1" role="tablist" aria-label="Account">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "in"}
            className={`press min-h-11 rounded-md text-sm font-medium ${mode === "in" ? "bg-card text-ink" : "text-muted"}`}
            onClick={() => setMode("in")}
          >
            Sign in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "up"}
            className={`press min-h-11 rounded-md text-sm font-medium ${mode === "up" ? "bg-card text-ink" : "text-muted"}`}
            onClick={() => setMode("up")}
          >
            Create account
          </button>
        </div>
        {emailAndPasswordEnabled ? (
          <form className="mt-5 flex flex-col gap-3" onSubmit={(event) => void onSubmit(event)} noValidate>
            {mode === "up" ? (
              <label className="block text-sm font-medium">
                Name
                <TextField
                  className="mt-1.5"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  required
                />
              </label>
            ) : null}
            <label className="block text-sm font-medium">
              Email
              <TextField
                className="mt-1.5"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </label>
            <label className="block text-sm font-medium">
              Password
              <TextField
                className="mt-1.5"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete={mode === "up" ? "new-password" : "current-password"}
                required
                minLength={8}
              />
            </label>
            {mode === "up" ? (
              <label className="block text-sm font-medium">
                Confirm password
                <TextField
                  className="mt-1.5"
                  type="password"
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                  autoComplete="new-password"
                  required
                />
              </label>
            ) : null}
            <p className="text-sm text-muted">At least 8 characters.</p>
            {error ? (
              <p role="alert" className="text-sm text-danger">
                {error}
              </p>
            ) : null}
            <Button type="submit" disabled={busy}>
              {busy ? "Please wait…" : mode === "up" ? "Create account" : "Sign in"}
            </Button>
          </form>
        ) : null}
        <div className="mt-6 flex flex-col gap-2">
          <p className="text-sm text-muted">Or continue with</p>
          {GROK_PROVIDERS.map((provider) => (
            <Button
              key={provider.providerId}
              variant="secondary"
              onClick={() => void signIn(provider.providerId, { callbackURL: "/" })}
            >
              Continue with {provider.label}
            </Button>
          ))}
        </div>
      </div>
    </main>
  );
}
