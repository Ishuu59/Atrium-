import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { priorityMeta, statusMeta, type PriorityId, type StatusId } from "@/lib/campus";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const variants: Record<Variant, string> = {
  primary: "bg-spruce text-paper hover:bg-spruce-2",
  secondary: "border border-line bg-card text-ink hover:border-line-strong",
  ghost: "text-ink hover:bg-paper-2",
  danger: "border border-line bg-danger-bg text-danger",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(
    "press inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-center text-sm font-medium no-underline disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    className,
  );
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}

export function TextField({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-md border border-line bg-card px-3 text-base text-ink placeholder:text-faint",
        className,
      )}
      {...props}
    />
  );
}

export function AreaField({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-32 w-full rounded-md border border-line bg-card px-3 py-3 text-base text-ink placeholder:text-faint",
        className,
      )}
      {...props}
    />
  );
}

export function SelectField({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-md border border-line bg-card px-3 text-base text-ink",
        className,
      )}
      {...props}
    />
  );
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  const hintId = hint ? `${htmlFor}-hint` : undefined;
  const errorId = error ? `${htmlFor}-error` : undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
        {required ? (
          <>
            <span className="text-danger" aria-hidden="true"> *</span>
            <span className="sr-only"> required</span>
          </>
        ) : null}
      </label>
      {children}
      {hint ? (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function PageTitle({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-6">
      {eyebrow ? <p className="mb-1 text-sm font-medium text-spruce">{eyebrow}</p> : null}
      <h1 className="text-3xl text-ink md:text-4xl">{title}</h1>
      {children ? <div className="mt-2 max-w-2xl text-base text-muted">{children}</div> : null}
    </header>
  );
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={cn(
          "grid h-9 w-9 place-items-center rounded-md font-display text-lg",
          light ? "bg-paper text-spruce" : "bg-spruce text-paper",
        )}
        aria-hidden="true"
      >
        A
      </span>
      <span className={cn("font-display text-xl", light ? "text-paper" : "text-ink")}>Atrium</span>
    </span>
  );
}

export function Pill({
  tone,
  children,
}: {
  tone: "neutral" | "active" | "bad" | "hot";
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-sm px-2 text-xs font-medium",
        tone === "neutral" && "bg-paper-2 text-ink",
        tone === "active" && "bg-mist text-spruce",
        tone === "bad" && "bg-danger-bg text-danger",
        tone === "hot" && "bg-warn-bg text-warn",
      )}
    >
      {children}
    </span>
  );
}

export function StatusPill({ status }: { status: StatusId }) {
  const meta = statusMeta(status);
  const tone = status === "rejected" ? "bad" : status === "in_progress" || status === "resolved" ? "active" : "neutral";
  return <Pill tone={tone}>{meta.label}</Pill>;
}

export function PriorityPill({ priority }: { priority: PriorityId }) {
  const meta = priorityMeta(priority);
  const tone = priority === "safety" ? "bad" : priority === "blocking" ? "hot" : priority === "soon" ? "active" : "neutral";
  return <Pill tone={tone}>{meta.label}</Pill>;
}

export function StatusTrack({ status }: { status: StatusId }) {
  if (status === "rejected") {
    return <p className="text-sm text-danger">Rejected. This one will not be worked.</p>;
  }
  const steps: StatusId[] = ["submitted", "in_progress", "resolved"];
  const index = steps.indexOf(status);
  return (
    <ol className="flex gap-2" aria-label="Progress">
      {steps.map((step, i) => (
        <li
          key={step}
          aria-current={i === index ? "step" : undefined}
          className={cn(
            "flex-1 border-t-2 pt-2 text-xs font-medium",
            i <= index ? "border-spruce text-ink" : "border-line text-muted",
          )}
        >
          {statusMeta(step).label}
        </li>
      ))}
    </ol>
  );
}

export function Stat({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="rounded-xl border border-line bg-card p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 font-display text-3xl tabular-nums text-ink">{value}</p>
      {hint ? <p className="mt-1 text-sm text-muted">{hint}</p> : null}
    </div>
  );
}

export function TextLink({
  to,
  children,
  params,
}: {
  to: string;
  children: ReactNode;
  params?: Record<string, string>;
}) {
  return (
    <Link
      to={to}
      params={params}
      className="text-sm font-medium text-spruce underline decoration-line underline-offset-4"
    >
      {children}
    </Link>
  );
}
