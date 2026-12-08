import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { actOnRequest } from "@/lib/campus.functions";
import { categoryMeta, priorityMeta, type RequestItem } from "@/lib/campus";
import { useReadyCampus, useRequestList } from "@/components/campus-context";
import { AppPage, WrongDesk } from "@/components/shell";
import { Button, PageTitle, Pill, PriorityPill, StatusPill } from "@/components/ui";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work")({ component: WorkPage });

const FILTERS = [
  { id: "open", label: "Open" },
  { id: "unclaimed", label: "Unclaimed" },
  { id: "mine", label: "Mine" },
  { id: "resolved", label: "Resolved" },
] as const;

function WorkPage() {
  return (
    <AppPage width="wide">
      <WorkBody />
    </AppPage>
  );
}

function WorkBody() {
  const { profile } = useReadyCampus();
  if (profile.role === "requester") {
    return (
      <WrongDesk
        need="staff"
        title="The work queue is the maintenance desk"
        body="Switch desks to claim requests and update their status. Your own reports stay on My requests."
      />
    );
  }
  return <Queue />;
}

function Queue() {
  const { profile } = useReadyCampus();
  const query = useRequestList();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("open");
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const items = query.data ?? [];
  const shown = useMemo(() => {
    return items.filter((item) => {
      if (filter === "open") return item.status === "submitted" || item.status === "in_progress";
      if (filter === "unclaimed") {
        return (item.status === "submitted" || item.status === "in_progress") && !item.assignedTo;
      }
      if (filter === "mine") return item.assignedTo === profile.userId;
      return item.status === "resolved";
    });
  }, [items, filter, profile.userId]);

  async function claim(item: RequestItem) {
    setBusyId(item.id);
    setError("");
    try {
      const res = await actOnRequest({ data: { id: item.id, type: "claim" } });
      if (!res.ok) setError(res.error);
      else await queryClient.invalidateQueries();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not claim that request.");
    } finally {
      setBusyId("");
    }
  }

  return (
    <div>
      <PageTitle title="Work queue">
        Claim a request to put your name on it and start the work. Resolve or reject it from the request page, with a sentence the requester can read.
      </PageTitle>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter the queue">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
            className={cn(
              "press min-h-11 rounded-md px-3 text-sm font-medium",
              filter === item.id ? "bg-spruce text-paper" : "border border-line bg-card",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      {error ? (
        <p role="alert" className="mt-3 text-sm text-danger">
          {error}
        </p>
      ) : null}
      {query.isLoading ? (
        <div className="mt-4 h-28 rounded-xl bg-paper-2 motion-safe:animate-pulse" />
      ) : query.isError ? (
        <Button className="mt-4" onClick={() => void query.refetch()}>
          Try again
        </Button>
      ) : shown.length === 0 ? (
        <p className="mt-4 rounded-xl border border-line bg-card p-4 text-sm text-muted">Nothing in this filter.</p>
      ) : (
        <ul className="mt-4 grid gap-3 lg:grid-cols-2">
          {shown.map((item) => {
            const open = item.status === "submitted" || item.status === "in_progress";
            return (
              <li key={item.id} className="rounded-xl border border-line bg-card p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs tabular-nums text-muted">{item.id}</span>
                  <StatusPill status={item.status} />
                  <PriorityPill priority={item.priority} />
                  {item.isSample ? <Pill tone="neutral">Practice</Pill> : null}
                </div>
                <h2 className="mt-2 text-base font-medium break-words">{item.title}</h2>
                <p className="mt-1 text-sm text-muted">
                  {categoryMeta(item.category)?.label} · {item.building}, {item.location}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {priorityMeta(item.priority).label}
                  {item.assignedName ? ` · With ${item.assignedName}` : " · Unclaimed"}
                  {item.assignedCrew ? ` · ${item.assignedCrew}` : ""}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    to="/track/$id"
                    params={{ id: item.id }}
                    className="press inline-flex min-h-11 items-center rounded-md bg-spruce px-4 text-sm font-medium text-paper no-underline"
                  >
                    Open
                  </Link>
                  {open && item.assignedTo !== profile.userId ? (
                    <Button variant="secondary" disabled={busyId === item.id} onClick={() => void claim(item)}>
                      {busyId === item.id ? "Claiming…" : item.assignedName ? "Take over" : "Claim"}
                    </Button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
