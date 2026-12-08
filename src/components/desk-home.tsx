import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { CATEGORIES, formatWhen, roleMeta } from "@/lib/campus";
import { useReadyCampus, useRequestList } from "@/components/campus-context";
import { CategoryIcon } from "@/components/icons";
import { RequestCard } from "@/components/request-card";
import { Button, PageTitle, Stat, buttonClass } from "@/components/ui";

function greeting(name: string) {
  const hour = new Date().getHours();
  const part = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const first = name.split(" ")[0] || name;
  return `${part}, ${first}`;
}

function Coach() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(window.localStorage.getItem("atrium-coach") !== "off");
  }, []);
  if (!open) return null;
  return (
    <aside className="mb-6 rounded-xl border border-line bg-card p-4">
      <h2 className="font-display text-xl">Walk the whole desk</h2>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted">
        <li>Report a problem while you are a requester.</li>
        <li>Switch to Facilities admin and assign a crew.</li>
        <li>Switch to Maintenance, mark it resolved, then come back and leave feedback.</li>
      </ol>
      <Button
        variant="ghost"
        className="mt-2 px-0"
        onClick={() => {
          window.localStorage.setItem("atrium-coach", "off");
          setOpen(false);
        }}
      >
        Hide this
      </Button>
    </aside>
  );
}

function NameEditor() {
  const { profile, rename, pending } = useReadyCampus();
  const [name, setName] = useState(profile.displayName);
  const [msg, setMsg] = useState("");
  useEffect(() => setName(profile.displayName), [profile.displayName]);
  return (
    <details className="mb-6 rounded-xl border border-line bg-card p-4">
      <summary className="min-h-11 text-sm font-medium">Your name on requests</summary>
      <form
        className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(event) => {
          event.preventDefault();
          void rename(name).then((error) => {
            setMsg(error ?? "Name saved. New requests use it. Older ones keep the old name.");
          });
        }}
      >
        <label className="block flex-1 text-sm">
          <span className="sr-only">Name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={80}
            className="h-11 w-full rounded-md border border-line bg-paper px-3"
            autoComplete="name"
          />
        </label>
        <Button type="submit" disabled={pending}>
          Save name
        </Button>
      </form>
      <p className="mt-2 text-sm text-muted" aria-live="polite">
        {msg}
      </p>
    </details>
  );
}

export function DeskHome() {
  const { profile } = useReadyCampus();
  const query = useRequestList();
  const items = query.data ?? [];
  const open = items.filter((item) => item.status === "submitted" || item.status === "in_progress");
  const unassigned = open.filter((item) => !item.assignedCrew);
  const safety = open.filter((item) => item.priority === "safety");
  const feedbackDue = items.filter((item) => item.mine && item.status === "resolved" && !item.hasFeedback);
  const role = roleMeta(profile.role);
  const spotlight =
    profile.role === "requester"
      ? items.filter((item) => item.mine).slice(0, 4)
      : profile.role === "admin"
        ? (unassigned.length ? unassigned : open).slice(0, 4)
        : open.slice(0, 4);

  return (
    <div>
      <Coach />
      <PageTitle eyebrow={role.label} title={greeting(profile.displayName)}>
        {profile.role === "requester"
          ? "Report a problem and follow it here. Switch desks if you want to see maintenance or the admin overview."
          : profile.role === "staff"
            ? "Claim a request, then write what you did and mark it resolved. The person who reported it sees each change."
            : "Assign a crew, watch anything older than three days, and read what people said after a repair."}
      </PageTitle>
      <NameEditor />
      {query.isLoading ? (
        <div className="h-28 rounded-xl bg-paper-2 motion-safe:animate-pulse" />
      ) : query.isError ? (
        <div className="rounded-xl border border-line bg-card p-4">
          <p>Could not load requests.</p>
          <Button className="mt-3" onClick={() => void query.refetch()}>
            Try again
          </Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Open" value={profile.role === "requester" ? items.filter((item) => item.mine && (item.status === "submitted" || item.status === "in_progress")).length : open.length} />
            {profile.role === "requester" ? (
              <Stat label="Feedback due" value={feedbackDue.length} hint="Resolved, not yet rated" />
            ) : profile.role === "admin" ? (
              <Stat label="Needs a crew" value={unassigned.length} />
            ) : (
              <Stat label="Safety" value={safety.length} hint="Still open" />
            )}
          </div>
          {profile.role === "requester" && items.filter((item) => item.mine).length === 0 ? (
            <div className="mt-6">
              <h2 className="text-base font-medium">Report a problem</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {CATEGORIES.map((item) => (
                  <li key={item.id}>
                    <Link
                      to="/new"
                      search={{ category: item.id }}
                      className="flex min-h-14 items-center gap-3 rounded-xl border border-line bg-card p-3 text-ink no-underline hover:border-line-strong"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-md bg-mist text-spruce">
                        <CategoryIcon id={item.id} />
                      </span>
                      <span>
                        <span className="block text-sm font-medium">{item.label}</span>
                        <span className="block text-sm text-muted">{item.blurb}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="mt-6">
              <div className="mb-3 flex items-end justify-between gap-3">
                <h2 className="text-base font-medium">
                  {profile.role === "requester" ? "Your requests" : profile.role === "admin" ? "Needs attention" : "Work queue"}
                </h2>
                <Link
                  to={profile.role === "staff" ? "/work" : profile.role === "admin" ? "/admin" : "/track"}
                  className="text-sm font-medium text-spruce underline decoration-line underline-offset-4"
                >
                  See all
                </Link>
              </div>
              {spotlight.length === 0 ? (
                <p className="rounded-xl border border-line bg-card p-4 text-sm text-muted">Nothing is waiting.</p>
              ) : (
                <ul className="flex flex-col gap-3">
                  {spotlight.map((item) => (
                    <li key={item.id}>
                      <RequestCard item={item} />
                    </li>
                  ))}
                </ul>
              )}
              {feedbackDue[0] ? (
                <p className="mt-4 text-sm">
                  <Link to="/track/$id" params={{ id: feedbackDue[0].id }} className="font-medium text-spruce underline underline-offset-4">
                    Leave feedback on {feedbackDue[0].id}
                  </Link>
                  <span className="text-muted"> · resolved {formatWhen(feedbackDue[0].updatedAt)}</span>
                </p>
              ) : null}
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/new" search={{ category: "" }} className={buttonClass()}>
              New request
            </Link>
            {profile.role !== "requester" ? (
              <p className="max-w-md text-sm text-muted">
                Practice requests are marked so you can try the queue before a real report arrives.
              </p>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}
