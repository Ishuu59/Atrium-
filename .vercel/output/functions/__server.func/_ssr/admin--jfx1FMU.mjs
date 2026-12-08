import { i as require_jsx_runtime, t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as formatWhen, l as categoryMeta } from "./campus-CiXDmOGg.mjs";
import { f as getOverview, s as useReadyCampus } from "./router-DNIaE8bS.mjs";
import { a as PageTitle, d as Stat, g as WrongDesk, r as Button, t as AppPage } from "./shell-D50jaXDx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin--jfx1FMU.js
var import_jsx_runtime = require_jsx_runtime();
function AdminPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppPage, {
		width: "wide",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminBody, {})
	});
}
function AdminBody() {
	const { profile } = useReadyCampus();
	if (profile.role !== "admin") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WrongDesk, {
		need: "admin",
		title: "Campus overview is the admin desk",
		body: "Switch desks to assign work, see what has been waiting, and read feedback."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overview, {});
}
function Overview() {
	const { profile } = useReadyCampus();
	const query = useQuery({
		queryKey: ["overview", profile.userId],
		queryFn: async () => {
			const res = await getOverview();
			if (!res.ok) throw new Error(res.error);
			return res.overview;
		}
	});
	if (query.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-40 rounded-xl bg-paper-2 motion-safe:animate-pulse" });
	if (query.isError || !query.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl",
			children: "Campus overview"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-muted",
			children: "Could not load the report."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-4",
			onClick: () => void query.refetch(),
			children: "Try again"
		})
	] });
	const data = query.data;
	const open = data.submitted + data.inProgress;
	const max = Math.max(1, ...data.byCategory.map((row) => row.n));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			title: "Campus overview",
			children: "Open work, anything waiting on a crew, and what people said after a repair. Practice requests are included so the picture is not empty."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Open",
					value: open,
					hint: `${data.submitted} submitted · ${data.inProgress} in progress`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Needs a crew",
					value: data.unassigned.length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Safety, still open",
					value: data.safetyOpen
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Feedback",
					value: data.feedbackAvg == null ? "—" : data.feedbackAvg.toFixed(1),
					hint: data.feedbackCount === 1 ? "1 rating" : `${data.feedbackCount} ratings`
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "Needs a crew"
			}), data.unassigned.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "Every open request has a crew."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-2",
				children: data.unassigned.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/track/$id",
					params: { id: item.id },
					className: "flex min-h-14 flex-col justify-center rounded-xl border border-line bg-card px-4 py-3 text-ink no-underline hover:border-line-strong",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm font-medium",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono tabular-nums text-muted",
								children: item.id
							}),
							" ",
							item.title
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-muted",
						children: [
							"Suggest ",
							item.suggestedCrew,
							" · ",
							item.building,
							" · ",
							formatWhen(item.createdAt)
						]
					})]
				}) }, item.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "Open more than 3 days"
			}), data.aging.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "Nothing has been waiting that long."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-2",
				children: data.aging.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/track/$id",
					params: { id: item.id },
					className: "block rounded-xl border border-line bg-card px-4 py-3 text-ink no-underline hover:border-line-strong",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm font-medium",
						children: [
							item.id,
							" · ",
							item.title
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 block text-sm text-muted",
						children: [
							"Opened ",
							formatWhen(item.createdAt),
							" · ",
							item.building
						]
					})]
				}) }, item.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8 grid gap-8 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "By kind of problem"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-3",
				children: data.byCategory.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: categoryMeta(row.category)?.label ?? row.category }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums",
						children: row.n
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 h-2 rounded-full bg-paper-2",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 rounded-full bg-spruce",
						style: { width: row.n === 0 ? "0%" : `${Math.max(8, Math.round(row.n / max * 100))}%` }
					})
				})] }, row.category))
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "What people said"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						data.resolved,
						" resolved · ",
						data.rejected,
						" rejected"
					]
				}),
				data.recentFeedback.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: "No feedback yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-3",
					children: data.recentFeedback.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-xl border border-line bg-card p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-medium",
								children: [
									note.rating,
									" out of 5 · ",
									note.requestId
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm",
								children: note.comment || "No written comment."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: note.title
							})
						]
					}, note.requestId))
				})
			] })]
		})
	] });
}
//#endregion
export { AdminPage as component };
