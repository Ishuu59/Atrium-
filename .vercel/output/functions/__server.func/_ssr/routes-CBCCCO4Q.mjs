import { o as __toESM } from "../_runtime.mjs";
import { a as require_react, i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as formatWhen, g as roleMeta, n as CATEGORIES, r as COLLEGE } from "./campus-DMMDYreZ.mjs";
import { c as useRequestList, o as useEntry, s as useReadyCampus } from "./router-DUX5sPAr.mjs";
import { _ as buttonClass, a as PageTitle, d as Stat, f as StatusPill, h as Wordmark, r as Button, t as AppPage, u as SkeletonApp } from "./shell-dsBKJyoF.mjs";
import { t as CategoryIcon } from "./icons-Dnb1d9RC.mjs";
import { t as RequestCard } from "./request-card-DjeKeU6j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CBCCCO4Q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EXAMPLES = [
	{
		id: "CSR-1844",
		title: "Outlet sparks in Elm 408",
		meta: "Electrical · Safety",
		status: "in_progress"
	},
	{
		id: "CSR-1841",
		title: "Projector will not power on",
		meta: "Alder Hall · Blocking",
		status: "submitted"
	},
	{
		id: "CSR-1845",
		title: "Coffee spill in the library atrium",
		meta: "Cleaning · Resolved",
		status: "resolved"
	}
];
var STEPS = [
	["Tell us", "Pick the kind of problem, the building, and what is wrong. A photo helps."],
	["Get a number", "The desk gives you a request id you can quote in class or at the office."],
	["A crew takes it", "Facilities sends it to the right people. They move it to in progress."],
	["Close the loop", "When it is resolved, you can say how the repair went."]
];
var DESKS = [
	["Requester", "Anyone who needs something fixed. You see only your own requests."],
	["Maintenance", "Claims a job, writes what they did, and marks it resolved or rejected."],
	["Facilities admin", "Assigns the crew, watches what is late, and reads feedback."]
];
function Landing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1 bg-spruce" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-card focus:px-3 focus:py-2",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/login",
					search: { mode: "in" },
					className: buttonClass("secondary"),
					children: "Sign in"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "sheet-grid border-b border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 lg:grid-cols-2 lg:py-16",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-medium text-spruce",
									children: [COLLEGE, " · Service desk"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-3 text-4xl text-ink md:text-5xl",
									children: "Report it once. Follow it until it is fixed."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 max-w-xl text-base text-muted",
									children: "Atrium keeps classroom, lab, electrical, plumbing, cleaning, and network problems in one place. You get a request number. The right crew sees it. Every change is written down."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 flex flex-wrap gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/login",
										search: { mode: "up" },
										className: buttonClass(),
										children: "Create an account"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#path",
										className: buttonClass("secondary"),
										children: "See how a request moves"
									})]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
								className: "rounded-xl bg-spruce p-4 text-paper shadow-panel",
								"aria-label": "Example of the desk",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-foam",
										children: "Today on the desk"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-display text-2xl leading-tight",
										children: "Open work, in plain language."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-4 flex flex-col gap-3",
										children: EXAMPLES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "rounded-md bg-paper p-3 text-ink",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-xs tabular-nums text-muted",
														children: item.id
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: item.status })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 text-sm font-medium",
													children: item.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted",
													children: item.meta
												})
											]
										}, item.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-foam",
										children: "Examples, not live requests."
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-6xl px-5 py-12",
						"aria-labelledby": "kinds",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "kinds",
							className: "font-display text-2xl text-ink",
							children: "What you can report"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
							children: CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border border-line bg-card p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid h-11 w-11 place-items-center rounded-md bg-mist text-spruce",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, { id: item.id })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-3 text-base font-medium",
										children: item.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: item.blurb
									})
								]
							}, item.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "path",
						className: "border-y border-line bg-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-6xl px-5 py-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl",
								children: "How a request moves"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "mt-5 grid gap-4 md:grid-cols-4",
								children: STEPS.map(([title, body], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-xl border border-line bg-paper p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid h-11 w-11 place-items-center rounded-md bg-spruce font-display text-lg text-paper",
											children: index + 1
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-3 text-base font-medium",
											children: title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted",
											children: body
										})
									]
								}, title))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-6xl px-5 py-12",
						"aria-labelledby": "desks",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "desks",
								className: "font-display text-2xl",
								children: "Three desks, one record"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 max-w-2xl text-muted",
								children: "After you sign in, a desk switcher lets you sit at each role. That is how this prototype shows the whole path without a second account."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-5 grid gap-3 md:grid-cols-3",
								children: DESKS.map(([title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-xl border border-line bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-medium",
										children: title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: body
									})]
								}, title))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/login",
								search: { mode: "up" },
								className: `${buttonClass()} mt-6`,
								children: "Open the desk"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line px-5 py-6 text-sm text-muted",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Atrium · ",
						COLLEGE,
						" service desk"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Submitted, in progress, resolved, or rejected." })]
				})
			})
		]
	});
}
function greeting(name) {
	const hour = (/* @__PURE__ */ new Date()).getHours();
	return `${hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"}, ${name.split(" ")[0] || name}`;
}
function Coach() {
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setOpen(window.localStorage.getItem("atrium-coach") !== "off");
	}, []);
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "mb-6 rounded-xl border border-line bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl",
				children: "Walk the whole desk"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "mt-2 list-decimal space-y-1 pl-5 text-sm text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Report a problem while you are a requester." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Switch to Facilities admin and assign a crew." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Switch to Maintenance, mark it resolved, then come back and leave feedback." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				className: "mt-2 px-0",
				onClick: () => {
					window.localStorage.setItem("atrium-coach", "off");
					setOpen(false);
				},
				children: "Hide this"
			})
		]
	});
}
function NameEditor() {
	const { profile, rename, pending } = useReadyCampus();
	const [name, setName] = (0, import_react.useState)(profile.displayName);
	const [msg, setMsg] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => setName(profile.displayName), [profile.displayName]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
		className: "mb-6 rounded-xl border border-line bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
				className: "min-h-11 text-sm font-medium",
				children: "Your name on requests"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-3 flex flex-col gap-3 sm:flex-row sm:items-end",
				onSubmit: (event) => {
					event.preventDefault();
					rename(name).then((error) => {
						setMsg(error ?? "Name saved. New requests use it. Older ones keep the old name.");
					});
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block flex-1 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: name,
						onChange: (event) => setName(event.target.value),
						maxLength: 80,
						className: "h-11 w-full rounded-md border border-line bg-paper px-3",
						autoComplete: "name"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: pending,
					children: "Save name"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				"aria-live": "polite",
				children: msg
			})
		]
	});
}
function DeskHome() {
	const { profile } = useReadyCampus();
	const query = useRequestList();
	const items = query.data ?? [];
	const open = items.filter((item) => item.status === "submitted" || item.status === "in_progress");
	const unassigned = open.filter((item) => !item.assignedCrew);
	const safety = open.filter((item) => item.priority === "safety");
	const feedbackDue = items.filter((item) => item.mine && item.status === "resolved" && !item.hasFeedback);
	const role = roleMeta(profile.role);
	const spotlight = profile.role === "requester" ? items.filter((item) => item.mine).slice(0, 4) : profile.role === "admin" ? (unassigned.length ? unassigned : open).slice(0, 4) : open.slice(0, 4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coach, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			eyebrow: role.label,
			title: greeting(profile.displayName),
			children: profile.role === "requester" ? "Report a problem and follow it here. Switch desks if you want to see maintenance or the admin overview." : profile.role === "staff" ? "Claim a request, then write what you did and mark it resolved. The person who reported it sees each change." : "Assign a crew, watch anything older than three days, and read what people said after a repair."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NameEditor, {}),
		query.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-xl bg-paper-2 motion-safe:animate-pulse" }) : query.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-xl border border-line bg-card p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Could not load requests." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-3",
				onClick: () => void query.refetch(),
				children: "Try again"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Open",
					value: profile.role === "requester" ? items.filter((item) => item.mine && (item.status === "submitted" || item.status === "in_progress")).length : open.length
				}), profile.role === "requester" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Feedback due",
					value: feedbackDue.length,
					hint: "Resolved, not yet rated"
				}) : profile.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Needs a crew",
					value: unassigned.length
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Safety",
					value: safety.length,
					hint: "Still open"
				})]
			}),
			profile.role === "requester" && items.filter((item) => item.mine).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-medium",
					children: "Report a problem"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 grid gap-2 sm:grid-cols-2",
					children: CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/new",
						search: { category: item.id },
						className: "flex min-h-14 items-center gap-3 rounded-xl border border-line bg-card p-3 text-ink no-underline hover:border-line-strong",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-11 w-11 place-items-center rounded-md bg-mist text-spruce",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, { id: item.id })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium",
							children: item.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm text-muted",
							children: item.blurb
						})] })]
					}) }, item.id))
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-medium",
							children: profile.role === "requester" ? "Your requests" : profile.role === "admin" ? "Needs attention" : "Work queue"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: profile.role === "staff" ? "/work" : profile.role === "admin" ? "/admin" : "/track",
							className: "text-sm font-medium text-spruce underline decoration-line underline-offset-4",
							children: "See all"
						})]
					}),
					spotlight.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl border border-line bg-card p-4 text-sm text-muted",
						children: "Nothing is waiting."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-3",
						children: spotlight.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestCard, { item }) }, item.id))
					}),
					feedbackDue[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/track/$id",
							params: { id: feedbackDue[0].id },
							className: "font-medium text-spruce underline underline-offset-4",
							children: ["Leave feedback on ", feedbackDue[0].id]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: [" · resolved ", formatWhen(feedbackDue[0].updatedAt)]
						})]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/new",
					search: { category: "" },
					className: buttonClass(),
					children: "New request"
				}), profile.role !== "requester" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-md text-sm text-muted",
					children: "Practice requests are marked so you can try the queue before a real report arrives."
				}) : null]
			})
		] })
	] });
}
function Home() {
	const entry = useEntry();
	if (entry === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonApp, {});
	if (entry === "out") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landing, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppPage, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskHome, {}) });
}
//#endregion
export { Home as component };
