import { o as __toESM } from "../_runtime.mjs";
import { a as require_react, i as require_jsx_runtime, r as useQueryClient } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as priorityMeta, l as categoryMeta } from "./campus-CiXDmOGg.mjs";
import { c as useRequestList, l as actOnRequest, s as useReadyCampus } from "./router-DNIaE8bS.mjs";
import { a as PageTitle, f as StatusPill, g as WrongDesk, o as Pill, r as Button, s as PriorityPill, t as AppPage, v as cn } from "./shell-D50jaXDx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/work-BkjTpMhn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILTERS = [
	{
		id: "open",
		label: "Open"
	},
	{
		id: "unclaimed",
		label: "Unclaimed"
	},
	{
		id: "mine",
		label: "Mine"
	},
	{
		id: "resolved",
		label: "Resolved"
	}
];
function WorkPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppPage, {
		width: "wide",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkBody, {})
	});
}
function WorkBody() {
	const { profile } = useReadyCampus();
	if (profile.role === "requester") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WrongDesk, {
		need: "staff",
		title: "The work queue is the maintenance desk",
		body: "Switch desks to claim requests and update their status. Your own reports stay on My requests."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Queue, {});
}
function Queue() {
	const { profile } = useReadyCampus();
	const query = useRequestList();
	const queryClient = useQueryClient();
	const [filter, setFilter] = (0, import_react.useState)("open");
	const [busyId, setBusyId] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const items = query.data ?? [];
	const shown = (0, import_react.useMemo)(() => {
		return items.filter((item) => {
			if (filter === "open") return item.status === "submitted" || item.status === "in_progress";
			if (filter === "unclaimed") return (item.status === "submitted" || item.status === "in_progress") && !item.assignedTo;
			if (filter === "mine") return item.assignedTo === profile.userId;
			return item.status === "resolved";
		});
	}, [
		items,
		filter,
		profile.userId
	]);
	async function claim(item) {
		setBusyId(item.id);
		setError("");
		try {
			const res = await actOnRequest({ data: {
				id: item.id,
				type: "claim"
			} });
			if (!res.ok) setError(res.error);
			else await queryClient.invalidateQueries();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not claim that request.");
		} finally {
			setBusyId("");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			title: "Work queue",
			children: "Claim a request to put your name on it and start the work. Resolve or reject it from the request page, with a sentence the requester can read."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			role: "group",
			"aria-label": "Filter the queue",
			children: FILTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": filter === item.id,
				onClick: () => setFilter(item.id),
				className: cn("press min-h-11 rounded-md px-3 text-sm font-medium", filter === item.id ? "bg-spruce text-paper" : "border border-line bg-card"),
				children: item.label
			}, item.id))
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "alert",
			className: "mt-3 text-sm text-danger",
			children: error
		}) : null,
		query.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-28 rounded-xl bg-paper-2 motion-safe:animate-pulse" }) : query.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-4",
			onClick: () => void query.refetch(),
			children: "Try again"
		}) : shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 rounded-xl border border-line bg-card p-4 text-sm text-muted",
			children: "Nothing in this filter."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 grid gap-3 lg:grid-cols-2",
			children: shown.map((item) => {
				const open = item.status === "submitted" || item.status === "in_progress";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl border border-line bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs tabular-nums text-muted",
									children: item.id
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: item.status }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriorityPill, { priority: item.priority }),
								item.isSample ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: "neutral",
									children: "Practice"
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-base font-medium break-words",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								categoryMeta(item.category)?.label,
								" · ",
								item.building,
								", ",
								item.location
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								priorityMeta(item.priority).label,
								item.assignedName ? ` · With ${item.assignedName}` : " · Unclaimed",
								item.assignedCrew ? ` · ${item.assignedCrew}` : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/track/$id",
								params: { id: item.id },
								className: "press inline-flex min-h-11 items-center rounded-md bg-spruce px-4 text-sm font-medium text-paper no-underline",
								children: "Open"
							}), open && item.assignedTo !== profile.userId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								disabled: busyId === item.id,
								onClick: () => void claim(item),
								children: busyId === item.id ? "Claiming…" : item.assignedName ? "Take over" : "Claim"
							}) : null]
						})
					]
				}, item.id);
			})
		})
	] });
}
//#endregion
export { WorkPage as component };
