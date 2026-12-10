import { o as __toESM } from "../_runtime.mjs";
import { a as require_react, i as require_jsx_runtime, r as useQueryClient, t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as statusMeta, d as formatWhen, h as priorityMeta, i as CREWS, l as categoryMeta } from "./campus-DMMDYreZ.mjs";
import { a as Star } from "../_libs/lucide-react.mjs";
import { l as actOnRequest, n as Route$1, p as getRequest, s as useReadyCampus } from "./router-DUX5sPAr.mjs";
import { a as PageTitle, f as StatusPill, l as SelectField, n as AreaField, o as Pill, p as StatusTrack, r as Button, s as PriorityPill, t as AppPage } from "./shell-dsBKJyoF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/track._id-CmO548br.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DetailPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppPage, {
		width: "form",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {})
	});
}
function Detail() {
	const { id } = Route$1.useParams();
	const { profile } = useReadyCampus();
	const queryClient = useQueryClient();
	const query = useQuery({
		queryKey: [
			"request",
			id,
			profile.role
		],
		queryFn: () => getRequest({ data: { id } })
	});
	const [note, setNote] = (0, import_react.useState)("");
	const [statusNote, setStatusNote] = (0, import_react.useState)("");
	const [crew, setCrew] = (0, import_react.useState)("");
	const [rating, setRating] = (0, import_react.useState)(0);
	const [comment, setComment] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)("");
	const request = query.data?.ok ? query.data.request : null;
	(0, import_react.useEffect)(() => {
		if (request) setCrew(request.assignedCrew || request.suggestedCrew);
	}, [request]);
	async function run(action) {
		setBusy(true);
		setError("");
		try {
			const res = await actOnRequest({ data: action });
			if (!res.ok) {
				setError(res.error);
				return;
			}
			setNote("");
			setStatusNote("");
			setComment("");
			await queryClient.invalidateQueries();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not update the request.");
		} finally {
			setBusy(false);
		}
	}
	if (query.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-40 rounded-xl bg-paper-2 motion-safe:animate-pulse" });
	if (!query.data || !query.data.ok) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl",
			children: "Request unavailable"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-muted",
			children: query.data && !query.data.ok ? query.data.error : "Could not load it."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/track",
			className: "mt-4 inline-flex text-sm font-medium text-spruce underline underline-offset-4",
			children: "Back to tracking"
		})
	] });
	const item = query.data.request;
	const staff = profile.role === "staff" || profile.role === "admin";
	const category = categoryMeta(item.category);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/track",
				className: "font-medium text-spruce underline underline-offset-4",
				children: "All requests"
			}), staff ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: " · "
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/work",
				className: "font-medium text-spruce underline underline-offset-4",
				children: "Work queue"
			})] }) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageTitle, {
			eyebrow: `${category?.label ?? item.category} · ${item.building}`,
			title: item.title,
			children: [
				item.location,
				". Opened ",
				formatWhen(item.createdAt),
				"."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-sm tabular-nums",
					children: item.id
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					onClick: () => {
						navigator.clipboard.writeText(item.id).then(() => setCopied("Copied"), () => setCopied("Select the number to copy it"));
					},
					children: "Copy number"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-muted",
					"aria-live": "polite",
					children: copied
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: item.status }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriorityPill, { priority: item.priority }),
				item.isSample ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
					tone: "neutral",
					children: "Practice"
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusTrack, { status: item.status }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: statusMeta(item.status).detail
		}),
		item.status === "rejected" && item.rejectionReason ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 rounded-md border border-line bg-card p-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium text-danger",
				children: "Why it was rejected. "
			}), item.rejectionReason]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mt-5 grid gap-3 rounded-xl border border-line bg-card p-4 text-sm sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted",
					children: "Reported by"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "font-medium",
					children: item.mine ? "You" : item.requesterName
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted",
					children: "Urgency"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: priorityMeta(item.priority).hint })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted",
					children: "Suggested crew"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: item.suggestedCrew })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted",
					children: "Assigned"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: item.assignedCrew ? `${item.assignedCrew}${item.assignedName ? ` · ${item.assignedName}` : ""}` : "Not assigned yet" })] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-6 text-base font-medium",
			children: "What is wrong"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 whitespace-pre-wrap break-words text-base",
			children: item.description
		}),
		item.imageData ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: item.imageData,
			alt: `Photo attached to ${item.title}`,
			className: "mt-4 max-h-80 w-full rounded-md border border-line object-contain"
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "no-print mt-6 rounded-xl border border-line bg-card p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-medium",
					children: "Update this request"
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "mt-2 text-sm text-danger",
					children: error
				}) : null,
				(item.mine || staff) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-3",
					onSubmit: (event) => {
						event.preventDefault();
						run({
							id: item.id,
							type: "note",
							body: note
						});
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "note",
							className: "text-sm font-medium",
							children: "Add a note"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
							id: "note",
							className: "mt-1.5 min-h-24",
							value: note,
							onChange: (event) => setNote(event.target.value),
							maxLength: 500
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							variant: "secondary",
							className: "mt-2",
							disabled: busy,
							children: "Post note"
						})
					]
				}),
				staff && (item.status === "submitted" || item.status === "in_progress") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: item.assignedTo === profile.userId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "You have this one."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: busy,
						onClick: () => void run({
							id: item.id,
							type: "claim"
						}),
						children: item.assignedName ? "Take over and start" : "Claim and start"
					})
				}) : null,
				profile.role === "admin" && item.status !== "resolved" && item.status !== "rejected" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-4",
					onSubmit: (event) => {
						event.preventDefault();
						run({
							id: item.id,
							type: "assign",
							crew
						});
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "crew",
						className: "text-sm font-medium",
						children: "Assign a crew"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1.5 flex flex-col gap-2 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
							id: "crew",
							value: crew,
							onChange: (event) => setCrew(event.target.value),
							children: CREWS.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: name,
								children: [name, name === item.suggestedCrew ? " (suggested)" : ""]
							}, name))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: busy,
							children: "Assign"
						})]
					})]
				}) : null,
				staff ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-4",
					onSubmit: (event) => {
						event.preventDefault();
						const next = event.nativeEvent.submitter?.value;
						if (!next) return;
						run({
							id: item.id,
							type: "status",
							status: next,
							note: statusNote
						});
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "status-note",
							className: "text-sm font-medium",
							children: "What should the requester read?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
							id: "status-note",
							className: "mt-1.5 min-h-24",
							value: statusNote,
							onChange: (event) => setStatusNote(event.target.value),
							placeholder: "Needed when you resolve or reject."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap gap-2",
							children: [
								item.status === "submitted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									name: "status",
									value: "in_progress",
									disabled: busy,
									children: "Start work"
								}) : null,
								item.status === "in_progress" || item.status === "submitted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									name: "status",
									value: "resolved",
									disabled: busy,
									children: "Mark resolved"
								}) : null,
								item.status === "submitted" || item.status === "in_progress" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									name: "status",
									value: "rejected",
									variant: "danger",
									disabled: busy,
									children: "Reject"
								}) : null,
								item.status === "resolved" || item.status === "rejected" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									name: "status",
									value: "submitted",
									variant: "secondary",
									disabled: busy,
									children: "Reopen"
								}) : null
							]
						})
					]
				}) : null,
				item.mine && item.status === "resolved" && !query.data.feedback ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-4 border-t border-line pt-4",
					onSubmit: (event) => {
						event.preventDefault();
						run({
							id: item.id,
							type: "feedback",
							rating,
							comment
						});
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-medium",
							children: "How did the repair go?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 flex gap-1",
							role: "radiogroup",
							"aria-label": "Rating",
							children: [
								1,
								2,
								3,
								4,
								5
							].map((score) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "radio",
								"aria-checked": rating === score,
								"aria-label": `${score} out of 5`,
								className: "press grid h-11 w-11 place-items-center rounded-md border border-line bg-paper",
								onClick: () => setRating(score),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: score <= rating ? "h-4 w-4 fill-spruce text-spruce" : "h-4 w-4 text-line" })
							}, score))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							"aria-live": "polite",
							children: rating ? `${rating} out of 5` : "Choose a rating"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "feedback",
							className: "mt-2 block text-sm font-medium",
							children: "Comment, optional"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
							id: "feedback",
							className: "mt-1.5 min-h-24",
							value: comment,
							onChange: (event) => setComment(event.target.value),
							maxLength: 500
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "mt-2",
							disabled: busy || rating < 1,
							children: "Send feedback"
						})
					]
				}) : null,
				query.data.feedback ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 border-t border-line pt-4 text-sm",
					children: [
						"Rated ",
						query.data.feedback.rating,
						" out of 5.",
						query.data.feedback.comment ? ` ${query.data.feedback.comment}` : ""
					]
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-medium",
					children: "History"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					className: "no-print",
					onClick: () => window.print(),
					children: "Print"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-3 flex flex-col gap-3",
				children: query.data.updates.map((update) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-md border border-line bg-card p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-baseline justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: update.kind === "assignment" ? "Assignment" : update.kind === "feedback" ? "Feedback" : update.kind === "note" ? "Note" : "Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
								className: "text-sm tabular-nums text-muted",
								dateTime: update.createdAt,
								children: formatWhen(update.createdAt)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm break-words",
							children: update.body
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: update.authorName
						})
					]
				}, update.id))
			})]
		})
	] });
}
//#endregion
export { DetailPage as component };
