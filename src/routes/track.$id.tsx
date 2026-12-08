import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Star } from "lucide-react";
import { actOnRequest, getRequest } from "@/lib/campus.functions";
import {
  CREWS,
  categoryMeta,
  formatWhen,
  priorityMeta,
  statusMeta,
  type StatusId,
} from "@/lib/campus";
import { useReadyCampus } from "@/components/campus-context";
import { AppPage } from "@/components/shell";
import { Button, PageTitle, Pill, PriorityPill, SelectField, StatusPill, StatusTrack, AreaField } from "@/components/ui";

export const Route = createFileRoute("/track/$id")({ component: DetailPage });

function DetailPage() {
  return (
    <AppPage width="form">
      <Detail />
    </AppPage>
  );
}

function Detail() {
  const { id } = Route.useParams();
  const { profile } = useReadyCampus();
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["request", id, profile.role],
    queryFn: () => getRequest({ data: { id } }),
  });
  const [note, setNote] = useState("");
  const [statusNote, setStatusNote] = useState("");
  const [crew, setCrew] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState("");

  const request = query.data?.ok ? query.data.request : null;
  useEffect(() => {
    if (request) setCrew(request.assignedCrew || request.suggestedCrew);
  }, [request]);

  async function run(action: Parameters<typeof actOnRequest>[0]["data"]) {
    setBusy(true);
    setError("");
    try {
      const res = await actOnRequest({ data: action });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setNote("");
      setStatusNote("");
      setComment("");
      await queryClient.invalidateQueries();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update the request.");
    } finally {
      setBusy(false);
    }
  }

  if (query.isLoading) return <div className="h-40 rounded-xl bg-paper-2 motion-safe:animate-pulse" />;
  if (!query.data || !query.data.ok) {
    return (
      <div>
        <h1 className="text-3xl">Request unavailable</h1>
        <p className="mt-2 text-muted">{query.data && !query.data.ok ? query.data.error : "Could not load it."}</p>
        <Link to="/track" className="mt-4 inline-flex text-sm font-medium text-spruce underline underline-offset-4">
          Back to tracking
        </Link>
      </div>
    );
  }

  const item = query.data.request;
  const staff = profile.role === "staff" || profile.role === "admin";
  const category = categoryMeta(item.category);

  return (
    <article>
      <p className="text-sm">
        <Link to="/track" className="font-medium text-spruce underline underline-offset-4">
          All requests
        </Link>
        {staff ? (
          <>
            <span className="text-muted"> · </span>
            <Link to="/work" className="font-medium text-spruce underline underline-offset-4">
              Work queue
            </Link>
          </>
        ) : null}
      </p>
      <PageTitle eyebrow={`${category?.label ?? item.category} · ${item.building}`} title={item.title}>
        {item.location}. Opened {formatWhen(item.createdAt)}.
      </PageTitle>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="font-mono text-sm tabular-nums">{item.id}</span>
        <Button
          variant="secondary"
          onClick={() => {
            void navigator.clipboard.writeText(item.id).then(
              () => setCopied("Copied"),
              () => setCopied("Select the number to copy it"),
            );
          }}
        >
          Copy number
        </Button>
        <span className="text-sm text-muted" aria-live="polite">
          {copied}
        </span>
        <StatusPill status={item.status} />
        <PriorityPill priority={item.priority} />
        {item.isSample ? <Pill tone="neutral">Practice</Pill> : null}
      </div>
      <StatusTrack status={item.status} />
      <p className="mt-2 text-sm text-muted">{statusMeta(item.status).detail}</p>
      {item.status === "rejected" && item.rejectionReason ? (
        <p className="mt-3 rounded-md border border-line bg-card p-3 text-sm">
          <span className="font-medium text-danger">Why it was rejected. </span>
          {item.rejectionReason}
        </p>
      ) : null}

      <dl className="mt-5 grid gap-3 rounded-xl border border-line bg-card p-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted">Reported by</dt>
          <dd className="font-medium">{item.mine ? "You" : item.requesterName}</dd>
        </div>
        <div>
          <dt className="text-muted">Urgency</dt>
          <dd>{priorityMeta(item.priority).hint}</dd>
        </div>
        <div>
          <dt className="text-muted">Suggested crew</dt>
          <dd>{item.suggestedCrew}</dd>
        </div>
        <div>
          <dt className="text-muted">Assigned</dt>
          <dd>{item.assignedCrew ? `${item.assignedCrew}${item.assignedName ? ` · ${item.assignedName}` : ""}` : "Not assigned yet"}</dd>
        </div>
      </dl>

      <h2 className="mt-6 text-base font-medium">What is wrong</h2>
      <p className="mt-2 whitespace-pre-wrap break-words text-base">{item.description}</p>
      {item.imageData ? (
        <img
          src={item.imageData}
          alt={`Photo attached to ${item.title}`}
          className="mt-4 max-h-80 w-full rounded-md border border-line object-contain"
        />
      ) : null}

      <section className="no-print mt-6 rounded-xl border border-line bg-card p-4">
        <h2 className="text-base font-medium">Update this request</h2>
        {error ? (
          <p role="alert" className="mt-2 text-sm text-danger">
            {error}
          </p>
        ) : null}
        {(item.mine || staff) && (
          <form
            className="mt-3"
            onSubmit={(event) => {
              event.preventDefault();
              void run({ id: item.id, type: "note", body: note });
            }}
          >
            <label htmlFor="note" className="text-sm font-medium">
              Add a note
            </label>
            <AreaField id="note" className="mt-1.5 min-h-24" value={note} onChange={(event) => setNote(event.target.value)} maxLength={500} />
            <Button type="submit" variant="secondary" className="mt-2" disabled={busy}>
              Post note
            </Button>
          </form>
        )}
        {staff && (item.status === "submitted" || item.status === "in_progress") ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.assignedTo === profile.userId ? (
              <p className="text-sm text-muted">You have this one.</p>
            ) : (
              <Button disabled={busy} onClick={() => void run({ id: item.id, type: "claim" })}>
                {item.assignedName ? "Take over and start" : "Claim and start"}
              </Button>
            )}
          </div>
        ) : null}
        {profile.role === "admin" && item.status !== "resolved" && item.status !== "rejected" ? (
          <form
            className="mt-4"
            onSubmit={(event) => {
              event.preventDefault();
              void run({ id: item.id, type: "assign", crew });
            }}
          >
            <label htmlFor="crew" className="text-sm font-medium">
              Assign a crew
            </label>
            <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
              <SelectField id="crew" value={crew} onChange={(event) => setCrew(event.target.value)}>
                {CREWS.map((name) => (
                  <option key={name} value={name}>
                    {name}
                    {name === item.suggestedCrew ? " (suggested)" : ""}
                  </option>
                ))}
              </SelectField>
              <Button type="submit" disabled={busy}>
                Assign
              </Button>
            </div>
          </form>
        ) : null}
        {staff ? (
          <form
            className="mt-4"
            onSubmit={(event) => {
              event.preventDefault();
              const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
              const next = submitter?.value as StatusId | undefined;
              if (!next) return;
              void run({ id: item.id, type: "status", status: next, note: statusNote });
            }}
          >
            <label htmlFor="status-note" className="text-sm font-medium">
              What should the requester read?
            </label>
            <AreaField
              id="status-note"
              className="mt-1.5 min-h-24"
              value={statusNote}
              onChange={(event) => setStatusNote(event.target.value)}
              placeholder="Needed when you resolve or reject."
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {item.status === "submitted" ? (
                <Button type="submit" name="status" value="in_progress" disabled={busy}>
                  Start work
                </Button>
              ) : null}
              {item.status === "in_progress" || item.status === "submitted" ? (
                <Button type="submit" name="status" value="resolved" disabled={busy}>
                  Mark resolved
                </Button>
              ) : null}
              {item.status === "submitted" || item.status === "in_progress" ? (
                <Button type="submit" name="status" value="rejected" variant="danger" disabled={busy}>
                  Reject
                </Button>
              ) : null}
              {item.status === "resolved" || item.status === "rejected" ? (
                <Button type="submit" name="status" value="submitted" variant="secondary" disabled={busy}>
                  Reopen
                </Button>
              ) : null}
            </div>
          </form>
        ) : null}
        {item.mine && item.status === "resolved" && !query.data.feedback ? (
          <form
            className="mt-4 border-t border-line pt-4"
            onSubmit={(event) => {
              event.preventDefault();
              void run({ id: item.id, type: "feedback", rating, comment });
            }}
          >
            <h3 className="text-sm font-medium">How did the repair go?</h3>
            <div className="mt-2 flex gap-1" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((score) => (
                <button
                  key={score}
                  type="button"
                  role="radio"
                  aria-checked={rating === score}
                  aria-label={`${score} out of 5`}
                  className="press grid h-11 w-11 place-items-center rounded-md border border-line bg-paper"
                  onClick={() => setRating(score)}
                >
                  <Star className={score <= rating ? "h-4 w-4 fill-spruce text-spruce" : "h-4 w-4 text-line"} />
                </button>
              ))}
            </div>
            <p className="mt-1 text-sm text-muted" aria-live="polite">
              {rating ? `${rating} out of 5` : "Choose a rating"}
            </p>
            <label htmlFor="feedback" className="mt-2 block text-sm font-medium">
              Comment, optional
            </label>
            <AreaField id="feedback" className="mt-1.5 min-h-24" value={comment} onChange={(event) => setComment(event.target.value)} maxLength={500} />
            <Button type="submit" className="mt-2" disabled={busy || rating < 1}>
              Send feedback
            </Button>
          </form>
        ) : null}
        {query.data.feedback ? (
          <p className="mt-4 border-t border-line pt-4 text-sm">
            Rated {query.data.feedback.rating} out of 5.
            {query.data.feedback.comment ? ` ${query.data.feedback.comment}` : ""}
          </p>
        ) : null}
      </section>

      <section className="mt-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-medium">History</h2>
          <Button variant="ghost" className="no-print" onClick={() => window.print()}>
            Print
          </Button>
        </div>
        <ol className="mt-3 flex flex-col gap-3">
          {query.data.updates.map((update) => (
            <li key={update.id} className="rounded-md border border-line bg-card p-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-medium">
                  {update.kind === "assignment" ? "Assignment" : update.kind === "feedback" ? "Feedback" : update.kind === "note" ? "Note" : "Status"}
                </p>
                <time className="text-sm tabular-nums text-muted" dateTime={update.createdAt}>
                  {formatWhen(update.createdAt)}
                </time>
              </div>
              <p className="mt-1 text-sm break-words">{update.body}</p>
              <p className="mt-1 text-sm text-muted">{update.authorName}</p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
