import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Check, o as Plus, s as Minus } from "../_libs/lucide-react.mjs";
import { B as useSacco, F as sortMembers, M as scheduledDates, N as seedBooks, R as useBooks, _ as fieldClass, a as Money, c as ROLE_LABEL, d as Shell, k as nextOpenDate, n as Button, o as Notice, p as assessLine, t as Avatar, v as formatDay, z as useHydrated } from "./shell-Dr7Af7EU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/meet-Z6BjzKtc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function linesFor(books, date) {
	const meeting = books.meetings.find((item) => item.date === date);
	const lines = sortMembers(books.members).filter((member) => member.active).map((member) => {
		const existing = meeting ? books.contributions.find((c) => c.meetingId === meeting.id && c.memberId === member.id) : void 0;
		if (existing) return {
			memberId: member.id,
			shares: existing.shares,
			social: existing.socialAmount,
			absent: existing.absent
		};
		return {
			memberId: member.id,
			shares: books.rules.minShares,
			social: books.rules.socialAmount,
			absent: false
		};
	});
	return {
		note: meeting?.note ?? "",
		lines,
		meetingId: meeting?.id ?? null
	};
}
function boot() {
	const seed = seedBooks();
	const date = nextOpenDate(seed.rules, seed.meetings) ?? seed.rules.cycleStart;
	return {
		date,
		...linesFor(seed, date)
	};
}
function MeetPage() {
	const books = useBooks();
	const hydrated = useHydrated();
	const saveSitting = useSacco((state) => state.saveSitting);
	const removeSitting = useSacco((state) => state.removeSitting);
	const [date, setDate] = (0, import_react.useState)(() => boot().date);
	const [note, setNote] = (0, import_react.useState)(() => boot().note);
	const [lines, setLines] = (0, import_react.useState)(() => boot().lines);
	const [meetingId, setMeetingId] = (0, import_react.useState)(() => boot().meetingId);
	const [error, setError] = (0, import_react.useState)(null);
	const [saved, setSaved] = (0, import_react.useState)(false);
	const [picked, setPicked] = (0, import_react.useState)(false);
	const load = (nextDate, source) => {
		const next = linesFor(source, nextDate);
		setDate(nextDate);
		setNote(next.note);
		setLines(next.lines);
		setMeetingId(next.meetingId);
		setError(null);
		setSaved(false);
	};
	(0, import_react.useEffect)(() => {
		if (!hydrated || picked) return;
		const live = useSacco.getState();
		const next = nextOpenDate(live.rules, live.meetings) ?? live.rules.cycleStart;
		load(next, live);
	}, [hydrated, picked]);
	(0, import_react.useEffect)(() => {
		document.querySelector("[data-current-date]")?.scrollIntoView({
			inline: "center",
			block: "nearest"
		});
	}, [date]);
	const { rules } = books;
	const scheduled = scheduledDates(rules);
	const held = new Set(books.meetings.map((meeting) => meeting.date));
	const extra = books.meetings.map((meeting) => meeting.date).filter((item) => !scheduled.includes(item));
	const chips = [...scheduled, ...extra].sort();
	const assessed = lines.map((line) => ({
		line,
		...assessLine(rules, line)
	}));
	const inflow = assessed.reduce((sum, row) => sum + row.shareAmount + row.socialAmount + row.penaltyAmount, 0);
	const members = sortMembers(books.members);
	const update = (memberId, patch) => {
		setSaved(false);
		setLines((current) => current.map((line) => line.memberId === memberId ? {
			...line,
			...patch
		} : line));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		title: "This sitting",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Minimum ",
					rules.minShares,
					" ",
					rules.minShares === 1 ? "share" : "shares",
					" at",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
						amount: rules.shareUnit,
						currency: rules.currency
					}),
					rules.socialAmount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						", plus ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							amount: rules.socialAmount,
							currency: rules.currency
						}),
						" social"
					] }) : null,
					rules.penaltyAmount > 0 && (rules.penaltyOnAbsence || rules.penaltyOnShortfall) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						". A shortfall or absence is a ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							amount: rules.penaltyAmount,
							currency: rules.currency
						}),
						" fine"
					] }) : null,
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1",
				children: chips.map((chip) => {
					const selected = chip === date;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-current-date": selected ? "true" : void 0,
						onClick: () => {
							setPicked(true);
							load(chip, books);
						},
						className: selected ? "inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full bg-forest px-3 text-sm font-medium text-on-forest" : "inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border border-line bg-paper px-3 text-sm font-medium",
						children: [formatDay(chip, "d MMM"), held.has(chip) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" }) : null]
					}, chip);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1.5 block text-sm font-medium",
					children: "Date"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "date",
					className: fieldClass,
					value: date,
					onChange: (event) => {
						if (!event.target.value) return;
						setPicked(true);
						load(event.target.value, books);
					}
				})]
			}),
			lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: "Add a member before recording a sitting." })
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 overflow-hidden rounded-3xl border border-line bg-paper",
				children: assessed.map(({ line, shareAmount, socialAmount, penaltyAmount }) => {
					const member = members.find((item) => item.id === line.memberId);
					if (!member) return null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-b border-line px-4 py-4 last:border-b-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									name: member.name,
									id: member.id
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-medium",
										children: member.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: ROLE_LABEL[member.role]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: "Shares"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										amount: shareAmount,
										currency: rules.currency
									})
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "grid size-11 place-items-center rounded-full border border-line bg-cream",
											"aria-label": `Fewer shares for ${member.name}`,
											disabled: line.absent || line.shares <= 0,
											onClick: () => update(member.id, { shares: Math.max(0, line.shares - 1) }),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-6 text-center font-medium tabular-nums",
											children: line.absent ? 0 : line.shares
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "grid size-11 place-items-center rounded-full border border-line bg-cream",
											"aria-label": `More shares for ${member.name}`,
											disabled: line.absent || line.shares >= 50,
											onClick: () => update(member.id, { shares: line.shares + 1 }),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [rules.socialAmount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": !line.absent && line.social > 0,
									disabled: line.absent,
									onClick: () => update(member.id, { social: line.social > 0 ? 0 : rules.socialAmount }),
									className: !line.absent && line.social > 0 ? "min-h-11 rounded-full bg-moss px-3 text-sm font-medium text-forest" : "min-h-11 rounded-full border border-line px-3 text-sm font-medium text-muted",
									children: ["Social ", line.absent ? "—" : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										amount: socialAmount,
										currency: rules.currency
									})]
								}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": line.absent,
									onClick: () => update(member.id, { absent: !line.absent }),
									className: line.absent ? "min-h-11 rounded-full bg-clay-soft px-3 text-sm font-medium text-clay-ink" : "min-h-11 rounded-full border border-line px-3 text-sm font-medium",
									children: line.absent ? "Absent" : "Mark absent"
								})]
							}),
							penaltyAmount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-clay-ink",
								children: ["Fine ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
									amount: penaltyAmount,
									currency: rules.currency
								})]
							}) : null
						]
					}, member.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1.5 block text-sm font-medium",
					children: "Note"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "min-h-24 w-full rounded-xl border border-line bg-cream px-3 py-3 text-base outline-none",
					maxLength: 280,
					value: note,
					placeholder: "Anything the circle agreed",
					onChange: (event) => {
						setSaved(false);
						setNote(event.target.value);
					}
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				role: "alert",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: error })
			}) : null,
			saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, {
					tone: "moss",
					children: meetingId ? "Sitting updated." : "Sitting saved."
				})
			}) : null,
			meetingId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-4 min-h-11 text-sm font-medium text-clay-ink",
				onClick: () => {
					const result = removeSitting(meetingId);
					if (!result.ok) {
						setError(result.error);
						return;
					}
					load(date, useSacco.getState());
				},
				children: "Remove this sitting"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "above-nav sticky z-30 mt-4 flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "Comes into the box"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
						amount: inflow,
						currency: rules.currency
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: lines.length === 0,
					onClick: () => {
						const result = saveSitting({
							date,
							note,
							lines
						});
						if (!result.ok) {
							setError(result.error);
							setSaved(false);
							return;
						}
						setError(null);
						setSaved(true);
						const live = useSacco.getState();
						setMeetingId(live.meetings.find((meeting) => meeting.date === date)?.id ?? null);
					},
					children: meetingId ? "Update" : "Save sitting"
				})]
			})
		]
	});
}
//#endregion
export { MeetPage as component };
