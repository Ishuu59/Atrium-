import { o as __toESM } from "../_runtime.mjs";
import { a as require_react, i as require_jsx_runtime, r as useQueryClient } from "../_libs/react+tanstack__react-query.mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as CREW_FOR, m as isCategory, n as CATEGORIES, o as PRIORITIES, t as BUILDINGS } from "./campus-DMMDYreZ.mjs";
import { d as findSimilar, r as Route$4, u as createRequest } from "./router-DUX5sPAr.mjs";
import { a as PageTitle, f as StatusPill, i as Field, l as SelectField, m as TextField, n as AreaField, r as Button, t as AppPage, v as cn } from "./shell-dsBKJyoF.mjs";
import { t as CategoryIcon } from "./icons-Dnb1d9RC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/new-CmO-bXPp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Shrink a photo to a small JPEG data URL before it is stored. */
function compressImage(file) {
	if (file.size > 8e6) return Promise.reject(/* @__PURE__ */ new Error("Choose a photo under 8 MB."));
	return new Promise((resolve, reject) => {
		const url = URL.createObjectURL(file);
		const img = new Image();
		img.onload = () => {
			URL.revokeObjectURL(url);
			const data = render(img, 1280, .72);
			resolve(data.length > 2e5 ? render(img, 960, .55) : data);
		};
		img.onerror = () => {
			URL.revokeObjectURL(url);
			reject(/* @__PURE__ */ new Error("That photo could not be read. Try a JPG or PNG."));
		};
		img.src = url;
	});
}
function render(img, maxEdge, quality) {
	const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(1, Math.round(img.width * scale));
	canvas.height = Math.max(1, Math.round(img.height * scale));
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("This browser could not prepare the photo.");
	ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
	return canvas.toDataURL("image/jpeg", quality);
}
var EMPTY = {
	category: "",
	building: "",
	location: "",
	priority: "routine",
	title: "",
	description: ""
};
function NewPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppPage, {
		width: "form",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewForm, {})
	});
}
function NewForm() {
	const preset = Route$4.useSearch().category;
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const [draft, setDraft] = (0, import_react.useState)(EMPTY);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [image, setImage] = (0, import_react.useState)(null);
	const [imageError, setImageError] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [similar, setSimilar] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		let next = EMPTY;
		try {
			const raw = window.localStorage.getItem("atrium-draft");
			if (raw) {
				const saved = JSON.parse(raw);
				next = {
					category: typeof saved.category === "string" ? saved.category : "",
					building: typeof saved.building === "string" ? saved.building : "",
					location: typeof saved.location === "string" ? saved.location : "",
					priority: typeof saved.priority === "string" ? saved.priority : "routine",
					title: typeof saved.title === "string" ? saved.title : "",
					description: typeof saved.description === "string" ? saved.description : ""
				};
			}
		} catch {
			next = EMPTY;
		}
		if (isCategory(preset)) next = {
			...next,
			category: preset
		};
		setDraft(next);
		setHydrated(true);
	}, [preset]);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		window.localStorage.setItem("atrium-draft", JSON.stringify(draft));
	}, [draft, hydrated]);
	(0, import_react.useEffect)(() => {
		if (!isCategory(draft.category) || !draft.building) {
			setSimilar([]);
			return;
		}
		const timer = window.setTimeout(() => {
			findSimilar({ data: {
				category: draft.category,
				building: draft.building
			} }).then((res) => {
				if (res.ok) setSimilar(res.items);
			});
		}, 300);
		return () => window.clearTimeout(timer);
	}, [draft.category, draft.building]);
	function set(key, value) {
		setDraft((current) => ({
			...current,
			[key]: value
		}));
	}
	async function onPhoto(file) {
		setImageError("");
		if (!file) return;
		try {
			const data = await compressImage(file);
			if (data.length > 2e5) {
				setImageError("That photo is still too large. Try another.");
				return;
			}
			setImage(data);
		} catch (err) {
			setImageError(err instanceof Error ? err.message : "Could not add that photo.");
		}
	}
	async function onSubmit(event) {
		event.preventDefault();
		setError("");
		setBusy(true);
		try {
			const res = await createRequest({ data: {
				...draft,
				priority: draft.priority,
				imageData: image
			} });
			if (!res.ok) {
				setError(res.error);
				setBusy(false);
				return;
			}
			window.localStorage.removeItem("atrium-draft");
			await queryClient.invalidateQueries();
			await navigate({
				to: "/track/$id",
				params: { id: res.id }
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not send the request.");
			setBusy(false);
		}
	}
	const crew = isCategory(draft.category) ? CREW_FOR[draft.category] : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (event) => void onSubmit(event),
		noValidate: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
				eyebrow: "New request",
				title: "What needs attention?",
				children: "You will get a request number as soon as this is sent. A draft of the words is kept on this device until then."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "border-0 p-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
						className: "text-sm font-medium",
						children: ["Kind of problem ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-danger",
							"aria-hidden": "true",
							children: "*"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 grid gap-2 sm:grid-cols-2",
						role: "radiogroup",
						"aria-label": "Kind of problem",
						children: CATEGORIES.map((item) => {
							const on = draft.category === item.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: cn("flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border bg-card p-3", on ? "border-spruce bg-mist" : "border-line"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "radio",
										className: "sr-only",
										name: "category",
										value: item.id,
										checked: on,
										onChange: () => set("category", item.id)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid h-11 w-11 shrink-0 place-items-center rounded-md bg-card text-spruce",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, { id: item.id })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm font-medium",
										children: item.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm text-muted",
										children: item.blurb
									})] })
								]
							}, item.id);
						})
					}),
					crew ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							"Usually handled by ",
							crew,
							"."
						]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Building",
					htmlFor: "building",
					required: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectField, {
						id: "building",
						value: draft.building,
						onChange: (event) => set("building", event.target.value),
						required: true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Choose a building"
						}), BUILDINGS.map((building) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: building,
							children: building
						}, building))]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Room or spot",
					htmlFor: "location",
					required: true,
					hint: "Room 214, loading dock, or third-floor hall.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						id: "location",
						value: draft.location,
						onChange: (event) => set("location", event.target.value),
						autoComplete: "off",
						maxLength: 80,
						required: true,
						"aria-describedby": "location-hint"
					})
				})]
			}),
			similar.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "mt-4 rounded-xl border border-line bg-card p-4",
				"aria-label": "Already open nearby",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: "Already open in this building"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Send yours only if this is a different problem."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 flex flex-col gap-2",
						children: similar.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono tabular-nums text-muted",
									children: item.id
								}),
								" ",
								item.title,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted",
									children: [
										" · ",
										item.location,
										" · "
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: item.status })
							]
						}, item.id))
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "mt-5 border-0 p-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm font-medium",
					children: "How urgent is it?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid gap-2",
					role: "radiogroup",
					"aria-label": "Urgency",
					children: PRIORITIES.map((item) => {
						const on = draft.priority === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: cn("flex min-h-14 cursor-pointer flex-col justify-center rounded-xl border bg-card px-3 py-2", on ? "border-spruce bg-mist" : "border-line"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "radio",
									className: "sr-only",
									name: "priority",
									value: item.id,
									checked: on,
									onChange: () => set("priority", item.id)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium",
									children: item.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted",
									children: item.hint
								})
							]
						}, item.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Short title",
						htmlFor: "title",
						required: true,
						hint: "What a crew should see in a list.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							id: "title",
							value: draft.title,
							onChange: (event) => set("title", event.target.value),
							maxLength: 120,
							autoComplete: "off",
							required: true,
							"aria-describedby": "title-hint"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "What is wrong",
						htmlFor: "description",
						required: true,
						hint: `${draft.description.length}/2000`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
							id: "description",
							value: draft.description,
							onChange: (event) => set("description", event.target.value),
							maxLength: 2e3,
							autoComplete: "off",
							required: true,
							"aria-describedby": "description-hint"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium",
							children: "Photo, optional"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "press mt-2 inline-flex min-h-11 items-center rounded-md border border-line bg-card px-4 text-sm font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "file",
								accept: "image/*",
								className: "sr-only",
								onChange: (event) => void onPhoto(event.target.files?.[0])
							}), "Add a photo"]
						}),
						imageError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-danger",
							role: "alert",
							children: imageError
						}) : null,
						image ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: image,
								alt: "Preview of the photo you are attaching",
								className: "max-h-56 w-full rounded-md border border-line object-contain"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								className: "mt-2 px-0",
								onClick: () => setImage(null),
								children: "Remove photo"
							})]
						}) : null
					] })
				]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-4 text-sm text-danger",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				className: "mt-5 w-full",
				disabled: busy,
				children: busy ? "Sending…" : "Send request"
			})
		]
	});
}
//#endregion
export { NewPage as component };
