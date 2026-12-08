import { o as __toESM } from "../_runtime.mjs";
import { a as require_react, i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { c as useRequestList, s as useReadyCampus } from "./router-DNIaE8bS.mjs";
import { a as PageTitle, m as TextField, r as Button, t as AppPage, v as cn } from "./shell-D50jaXDx.mjs";
import { t as RequestCard } from "./request-card-BEgYrEUw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/track-DLoxZN2H.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILTERS = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "open",
		label: "Open"
	},
	{
		id: "resolved",
		label: "Resolved"
	},
	{
		id: "rejected",
		label: "Rejected"
	}
];
function TrackPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppPage, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackBody, {}) });
}
function TrackBody() {
	const { profile } = useReadyCampus();
	const query = useRequestList();
	const [q, setQ] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("all");
	const mineOnly = profile.role === "requester";
	const shown = (0, import_react.useMemo)(() => {
		return (query.data ?? []).filter((item) => mineOnly ? item.mine : true).filter((item) => {
			if (filter === "open" && item.status !== "submitted" && item.status !== "in_progress") return false;
			if (filter === "resolved" && item.status !== "resolved") return false;
			if (filter === "rejected" && item.status !== "rejected") return false;
			return `${item.id} ${item.title} ${item.building} ${item.location} ${item.category} ${item.requesterName}`.toLowerCase().includes(q.trim().toLowerCase());
		});
	}, [
		query.data,
		filter,
		q,
		mineOnly
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			title: mineOnly ? "Your requests" : "All requests",
			children: mineOnly ? "Search by number, room, or words from the title." : "Every request you can see from this desk, including practice ones."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "block text-sm font-medium",
			htmlFor: "request-search",
			children: ["Search", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				id: "request-search",
				className: "mt-1.5",
				value: q,
				onChange: (event) => setQ(event.target.value),
				placeholder: "CSR number, room, or title"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 flex flex-wrap gap-2",
			role: "group",
			"aria-label": "Filter by status",
			children: FILTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": filter === item.id,
				onClick: () => setFilter(item.id),
				className: cn("press min-h-11 rounded-md px-3 text-sm font-medium", filter === item.id ? "bg-spruce text-paper" : "border border-line bg-card text-ink"),
				children: item.label
			}, item.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 text-sm tabular-nums text-muted",
			children: [shown.length, " shown"]
		}),
		query.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-28 rounded-xl bg-paper-2 motion-safe:animate-pulse" }) : query.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-4",
			onClick: () => void query.refetch(),
			children: "Try again"
		}) : shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 rounded-xl border border-line bg-card p-4 text-sm text-muted",
			children: query.data && query.data.length === 0 ? "No requests yet. Start with New request." : "Nothing matches that search."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 flex flex-col gap-3",
			children: shown.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestCard, { item }) }, item.id))
		})
	] });
}
//#endregion
export { TrackPage as component };
