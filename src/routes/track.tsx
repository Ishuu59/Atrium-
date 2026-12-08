import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useReadyCampus, useRequestList } from "@/components/campus-context";
import { RequestCard } from "@/components/request-card";
import { AppPage } from "@/components/shell";
import { Button, PageTitle, TextField } from "@/components/ui";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/track")({ component: TrackPage });

const FILTERS = [
  { id: "all", label: "All" },
  { id: "open", label: "Open" },
  { id: "resolved", label: "Resolved" },
  { id: "rejected", label: "Rejected" },
] as const;

function TrackPage() {
  return (
    <AppPage>
      <TrackBody />
    </AppPage>
  );
}

function TrackBody() {
  const { profile } = useReadyCampus();
  const query = useRequestList();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const mineOnly = profile.role === "requester";
  const shown = useMemo(() => {
    const items = (query.data ?? []).filter((item) => (mineOnly ? item.mine : true));
    return items.filter((item) => {
      if (filter === "open" && item.status !== "submitted" && item.status !== "in_progress") return false;
      if (filter === "resolved" && item.status !== "resolved") return false;
      if (filter === "rejected" && item.status !== "rejected") return false;
      const blob = `${item.id} ${item.title} ${item.building} ${item.location} ${item.category} ${item.requesterName}`.toLowerCase();
      return blob.includes(q.trim().toLowerCase());
    });
  }, [query.data, filter, q, mineOnly]);

  return (
    <div>
      <PageTitle title={mineOnly ? "Your requests" : "All requests"}>
        {mineOnly
          ? "Search by number, room, or words from the title."
          : "Every request you can see from this desk, including practice ones."}
      </PageTitle>
      <label className="block text-sm font-medium" htmlFor="request-search">
        Search
        <TextField
          id="request-search"
          className="mt-1.5"
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="CSR number, room, or title"
        />
      </label>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
            className={cn(
              "press min-h-11 rounded-md px-3 text-sm font-medium",
              filter === item.id ? "bg-spruce text-paper" : "border border-line bg-card text-ink",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm tabular-nums text-muted">{shown.length} shown</p>
      {query.isLoading ? (
        <div className="mt-4 h-28 rounded-xl bg-paper-2 motion-safe:animate-pulse" />
      ) : query.isError ? (
        <Button className="mt-4" onClick={() => void query.refetch()}>
          Try again
        </Button>
      ) : shown.length === 0 ? (
        <p className="mt-4 rounded-xl border border-line bg-card p-4 text-sm text-muted">
          {query.data && query.data.length === 0
            ? "No requests yet. Start with New request."
            : "Nothing matches that search."}
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {shown.map((item) => (
            <li key={item.id}>
              <RequestCard item={item} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
