import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { d as FlaskConical, f as Droplets, o as Presentation, p as Brush, r as Wifi, t as Zap } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/icons-Dnb1d9RC.js
var import_jsx_runtime = require_jsx_runtime();
var ICONS = {
	classroom: Presentation,
	laboratory: FlaskConical,
	electrical: Zap,
	plumbing: Droplets,
	cleaning: Brush,
	internet: Wifi
};
function CategoryIcon({ id, className }) {
	const Icon = ICONS[id] ?? Presentation;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		className: className ?? "h-5 w-5",
		"aria-hidden": "true"
	});
}
//#endregion
export { CategoryIcon as t };
