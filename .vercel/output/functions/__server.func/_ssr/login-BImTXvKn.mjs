import { o as __toESM } from "../_runtime.mjs";
import { a as require_react, i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as signIn, t as authClient } from "./client-C_jFUIMx.mjs";
import { t as GROK_PROVIDERS } from "./server-C1G84q7z.mjs";
import { i as Route$5, o as useEntry } from "./router-DUX5sPAr.mjs";
import { c as RedirectToSignIn, h as Wordmark, m as TextField, r as Button, u as SkeletonApp } from "./shell-dsBKJyoF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-BImTXvKn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function friendly(message) {
	const text = message.toLowerCase();
	if (text.includes("already")) return "An account with that email already exists. Sign in instead.";
	if (text.includes("invalid") || text.includes("credential")) return "That email and password do not match.";
	if (text.includes("password")) return "Use at least 8 characters.";
	if (text.includes("origin")) return "Sign-in could not start from this page. Try again.";
	return message;
}
function LoginPage() {
	const entry = useEntry();
	const { mode } = Route$5.useSearch();
	if (entry === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonApp, {});
	if (entry === "in") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, { to: "/" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginForm, { initial: mode });
}
function LoginForm({ initial }) {
	const [mode, setMode] = (0, import_react.useState)(initial);
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function onSubmit(event) {
		event.preventDefault();
		setError("");
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			setError("Enter a valid email address.");
			return;
		}
		if (password.length < 8) {
			setError("Use at least 8 characters.");
			return;
		}
		if (mode === "up") {
			if (name.trim().length < 2) {
				setError("Add the name crews should see.");
				return;
			}
			if (password !== confirm) {
				setError("Those passwords do not match.");
				return;
			}
		}
		setBusy(true);
		try {
			const result = mode === "up" ? await authClient.signUp.email({
				email: email.trim(),
				password,
				name: name.trim(),
				callbackURL: "/"
			}) : await authClient.signIn.email({
				email: email.trim(),
				password,
				callbackURL: "/"
			});
			if (result.error) {
				setError(friendly(result.error.message ?? "Could not sign you in."));
				setBusy(false);
				return;
			}
			window.location.assign("/");
		} catch (err) {
			setError(friendly(err instanceof Error ? err.message : "Could not sign you in."));
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-dvh bg-paper px-5 py-8 text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "no-underline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-8 text-3xl",
					children: mode === "up" ? "Create your account" : "Sign in"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: mode === "up" ? "Use this account to report problems and follow them." : "Welcome back. Your requests stay with this account."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid grid-cols-2 gap-2 rounded-xl bg-paper-2 p-1",
					role: "tablist",
					"aria-label": "Account",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": mode === "in",
						className: `press min-h-11 rounded-md text-sm font-medium ${mode === "in" ? "bg-card text-ink" : "text-muted"}`,
						onClick: () => setMode("in"),
						children: "Sign in"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": mode === "up",
						className: `press min-h-11 rounded-md text-sm font-medium ${mode === "up" ? "bg-card text-ink" : "text-muted"}`,
						onClick: () => setMode("up"),
						children: "Create account"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-5 flex flex-col gap-3",
					onSubmit: (event) => void onSubmit(event),
					noValidate: true,
					children: [
						mode === "up" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm font-medium",
							children: ["Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								className: "mt-1.5",
								value: name,
								onChange: (event) => setName(event.target.value),
								autoComplete: "name",
								required: true
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm font-medium",
							children: ["Email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								className: "mt-1.5",
								type: "email",
								value: email,
								onChange: (event) => setEmail(event.target.value),
								autoComplete: "email",
								required: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm font-medium",
							children: ["Password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								className: "mt-1.5",
								type: "password",
								value: password,
								onChange: (event) => setPassword(event.target.value),
								autoComplete: mode === "up" ? "new-password" : "current-password",
								required: true,
								minLength: 8
							})]
						}),
						mode === "up" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm font-medium",
							children: ["Confirm password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								className: "mt-1.5",
								type: "password",
								value: confirm,
								onChange: (event) => setConfirm(event.target.value),
								autoComplete: "new-password",
								required: true
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "At least 8 characters."
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "text-sm text-danger",
							children: error
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: busy,
							children: busy ? "Please wait…" : mode === "up" ? "Create account" : "Sign in"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Or continue with"
					}), GROK_PROVIDERS.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "secondary",
						onClick: () => void signIn(provider.providerId, { callbackURL: "/" }),
						children: ["Continue with ", provider.label]
					}, provider.providerId))]
				})
			]
		})
	});
}
//#endregion
export { LoginPage as component };
