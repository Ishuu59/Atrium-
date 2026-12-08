import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { House, LayoutDashboard, List, Plus, Wrench } from "lucide-react";
import { RedirectToSignIn, UserButton } from "@/lib/auth/gates";
import { ROLES, roleMeta, type RoleId } from "@/lib/campus";
import { useCampus, useEntry, useReadyCampus } from "@/components/campus-context";
import { Button, Wordmark } from "@/components/ui";
import { cn } from "@/lib/utils";

const ICONS = {
  "/": House,
  "/new": Plus,
  "/track": List,
  "/work": Wrench,
  "/admin": LayoutDashboard,
} as const;

function itemsFor(role: RoleId) {
  const items: { to: keyof typeof ICONS; label: string; desktop: string }[] = [
    { to: "/", label: "Desk", desktop: "Desk" },
    { to: "/new", label: "New", desktop: "New request" },
    { to: "/track", label: "Track", desktop: "My requests" },
  ];
  if (role === "staff" || role === "admin") items.push({ to: "/work", label: "Queue", desktop: "Work queue" });
  if (role === "admin") items.push({ to: "/admin", label: "Campus", desktop: "Campus overview" });
  return items;
}

function isOn(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function SkeletonApp() {
  return (
    <div className="min-h-dvh bg-paper px-5 py-6 text-ink">
      <p className="font-display text-2xl">Atrium</p>
      <p className="mt-2 text-sm text-muted">Opening the desk</p>
      <div className="mt-6 h-8 max-w-sm rounded-md bg-paper-2 motion-safe:animate-pulse" />
      <div className="mt-3 h-24 max-w-xl rounded-xl bg-paper-2 motion-safe:animate-pulse" />
    </div>
  );
}

function FullError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-paper px-5 text-ink">
      <div className="max-w-md">
        <p className="font-display text-2xl">Atrium</p>
        <h1 className="mt-3 text-2xl">The desk did not open</h1>
        <p className="mt-2 text-muted">{message}</p>
        <Button className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      </div>
    </main>
  );
}

function DeskSelect() {
  const { profile, setRole, pending } = useReadyCampus();
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted">Desk</span>
      <select
        className="h-11 rounded-md border border-line bg-card px-2 text-ink"
        value={profile.role}
        disabled={pending}
        aria-label="Your desk"
        onChange={(event) => void setRole(event.target.value as RoleId)}
      >
        {ROLES.map((role) => (
          <option key={role.id} value={role.id}>
            {role.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function Frame({ children, width }: { children: ReactNode; width: "form" | "desk" | "wide" }) {
  const { profile, setRole, pending, banner } = useReadyCampus();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const items = itemsFor(profile.role);
  const max = width === "form" ? "max-w-xl" : width === "wide" ? "max-w-5xl" : "max-w-3xl";

  return (
    <div className="min-h-dvh bg-paper text-ink md:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-card focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <aside className="no-print sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-card md:flex">
        <div className="px-4 py-5">
          <Link to="/" className="no-underline">
            <Wordmark />
          </Link>
          <p className="mt-1 text-sm text-muted">Northline College</p>
        </div>
        <nav className="flex-1 overflow-y-auto px-3" aria-label="Primary">
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const Icon = ICONS[item.to];
              const on = isOn(pathname, item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium no-underline",
                      on ? "bg-spruce text-paper" : "text-ink hover:bg-paper-2",
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.desktop}
                  </Link>
                </li>
              );
            })}
          </ul>
          <fieldset className="mt-6 border-0 p-0">
            <legend className="px-3 text-sm font-medium text-muted">Your desk</legend>
            <div className="mt-2 flex flex-col gap-1">
              {ROLES.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  aria-pressed={profile.role === role.id}
                  disabled={pending}
                  onClick={() => void setRole(role.id)}
                  className={cn(
                    "press rounded-md px-3 py-2 text-left disabled:opacity-50",
                    profile.role === role.id ? "bg-mist" : "hover:bg-paper-2",
                  )}
                >
                  <span className="block text-sm font-medium">{role.label}</span>
                  <span className="block text-sm text-muted">{role.hint}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <p aria-live="polite" className={cn("px-3 pt-3 text-sm text-muted", !banner && "sr-only")}>
            {banner}
          </p>
        </nav>
        <div className="border-t border-line px-4 py-4">
          <UserButton />
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="no-print sticky top-0 z-20 border-b border-line bg-card md:hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <Link to="/" className="no-underline">
              <Wordmark />
            </Link>
            <DeskSelect />
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2">
            <p className="text-sm text-muted">{roleMeta(profile.role).label}</p>
            <UserButton />
          </div>
          <p aria-live="polite" className={cn("px-4 pb-2 text-sm text-muted", !banner && "sr-only")}>
            {banner}
          </p>
        </header>
        <main id="main" className="px-5 py-6 pb-28 md:px-10 md:py-10 md:pb-10">
          <div className={cn("mx-auto w-full", max)}>{children}</div>
        </main>
        <nav className="no-print safe-b fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card md:hidden" aria-label="Primary">
          <ul className="flex">
            {items.map((item) => {
              const Icon = ICONS[item.to];
              const on = isOn(pathname, item.to);
              return (
                <li key={item.to} className="flex-1">
                  <Link
                    to={item.to}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "flex min-h-14 flex-col items-center justify-center gap-1 border-t-2 text-xs font-medium no-underline",
                      on ? "border-spruce text-ink" : "border-transparent text-muted",
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export function AppPage({
  children,
  width = "desk",
}: {
  children: ReactNode;
  width?: "form" | "desk" | "wide";
}) {
  const entry = useEntry();
  const campus = useCampus();
  if (entry === "loading" || campus.state === "loading") return <SkeletonApp />;
  if (entry === "out" || campus.state === "signed_out") return <RedirectToSignIn />;
  if (campus.state === "error") return <FullError message={campus.message} onRetry={campus.retry} />;
  return <Frame width={width}>{children}</Frame>;
}

export function WrongDesk({
  need,
  title,
  body,
}: {
  need: RoleId;
  title: string;
  body: string;
}) {
  const { setRole, pending } = useReadyCampus();
  return (
    <div>
      <h1 className="text-3xl">{title}</h1>
      <p className="mt-2 max-w-xl text-muted">{body}</p>
      <Button className="mt-5" disabled={pending} onClick={() => void setRole(need)}>
        Switch to {roleMeta(need).label}
      </Button>
    </div>
  );
}
