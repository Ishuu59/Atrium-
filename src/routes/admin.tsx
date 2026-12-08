import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { categoryMeta, formatWhen } from "@/lib/campus";
import { getOverview } from "@/lib/campus.functions";
import { useReadyCampus } from "@/components/campus-context";
import { AppPage, WrongDesk } from "@/components/shell";
import { Button, PageTitle, Stat } from "@/components/ui";

export const Route = createFileRoute("/admin")({ component: AdminPage });

function AdminPage() {
  return (
    <AppPage width="wide">
      <AdminBody />
    </AppPage>
  );
}

function AdminBody() {
  const { profile } = useReadyCampus();
  if (profile.role !== "admin") {
    return (
      <WrongDesk
        need="admin"
        title="Campus overview is the admin desk"
        body="Switch desks to assign work, see what has been waiting, and read feedback."
      />
    );
  }
  return <Overview />;
}

function Overview() {
  const { profile } = useReadyCampus();
  const query = useQuery({
    queryKey: ["overview", profile.userId],
    queryFn: async () => {
      const res = await getOverview();
      if (!res.ok) throw new Error(res.error);
      return res.overview;
    },
  });

  if (query.isLoading) return <div className="h-40 rounded-xl bg-paper-2 motion-safe:animate-pulse" />;
  if (query.isError || !query.data) {
    return (
      <div>
        <h1 className="text-3xl">Campus overview</h1>
        <p className="mt-2 text-muted">Could not load the report.</p>
        <Button className="mt-4" onClick={() => void query.refetch()}>
          Try again
        </Button>
      </div>
    );
  }
  const data = query.data;
  const open = data.submitted + data.inProgress;
  const max = Math.max(1, ...data.byCategory.map((row) => row.n));

  return (
    <div>
      <PageTitle title="Campus overview">
        Open work, anything waiting on a crew, and what people said after a repair. Practice requests are included so the picture is not empty.
      </PageTitle>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Open" value={open} hint={`${data.submitted} submitted · ${data.inProgress} in progress`} />
        <Stat label="Needs a crew" value={data.unassigned.length} />
        <Stat label="Safety, still open" value={data.safetyOpen} />
        <Stat
          label="Feedback"
          value={data.feedbackAvg == null ? "—" : data.feedbackAvg.toFixed(1)}
          hint={data.feedbackCount === 1 ? "1 rating" : `${data.feedbackCount} ratings`}
        />
      </div>

      <section className="mt-8">
        <h2 className="font-display text-2xl">Needs a crew</h2>
        {data.unassigned.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Every open request has a crew.</p>
        ) : (
          <ul className="mt-3 flex flex-col gap-2">
            {data.unassigned.map((item) => (
              <li key={item.id}>
                <Link
                  to="/track/$id"
                  params={{ id: item.id }}
                  className="flex min-h-14 flex-col justify-center rounded-xl border border-line bg-card px-4 py-3 text-ink no-underline hover:border-line-strong"
                >
                  <span className="text-sm font-medium">
                    <span className="font-mono tabular-nums text-muted">{item.id}</span> {item.title}
                  </span>
                  <span className="text-sm text-muted">
                    Suggest {item.suggestedCrew} · {item.building} · {formatWhen(item.createdAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl">Open more than 3 days</h2>
        {data.aging.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Nothing has been waiting that long.</p>
        ) : (
          <ul className="mt-3 flex flex-col gap-2">
            {data.aging.map((item) => (
              <li key={item.id}>
                <Link
                  to="/track/$id"
                  params={{ id: item.id }}
                  className="block rounded-xl border border-line bg-card px-4 py-3 text-ink no-underline hover:border-line-strong"
                >
                  <span className="text-sm font-medium">
                    {item.id} · {item.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    Opened {formatWhen(item.createdAt)} · {item.building}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl">By kind of problem</h2>
          <ul className="mt-3 flex flex-col gap-3">
            {data.byCategory.map((row) => (
              <li key={row.category}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span>{categoryMeta(row.category)?.label ?? row.category}</span>
                  <span className="tabular-nums">{row.n}</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-paper-2" aria-hidden="true">
                  <div
                    className="h-2 rounded-full bg-spruce"
                    style={{ width: row.n === 0 ? "0%" : `${Math.max(8, Math.round((row.n / max) * 100))}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl">What people said</h2>
          <p className="mt-1 text-sm text-muted">
            {data.resolved} resolved · {data.rejected} rejected
          </p>
          {data.recentFeedback.length === 0 ? (
            <p className="mt-3 text-sm text-muted">No feedback yet.</p>
          ) : (
            <ul className="mt-3 flex flex-col gap-3">
              {data.recentFeedback.map((note) => (
                <li key={note.requestId} className="rounded-xl border border-line bg-card p-4">
                  <p className="text-sm font-medium">
                    {note.rating} out of 5 · {note.requestId}
                  </p>
                  <p className="mt-1 text-sm">{note.comment || "No written comment."}</p>
                  <p className="mt-1 text-sm text-muted">{note.title}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
