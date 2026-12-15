import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as payoutSentence, B as useSacco, L as totals, P as settlement, R as useBooks, T as memberOwed, a as Money, d as Shell, m as closeBlockers, n as Button, o as Notice, u as Sheet, v as formatDay, w as memberName, y as formatMoney } from "./shell-Dr7Af7EU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cycle-CQOSM1KL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CyclePage() {
	const books = useBooks();
	const closeCycle = useSacco((state) => state.closeCycle);
	const { rules } = books;
	const settled = settlement(books);
	const snap = totals(books);
	const blockers = closeBlockers(books);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [receipt, setReceipt] = (0, import_react.useState)(null);
	const ready = blockers.length === 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		title: "Payout",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-muted",
				children: payoutSentence(rules)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted",
				children: [
					"Figures use interest already collected",
					settled.interestPool > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						" ",
						"— ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							amount: settled.interestPool,
							currency: rules.currency
						}),
						" in the pool"
					] }) : null,
					". A later repayment can still add interest."
				]
			}),
			blockers.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-col gap-2",
				children: blockers.map((blocker) => blocker.kind === "loan" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Notice, { children: [
					memberName(books, blocker.memberId),
					" still owes",
					" ",
					formatMoney(blocker.balance, rules.currency),
					" on ",
					blocker.purpose,
					".",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/loans",
						className: "font-medium underline",
						children: "Receive the payment"
					}),
					" ",
					"before the circle can pay out."
				] }, blocker.loanId) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: "Record a sitting before closing the cycle. There is nothing to pay out." }, "empty"))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, {
					tone: "moss",
					children: "Loans are clear. The circle can disburse this cycle."
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4",
				children: settled.lines.map((line) => {
					const owed = memberOwed(books, line.memberId);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-b border-line py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-medium",
									children: line.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										amount: line.total,
										currency: rules.currency
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted",
								children: [
									"Shares ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										amount: line.shares,
										currency: rules.currency
									}),
									" · ",
									"Social ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										amount: line.social,
										currency: rules.currency
									}),
									" · ",
									"Pool ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										amount: line.interest,
										currency: rules.currency
									})
								]
							}),
							owed > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-clay-ink",
								children: ["Owes ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
									amount: owed,
									currency: rules.currency
								})]
							}) : null
						]
					}, line.memberId);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: "Leaves the box"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-serif text-3xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
						amount: settled.paidOut,
						currency: rules.currency
					})
				})]
			}),
			settled.retained > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
					amount: settled.retained,
					currency: rules.currency
				}), " stays behind as welfare."]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Nothing is held back. Social contributions are returned with the shares."
			}),
			snap.cash < settled.paidOut ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					"The box holds ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
						amount: snap.cash,
						currency: rules.currency
					}),
					". The rest comes back when the open loans are paid."
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-5 w-full",
				disabled: !ready,
				onClick: () => {
					setError(null);
					setOpen(true);
				},
				children: "Close cycle and disburse"
			}),
			books.disbursements.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: "Past cycles"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-3",
					children: books.disbursements.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-3xl border border-line bg-paper p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: item.groupName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										amount: item.paidOut,
										currency: rules.currency
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted",
								children: [
									"Closed ",
									formatDay(item.closedOn),
									" · started ",
									formatDay(item.cycleStart),
									" · ",
									item.cycleMonths,
									" months"
								]
							}),
							receipt === item.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 border-t border-line pt-2",
								children: item.lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex justify-between gap-3 py-1 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: line.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										amount: line.total,
										currency: rules.currency
									})]
								}, line.memberId))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-2 min-h-11 text-sm font-medium text-forest",
								onClick: () => setReceipt(item.id),
								children: "Show who was paid"
							})
						]
					}, item.id))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open,
				title: "Disburse the cycle",
				onClose: () => setOpen(false),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm leading-relaxed text-muted",
						children: [
							formatMoney(settled.paidOut, rules.currency),
							" goes back to members",
							settled.retained > 0 ? `, and ${formatMoney(settled.retained, rules.currency)} stays in welfare` : "",
							". The next cycle starts today. People stay; this cycle’s sittings and loans are closed."
						]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3",
						role: "alert",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: error })
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-4 w-full",
						onClick: () => {
							const result = closeCycle();
							if (!result.ok) {
								setError(result.error);
								return;
							}
							setReceipt(result.disbursement.id);
							setOpen(false);
						},
						children: "Pay everyone and start again"
					})
				]
			})
		]
	});
}
//#endregion
export { CyclePage as component };
