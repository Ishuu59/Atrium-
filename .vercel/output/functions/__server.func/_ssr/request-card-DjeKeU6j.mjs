import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as formatWhen, l as categoryMeta } from "./campus-DMMDYreZ.mjs";
import { f as StatusPill, o as Pill, p as StatusTrack, s as PriorityPill } from "./shell-dsBKJyoF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/request-card-DjeKeU6j.js
var import_jsx_runtime = require_jsx_runtime();
function RequestCard({ item }) {
	const category = categoryMeta(item.category);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/track/$id",
		params: { id: item.id },
		className: "block rounded-xl border border-line bg-card p-4 text-ink no-underline hover:border-line-strong",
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
					}) : null,
					item.mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: "active",
						children: "Yours"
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
					category?.label ?? item.category,
					" · ",
					item.building,
					", ",
					item.location
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusTrack, { status: item.status })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: formatWhen(item.updatedAt)
			})
		]
	});
}
//#endregion
export { RequestCard as t };
