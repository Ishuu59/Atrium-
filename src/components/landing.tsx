import { Link } from "@tanstack/react-router";
import { CATEGORIES, COLLEGE } from "@/lib/campus";
import { CategoryIcon } from "@/components/icons";
import { buttonClass, StatusPill, Wordmark } from "@/components/ui";

const EXAMPLES = [
  { id: "CSR-1844", title: "Outlet sparks in Elm 408", meta: "Electrical · Safety", status: "in_progress" as const },
  { id: "CSR-1841", title: "Projector will not power on", meta: "Alder Hall · Blocking", status: "submitted" as const },
  { id: "CSR-1845", title: "Coffee spill in the library atrium", meta: "Cleaning · Resolved", status: "resolved" as const },
];

const STEPS = [
  ["Tell us", "Pick the kind of problem, the building, and what is wrong. A photo helps."],
  ["Get a number", "The desk gives you a request id you can quote in class or at the office."],
  ["A crew takes it", "Facilities sends it to the right people. They move it to in progress."],
  ["Close the loop", "When it is resolved, you can say how the repair went."],
];

const DESKS = [
  ["Requester", "Anyone who needs something fixed. You see only your own requests."],
  ["Maintenance", "Claims a job, writes what they did, and marks it resolved or rejected."],
  ["Facilities admin", "Assigns the crew, watches what is late, and reads feedback."],
];

export function Landing() {
  return (
    <div className="min-h-dvh bg-paper text-ink">
      <div className="h-1 bg-spruce" />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-card focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
        <Wordmark />
        <Link to="/login" search={{ mode: "in" }} className={buttonClass("secondary")}>
          Sign in
        </Link>
      </header>
      <main id="main">
        <section className="sheet-grid border-b border-line">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 lg:grid-cols-2 lg:py-16">
            <div>
              <p className="text-sm font-medium text-spruce">{COLLEGE} · Service desk</p>
              <h1 className="mt-3 text-4xl text-ink md:text-5xl">Report it once. Follow it until it is fixed.</h1>
              <p className="mt-4 max-w-xl text-base text-muted">
                Atrium keeps classroom, lab, electrical, plumbing, cleaning, and network problems in one place.
                You get a request number. The right crew sees it. Every change is written down.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/login" search={{ mode: "up" }} className={buttonClass()}>
                  Create an account
                </Link>
                <a href="#path" className={buttonClass("secondary")}>
                  See how a request moves
                </a>
              </div>
            </div>
            <aside className="rounded-xl bg-spruce p-4 text-paper shadow-panel" aria-label="Example of the desk">
              <p className="text-sm text-foam">Today on the desk</p>
              <p className="mt-1 font-display text-2xl leading-tight">Open work, in plain language.</p>
              <ul className="mt-4 flex flex-col gap-3">
                {EXAMPLES.map((item) => (
                  <li key={item.id} className="rounded-md bg-paper p-3 text-ink">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs tabular-nums text-muted">{item.id}</span>
                      <StatusPill status={item.status} />
                    </div>
                    <p className="mt-1 text-sm font-medium">{item.title}</p>
                    <p className="text-sm text-muted">{item.meta}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-foam">Examples, not live requests.</p>
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12" aria-labelledby="kinds">
          <h2 id="kinds" className="font-display text-2xl text-ink">
            What you can report
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((item) => (
              <li key={item.id} className="rounded-xl border border-line bg-card p-4">
                <span className="grid h-11 w-11 place-items-center rounded-md bg-mist text-spruce">
                  <CategoryIcon id={item.id} />
                </span>
                <h3 className="mt-3 text-base font-medium">{item.label}</h3>
                <p className="mt-1 text-sm text-muted">{item.blurb}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="path" className="border-y border-line bg-card">
          <div className="mx-auto max-w-6xl px-5 py-12">
            <h2 className="font-display text-2xl">How a request moves</h2>
            <ol className="mt-5 grid gap-4 md:grid-cols-4">
              {STEPS.map(([title, body], index) => (
                <li key={title} className="rounded-xl border border-line bg-paper p-4">
                  <span className="grid h-11 w-11 place-items-center rounded-md bg-spruce font-display text-lg text-paper">
                    {index + 1}
                  </span>
                  <h3 className="mt-3 text-base font-medium">{title}</h3>
                  <p className="mt-1 text-sm text-muted">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12" aria-labelledby="desks">
          <h2 id="desks" className="font-display text-2xl">
            Three desks, one record
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            After you sign in, a desk switcher lets you sit at each role. That is how this prototype shows the
            whole path without a second account.
          </p>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {DESKS.map(([title, body]) => (
              <li key={title} className="rounded-xl border border-line bg-card p-4">
                <h3 className="text-base font-medium">{title}</h3>
                <p className="mt-1 text-sm text-muted">{body}</p>
              </li>
            ))}
          </ul>
          <Link to="/login" search={{ mode: "up" }} className={`${buttonClass()} mt-6`}>
            Open the desk
          </Link>
        </section>
      </main>
      <footer className="border-t border-line px-5 py-6 text-sm text-muted">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <p>Atrium · {COLLEGE} service desk</p>
          <p>Submitted, in progress, resolved, or rejected.</p>
        </div>
      </footer>
    </div>
  );
}
