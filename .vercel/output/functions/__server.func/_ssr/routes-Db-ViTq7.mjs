import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as ChevronRight } from "../_libs/lucide-react.mjs";
import { A as payoutSentence, C as meetingInflow, I as todayIso, L as totals, M as scheduledDates, R as useBooks, S as loanableCash, a as Money, b as loanAccount, c as ROLE_LABEL, d as Shell, g as cycleEnd, j as reservedWelfare, k as nextOpenDate, o as Notice, v as formatDay, w as memberName, y as formatMoney } from "./shell-Dr7Af7EU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Db-ViTq7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useToday() {
	const [today, setToday] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setToday(todayIso());
	}, []);
	return today;
}
function Home() {
	const books = useBooks();
	const today = useToday();
	const { rules } = books;
	const snap = totals(books);
	const loanable = loanableCash(books);
	const reserved = reservedWelfare(books);
	const dates = scheduledDates(rules);
	const held = new Set(books.meetings.map((meeting) => meeting.date));
	const recorded = dates.filter((date) => held.has(date)).length;
	const planned = dates.length;
	const progress = planned === 0 ? 0 : Math.min(100, Math.round(recorded / planned * 100));
	const open = nextOpenDate(rules, books.meetings);
	const end = cycleEnd(rules);
	const treasurer = books.members.find((member) => member.active && member.role === "treasurer");
	const openLoans = books.loans.map((loan) => ({
		loan,
		account: loanAccount(loan, books.repayments)
	})).filter((row) => row.account.balance > 0).sort((a, b) => b.account.balance - a.account.balance);
	const bars = [...books.meetings].sort((a, b) => a.date.localeCompare(b.date)).map((meeting) => ({
		date: meeting.date,
		amount: meetingInflow(books, meeting.id)
	}));
	const peak = Math.max(...bars.map((bar) => bar.amount), 1);
	const lastPayout = books.disbursements[0];
	let sittingLabel = "Next sitting";
	if (!open) sittingLabel = "Sittings complete";
	else if (today && open < today) sittingLabel = "Still to record";
	else if (today && open === today) sittingLabel = "Sitting today";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		title: rules.groupName.trim() || "Your circle",
		hideTitleOnMobile: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-3 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					recorded,
					" of ",
					planned || "—",
					" sittings"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Closes ", formatDay(end, "d MMM yyyy")] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 h-1.5 overflow-hidden rounded-full bg-line",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-full bg-forest",
					style: { width: `${progress}%` }
				})
			}),
			treasurer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-muted",
				children: [
					treasurer.name,
					", ",
					ROLE_LABEL[treasurer.role].toLowerCase(),
					", keeps this book."
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 overflow-hidden rounded-3xl border-t-4 border-t-clay bg-forest px-5 py-6 text-on-forest",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-on-forest/75",
						children: "Cash in the box"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-serif text-4xl leading-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							amount: snap.cash,
							currency: rules.currency
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-on-forest/75",
						children: snap.owed > 0 ? `${formatMoney(snap.owed, rules.currency)} is still owed to the circle` : "Every loan is cleared"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-3 grid grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-3xl border border-line bg-paper p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Shares bought"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-lg font-medium",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
								amount: snap.shareCapital,
								currency: rules.currency
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-3xl border border-line bg-paper p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: rules.socialPolicy === "welfare" ? "Welfare pot" : "Social to return"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-lg font-medium",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
								amount: rules.socialPolicy === "welfare" ? snap.social + books.carriedWelfare : snap.social,
								currency: rules.currency
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-3xl border border-line bg-paper p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Interest earned"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-lg font-medium text-forest",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
									amount: snap.interestEarned,
									currency: rules.currency
								})
							}),
							snap.penalties > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted",
								children: [
									"Plus ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										amount: snap.penalties,
										currency: rules.currency
									}),
									" in fines"
								]
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-3xl border border-line bg-paper p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Free to lend"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-lg font-medium",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
									amount: loanable,
									currency: rules.currency
								})
							}),
							reserved > 0 && loanable < snap.cash ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: "Welfare stays in the box"
							}) : null
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-3 rounded-3xl border border-line bg-paper p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: sittingLabel
				}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-serif text-2xl",
						children: formatDay(open, "EEEE, d MMM")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: recorded === 0 ? "No sitting has been recorded this cycle." : `${recorded} ${recorded === 1 ? "sitting is" : "sittings are"} already in the book.`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/meet",
						className: "mt-4 inline-flex min-h-12 items-center justify-center rounded-2xl bg-forest px-4 font-medium text-on-forest",
						children: "Record sitting"
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-serif text-2xl",
						children: "The cycle can close"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Every planned sitting is recorded."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/cycle",
						className: "mt-4 inline-flex min-h-12 items-center justify-center rounded-2xl bg-forest px-4 font-medium text-on-forest",
						children: "Review payout"
					})
				] })]
			}),
			openLoans.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl",
						children: "Open loans"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/loans",
						className: "text-sm font-medium text-forest",
						children: "All credit"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-2",
					children: openLoans.slice(0, 2).map(({ loan, account }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/loans",
						className: "flex items-center justify-between gap-3 rounded-3xl border border-line bg-paper px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate font-medium",
								children: memberName(books, loan.memberId)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm text-muted",
								children: loan.purpose
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "shrink-0 text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-medium text-clay-ink",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
									amount: account.balance,
									currency: rules.currency
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm text-muted",
								children: "still owed"
							})]
						})]
					}) }, loan.id))
				})]
			}) : null,
			bars.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: "Money in by sitting"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 rounded-3xl border border-line bg-paper p-4",
					role: "img",
					"aria-label": bars.map((bar) => `${formatDay(bar.date, "d MMM")} ${formatMoney(bar.amount, rules.currency)}`).join(", "),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-24 items-end gap-2",
						children: bars.map((bar) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-full flex-1 items-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full rounded-t-lg bg-forest",
								style: { height: `${Math.max(8, Math.round(bar.amount / peak * 100))}%` }
							})
						}, bar.date))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex gap-2",
						children: bars.map((bar) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex-1 text-center text-xs text-muted",
							children: formatDay(bar.date, "MMM")
						}, bar.date))
					})]
				})]
			}) : null,
			lastPayout ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted",
				children: [
					"Last cycle paid out ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
						amount: lastPayout.paidOut,
						currency: rules.currency
					}),
					" on",
					" ",
					formatDay(lastPayout.closedOn),
					"."
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/rules",
				className: "mt-4 flex items-center justify-between gap-3 rounded-3xl border border-line bg-paper px-4 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block font-medium",
					children: "How this circle runs"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block text-sm text-muted",
					children: payoutSentence(rules)
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-5 shrink-0 text-muted" })]
			}),
			snap.cash < 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: "The box is short. Record the missing cash before lending again." })
			}) : null
		]
	});
}
//#endregion
export { Home as component };
