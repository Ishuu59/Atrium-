import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { BUILDINGS, CATEGORIES, CREW_FOR, PRIORITIES, isCategory, type PriorityId } from "@/lib/campus";
import { createRequest, findSimilar } from "@/lib/campus.functions";
import { compressImage } from "@/lib/image";
import type { SimilarItem } from "@/lib/campus";
import { CategoryIcon } from "@/components/icons";
import { AppPage } from "@/components/shell";
import { Button, Field, PageTitle, StatusPill, TextField, AreaField, SelectField } from "@/components/ui";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/new")({
  validateSearch: (search: Record<string, unknown>) => ({
    category: typeof search.category === "string" ? search.category : "",
  }),
  component: NewPage,
});

type Draft = {
  category: string;
  building: string;
  location: string;
  priority: string;
  title: string;
  description: string;
};

const EMPTY: Draft = {
  category: "",
  building: "",
  location: "",
  priority: "routine",
  title: "",
  description: "",
};

function NewPage() {
  return (
    <AppPage width="form">
      <NewForm />
    </AppPage>
  );
}

function NewForm() {
  const preset = Route.useSearch().category;
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [hydrated, setHydrated] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [imageError, setImageError] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [similar, setSimilar] = useState<SimilarItem[]>([]);

  useEffect(() => {
    let next = EMPTY;
    try {
      const raw = window.localStorage.getItem("atrium-draft");
      if (raw) {
        const saved = JSON.parse(raw) as Partial<Draft>;
        next = {
          category: typeof saved.category === "string" ? saved.category : "",
          building: typeof saved.building === "string" ? saved.building : "",
          location: typeof saved.location === "string" ? saved.location : "",
          priority: typeof saved.priority === "string" ? saved.priority : "routine",
          title: typeof saved.title === "string" ? saved.title : "",
          description: typeof saved.description === "string" ? saved.description : "",
        };
      }
    } catch {
      next = EMPTY;
    }
    if (isCategory(preset)) next = { ...next, category: preset };
    setDraft(next);
    setHydrated(true);
  }, [preset]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("atrium-draft", JSON.stringify(draft));
  }, [draft, hydrated]);

  useEffect(() => {
    if (!isCategory(draft.category) || !draft.building) {
      setSimilar([]);
      return;
    }
    const timer = window.setTimeout(() => {
      void findSimilar({ data: { category: draft.category, building: draft.building } }).then((res) => {
        if (res.ok) setSimilar(res.items);
      });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [draft.category, draft.building]);

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  async function onPhoto(file: File | undefined) {
    setImageError("");
    if (!file) return;
    try {
      const data = await compressImage(file);
      if (data.length > 200_000) {
        setImageError("That photo is still too large. Try another.");
        return;
      }
      setImage(data);
    } catch (err) {
      setImageError(err instanceof Error ? err.message : "Could not add that photo.");
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await createRequest({
        data: {
          ...draft,
          priority: draft.priority,
          imageData: image,
        },
      });
      if (!res.ok) {
        setError(res.error);
        setBusy(false);
        return;
      }
      window.localStorage.removeItem("atrium-draft");
      await queryClient.invalidateQueries();
      await navigate({ to: "/track/$id", params: { id: res.id } });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send the request.");
      setBusy(false);
    }
  }

  const crew = isCategory(draft.category) ? CREW_FOR[draft.category] : null;

  return (
    <form onSubmit={(event) => void onSubmit(event)} noValidate>
      <PageTitle eyebrow="New request" title="What needs attention?">
        You will get a request number as soon as this is sent. A draft of the words is kept on this device until then.
      </PageTitle>

      <fieldset className="border-0 p-0">
        <legend className="text-sm font-medium">
          Kind of problem <span className="text-danger" aria-hidden="true">*</span>
        </legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Kind of problem">
          {CATEGORIES.map((item) => {
            const on = draft.category === item.id;
            return (
              <label
                key={item.id}
                className={cn(
                  "flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border bg-card p-3",
                  on ? "border-spruce bg-mist" : "border-line",
                )}
              >
                <input
                  type="radio"
                  className="sr-only"
                  name="category"
                  value={item.id}
                  checked={on}
                  onChange={() => set("category", item.id)}
                />
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-card text-spruce">
                  <CategoryIcon id={item.id} />
                </span>
                <span>
                  <span className="block text-sm font-medium">{item.label}</span>
                  <span className="block text-sm text-muted">{item.blurb}</span>
                </span>
              </label>
            );
          })}
        </div>
        {crew ? <p className="mt-2 text-sm text-muted">Usually handled by {crew}.</p> : null}
      </fieldset>

      <div className="mt-5 grid gap-4">
        <Field label="Building" htmlFor="building" required>
          <SelectField
            id="building"
            value={draft.building}
            onChange={(event) => set("building", event.target.value)}
            required
          >
            <option value="">Choose a building</option>
            {BUILDINGS.map((building) => (
              <option key={building} value={building}>
                {building}
              </option>
            ))}
          </SelectField>
        </Field>
        <Field label="Room or spot" htmlFor="location" required hint="Room 214, loading dock, or third-floor hall.">
          <TextField
            id="location"
            value={draft.location}
            onChange={(event) => set("location", event.target.value)}
            autoComplete="off"
            maxLength={80}
            required
            aria-describedby="location-hint"
          />
        </Field>
      </div>

      {similar.length > 0 ? (
        <aside className="mt-4 rounded-xl border border-line bg-card p-4" aria-label="Already open nearby">
          <h2 className="text-sm font-medium">Already open in this building</h2>
          <p className="mt-1 text-sm text-muted">Send yours only if this is a different problem.</p>
          <ul className="mt-3 flex flex-col gap-2">
            {similar.map((item) => (
              <li key={item.id} className="text-sm">
                <span className="font-mono tabular-nums text-muted">{item.id}</span> {item.title}
                <span className="text-muted"> · {item.location} · </span>
                <StatusPill status={item.status} />
              </li>
            ))}
          </ul>
        </aside>
      ) : null}

      <fieldset className="mt-5 border-0 p-0">
        <legend className="text-sm font-medium">How urgent is it?</legend>
        <div className="mt-2 grid gap-2" role="radiogroup" aria-label="Urgency">
          {PRIORITIES.map((item) => {
            const on = draft.priority === item.id;
            return (
              <label
                key={item.id}
                className={cn(
                  "flex min-h-14 cursor-pointer flex-col justify-center rounded-xl border bg-card px-3 py-2",
                  on ? "border-spruce bg-mist" : "border-line",
                )}
              >
                <input
                  type="radio"
                  className="sr-only"
                  name="priority"
                  value={item.id}
                  checked={on}
                  onChange={() => set("priority", item.id as PriorityId)}
                />
                <span className="text-sm font-medium">{item.label}</span>
                <span className="text-sm text-muted">{item.hint}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4">
        <Field label="Short title" htmlFor="title" required hint="What a crew should see in a list.">
          <TextField
            id="title"
            value={draft.title}
            onChange={(event) => set("title", event.target.value)}
            maxLength={120}
            autoComplete="off"
            required
            aria-describedby="title-hint"
          />
        </Field>
        <Field label="What is wrong" htmlFor="description" required hint={`${draft.description.length}/2000`}>
          <AreaField
            id="description"
            value={draft.description}
            onChange={(event) => set("description", event.target.value)}
            maxLength={2000}
            autoComplete="off"
            required
            aria-describedby="description-hint"
          />
        </Field>
        <div>
          <p className="text-sm font-medium">Photo, optional</p>
          <label className="press mt-2 inline-flex min-h-11 items-center rounded-md border border-line bg-card px-4 text-sm font-medium">
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => void onPhoto(event.target.files?.[0])}
            />
            Add a photo
          </label>
          {imageError ? (
            <p className="mt-2 text-sm text-danger" role="alert">
              {imageError}
            </p>
          ) : null}
          {image ? (
            <div className="mt-3">
              <img src={image} alt="Preview of the photo you are attaching" className="max-h-56 w-full rounded-md border border-line object-contain" />
              <Button variant="ghost" className="mt-2 px-0" onClick={() => setImage(null)}>
                Remove photo
              </Button>
            </div>
          ) : null}
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-4 text-sm text-danger">
          {error}
        </p>
      ) : null}
      <Button type="submit" className="mt-5 w-full" disabled={busy}>
        {busy ? "Sending…" : "Send request"}
      </Button>
    </form>
  );
}
