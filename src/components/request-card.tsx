import { Link } from "@tanstack/react-router";
import { categoryMeta, formatWhen, type RequestItem } from "@/lib/campus";
import { Pill, PriorityPill, StatusPill, StatusTrack } from "@/components/ui";

export function RequestCard({ item }: { item: RequestItem }) {
  const category = categoryMeta(item.category);
  return (
    <Link
      to="/track/$id"
      params={{ id: item.id }}
      className="block rounded-xl border border-line bg-card p-4 text-ink no-underline hover:border-line-strong"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs tabular-nums text-muted">{item.id}</span>
        <StatusPill status={item.status} />
        <PriorityPill priority={item.priority} />
        {item.isSample ? <Pill tone="neutral">Practice</Pill> : null}
        {item.mine ? <Pill tone="active">Yours</Pill> : null}
      </div>
      <h2 className="mt-2 text-base font-medium break-words">{item.title}</h2>
      <p className="mt-1 text-sm text-muted">
        {category?.label ?? item.category} · {item.building}, {item.location}
      </p>
      <div className="mt-3">
        <StatusTrack status={item.status} />
      </div>
      <p className="mt-2 text-sm text-muted">{formatWhen(item.updatedAt)}</p>
    </Link>
  );
}
