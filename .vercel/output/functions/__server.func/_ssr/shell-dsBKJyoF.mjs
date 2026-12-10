import { o as __toESM } from "../_runtime.mjs";
import { a as require_react, i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link, p as useRouterState, x as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as statusMeta, g as roleMeta, h as priorityMeta, s as ROLES } from "./campus-DMMDYreZ.mjs";
import { i as signOut } from "./client-C_jFUIMx.mjs";
import { a as hasGateSessionMarker } from "./server-C1G84q7z.mjs";
import { c as List, l as LayoutDashboard, n as Wrench, s as Plus, u as House } from "../_libs/lucide-react.mjs";
import { a as useCampus, m as useCurrentUser, o as useEntry, s as useReadyCampus } from "./router-DUX5sPAr.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-dsBKJyoF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
/**
* Auth state components — plain wrappers around `useCurrentUserState()`.
*
* With auth on, visitors are signed out until they authenticate — in the sandbox
* live preview too, which does real sign-in. The shared dev user appears only
* when auth is disabled (`VITE_AUTH_ENABLED=false`, the shipped default).
* While the session is still resolving, gates that care about signed-out state
* render nothing so there's no signed-out flash on hard reload.
*/
/** Where `RedirectToSignIn` sends signed-out visitors. Create this route. */
var SIGN_IN_PATH = "/login";
/**
* Client-side redirect to the sign-in route (TanStack `<Navigate>` — NOT a full
* `window.location` reload). A hard navigation re-bootstraps the SPA and re-runs
* session loading, which feels like a second "Loading…" on /login.
*
* Guard routes by waiting out `isPending` first (see `use-current-user`), then
* render this.
*/
function RedirectToSignIn({ to = SIGN_IN_PATH }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to });
}
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var variants = {
	primary: "bg-spruce text-paper hover:bg-spruce-2",
	secondary: "border border-line bg-card text-ink hover:border-line-strong",
	ghost: "text-ink hover:bg-paper-2",
	danger: "border border-line bg-danger-bg text-danger"
};
function buttonClass(variant = "primary", className) {
	return cn("press inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-center text-sm font-medium no-underline disabled:cursor-not-allowed disabled:opacity-50", variants[variant], className);
}
function Button({ variant = "primary", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: buttonClass(variant, className),
		...props
	});
}
function TextField({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		className: cn("h-11 w-full rounded-md border border-line bg-card px-3 text-base text-ink placeholder:text-faint", className),
		...props
	});
}
function AreaField({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("min-h-32 w-full rounded-md border border-line bg-card px-3 py-3 text-base text-ink placeholder:text-faint", className),
		...props
	});
}
function SelectField({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
		className: cn("h-11 w-full rounded-md border border-line bg-card px-3 text-base text-ink", className),
		...props
	});
}
function Field({ label, htmlFor, hint, error, required, children }) {
	const hintId = hint ? `${htmlFor}-hint` : void 0;
	const errorId = error ? `${htmlFor}-error` : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				htmlFor,
				className: "text-sm font-medium text-ink",
				children: [label, required ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-danger",
					"aria-hidden": "true",
					children: " *"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: " required"
				})] }) : null]
			}),
			children,
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: hintId,
				className: "text-sm text-muted",
				children: hint
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: errorId,
				className: "text-sm text-danger",
				role: "alert",
				children: error
			}) : null
		]
	});
}
function PageTitle({ eyebrow, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mb-6",
		children: [
			eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-1 text-sm font-medium text-spruce",
				children: eyebrow
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl text-ink md:text-4xl",
				children: title
			}),
			children ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 max-w-2xl text-base text-muted",
				children
			}) : null
		]
	});
}
function Wordmark({ light = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("grid h-9 w-9 place-items-center rounded-md font-display text-lg", light ? "bg-paper text-spruce" : "bg-spruce text-paper"),
			"aria-hidden": "true",
			children: "A"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("font-display text-xl", light ? "text-paper" : "text-ink"),
			children: "Atrium"
		})]
	});
}
function Pill({ tone, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex min-h-7 items-center rounded-sm px-2 text-xs font-medium", tone === "neutral" && "bg-paper-2 text-ink", tone === "active" && "bg-mist text-spruce", tone === "bad" && "bg-danger-bg text-danger", tone === "hot" && "bg-warn-bg text-warn"),
		children
	});
}
function StatusPill({ status }) {
	const meta = statusMeta(status);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		tone: status === "rejected" ? "bad" : status === "in_progress" || status === "resolved" ? "active" : "neutral",
		children: meta.label
	});
}
function PriorityPill({ priority }) {
	const meta = priorityMeta(priority);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		tone: priority === "safety" ? "bad" : priority === "blocking" ? "hot" : priority === "soon" ? "active" : "neutral",
		children: meta.label
	});
}
function StatusTrack({ status }) {
	if (status === "rejected") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-danger",
		children: "Rejected. This one will not be worked."
	});
	const steps = [
		"submitted",
		"in_progress",
		"resolved"
	];
	const index = steps.indexOf(status);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "flex gap-2",
		"aria-label": "Progress",
		children: steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			"aria-current": i === index ? "step" : void 0,
			className: cn("flex-1 border-t-2 pt-2 text-xs font-medium", i <= index ? "border-spruce text-ink" : "border-line text-muted"),
			children: statusMeta(step).label
		}, step))
	});
}
function Stat({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-line bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-display text-3xl tabular-nums text-ink",
				children: value
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: hint
			}) : null
		]
	});
}
var ICONS = {
	"/": House,
	"/new": Plus,
	"/track": List,
	"/work": Wrench,
	"/admin": LayoutDashboard
};
function itemsFor(role) {
	const items = [
		{
			to: "/",
			label: "Desk",
			desktop: "Desk"
		},
		{
			to: "/new",
			label: "New",
			desktop: "New request"
		},
		{
			to: "/track",
			label: "Track",
			desktop: "My requests"
		}
	];
	if (role === "staff" || role === "admin") items.push({
		to: "/work",
		label: "Queue",
		desktop: "Work queue"
	});
	if (role === "admin") items.push({
		to: "/admin",
		label: "Campus",
		desktop: "Campus overview"
	});
	return items;
}
function isOn(pathname, to) {
	if (to === "/") return pathname === "/";
	return pathname === to || pathname.startsWith(`${to}/`);
}
function SkeletonApp() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-paper px-5 py-6 text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-2xl",
				children: "Atrium"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "Opening the desk"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 h-8 max-w-sm rounded-md bg-paper-2 motion-safe:animate-pulse" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-3 h-24 max-w-xl rounded-xl bg-paper-2 motion-safe:animate-pulse" })
		]
	});
}
function FullError({ message, onRetry }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-dvh place-items-center bg-paper px-5 text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl",
					children: "Atrium"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-2xl",
					children: "The desk did not open"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted",
					children: message
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-4",
					onClick: onRetry,
					children: "Try again"
				})
			]
		})
	});
}
function DeskSelect() {
	const { profile, setRole, pending } = useReadyCampus();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex items-center gap-2 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted",
			children: "Desk"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			className: "h-11 rounded-md border border-line bg-card px-2 text-ink",
			value: profile.role,
			disabled: pending,
			"aria-label": "Your desk",
			onChange: (event) => void setRole(event.target.value),
			children: ROLES.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: role.id,
				children: role.label
			}, role.id))
		})]
	});
}
function Frame({ children, width }) {
	const { profile, setRole, pending, banner } = useReadyCampus();
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const items = itemsFor(profile.role);
	const max = width === "form" ? "max-w-xl" : width === "wide" ? "max-w-5xl" : "max-w-3xl";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-paper text-ink md:flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-card focus:px-3 focus:py-2",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "no-print sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-card md:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "no-underline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "Northline College"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "flex-1 overflow-y-auto px-3",
						"aria-label": "Primary",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "flex flex-col gap-1",
								children: items.map((item) => {
									const Icon = ICONS[item.to];
									const on = isOn(pathname, item.to);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: item.to,
										"aria-current": on ? "page" : void 0,
										className: cn("flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium no-underline", on ? "bg-spruce text-paper" : "text-ink hover:bg-paper-2"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										}), item.desktop]
									}) }, item.to);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
								className: "mt-6 border-0 p-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "px-3 text-sm font-medium text-muted",
									children: "Your desk"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 flex flex-col gap-1",
									children: ROLES.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": profile.role === role.id,
										disabled: pending,
										onClick: () => void setRole(role.id),
										className: cn("press rounded-md px-3 py-2 text-left disabled:opacity-50", profile.role === role.id ? "bg-mist" : "hover:bg-paper-2"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-sm font-medium",
											children: role.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-sm text-muted",
											children: role.hint
										})]
									}, role.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"aria-live": "polite",
								className: cn("px-3 pt-3 text-sm text-muted", !banner && "sr-only"),
								children: banner
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t border-line px-4 py-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "no-print sticky top-0 z-20 border-b border-line bg-card md:hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/",
									className: "no-underline",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskSelect, {})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 border-t border-line px-4 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: roleMeta(profile.role).label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"aria-live": "polite",
								className: cn("px-4 pb-2 text-sm text-muted", !banner && "sr-only"),
								children: banner
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						id: "main",
						className: "px-5 py-6 pb-28 md:px-10 md:py-10 md:pb-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("mx-auto w-full", max),
							children
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "no-print safe-b fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card md:hidden",
						"aria-label": "Primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "flex",
							children: items.map((item) => {
								const Icon = ICONS[item.to];
								const on = isOn(pathname, item.to);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "flex-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: item.to,
										"aria-current": on ? "page" : void 0,
										className: cn("flex min-h-14 flex-col items-center justify-center gap-1 border-t-2 text-xs font-medium no-underline", on ? "border-spruce text-ink" : "border-transparent text-muted"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										}), item.label]
									})
								}, item.to);
							})
						})
					})
				]
			})
		]
	});
}
function AppPage({ children, width = "desk" }) {
	const entry = useEntry();
	const campus = useCampus();
	if (entry === "loading" || campus.state === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonApp, {});
	if (entry === "out" || campus.state === "signed_out") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	if (campus.state === "error") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FullError, {
		message: campus.message,
		onRetry: campus.retry
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
		width,
		children
	});
}
function WrongDesk({ need, title, body }) {
	const { setRole, pending } = useReadyCampus();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-xl text-muted",
			children: body
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			className: "mt-5",
			disabled: pending,
			onClick: () => void setRole(need),
			children: ["Switch to ", roleMeta(need).label]
		})
	] });
}
//#endregion
export { buttonClass as _, PageTitle as a, RedirectToSignIn as c, Stat as d, StatusPill as f, WrongDesk as g, Wordmark as h, Field as i, SelectField as l, TextField as m, AreaField as n, Pill as o, StatusTrack as p, Button as r, PriorityPill as s, AppPage as t, SkeletonApp as u, cn as v };
