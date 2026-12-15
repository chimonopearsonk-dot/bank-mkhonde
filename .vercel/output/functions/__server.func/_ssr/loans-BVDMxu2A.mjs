import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as useSacco, D as memberShares, F as sortMembers, I as todayIso, R as useBooks, _ as fieldClass, a as Money, b as loanAccount, d as Shell, i as Field, n as Button, o as Notice, u as Sheet, v as formatDay, w as memberName, x as loanRoom, y as formatMoney } from "./shell-Dr7Af7EU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/loans-BVDMxu2A.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoansPage() {
	const books = useBooks();
	const issueLoan = useSacco((state) => state.issueLoan);
	const repay = useSacco((state) => state.repay);
	const { rules } = books;
	const activeMembers = sortMembers(books.members).filter((member) => member.active);
	const rows = books.loans.map((loan) => ({
		loan,
		account: loanAccount(loan, books.repayments)
	})).sort((a, b) => Number(a.account.cleared) - Number(b.account.cleared) || b.loan.issuedOn.localeCompare(a.loan.issuedOn));
	const [issuing, setIssuing] = (0, import_react.useState)(false);
	const [memberId, setMemberId] = (0, import_react.useState)("");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [purpose, setPurpose] = (0, import_react.useState)("");
	const [term, setTerm] = (0, import_react.useState)(String(rules.defaultLoanMeetings));
	const [guarantorId, setGuarantorId] = (0, import_react.useState)("");
	const [issuedOn, setIssuedOn] = (0, import_react.useState)("");
	const [issueError, setIssueError] = (0, import_react.useState)(null);
	const [repayId, setRepayId] = (0, import_react.useState)(null);
	const [repayAmount, setRepayAmount] = (0, import_react.useState)("");
	const [repayDate, setRepayDate] = (0, import_react.useState)("");
	const [repayError, setRepayError] = (0, import_react.useState)(null);
	const selectedRoom = memberId ? loanRoom(books, memberId) : null;
	const repayLoan = books.loans.find((loan) => loan.id === repayId);
	const repayAccount = repayLoan ? loanAccount(repayLoan, books.repayments) : null;
	const openIssue = () => {
		setMemberId("");
		setAmount("");
		setPurpose("");
		setTerm(String(rules.defaultLoanMeetings));
		setGuarantorId("");
		setIssuedOn(todayIso());
		setIssueError(null);
		setIssuing(true);
	};
	const openRepay = (loanId, balance) => {
		setRepayId(loanId);
		setRepayAmount(String(balance));
		setRepayDate(todayIso());
		setRepayError(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		title: "Credit",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Loans cost ",
					rules.interestPercent,
					"% flat and stop at ",
					rules.maxLoanMultiple,
					"× a member’s shares. Interest is collected before principal."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-4",
				onClick: openIssue,
				children: "Issue a loan"
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm text-muted",
				children: "No loans this cycle. Share savings can be lent when a member asks."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 flex flex-col gap-3",
				children: rows.map(({ loan, account }) => {
					const width = account.totalDue === 0 ? 0 : Math.round(account.paid / account.totalDue * 100);
					const guarantor = loan.guarantorId ? memberName(books, loan.guarantorId) : null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-3xl border border-line bg-paper p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-medium",
										children: memberName(books, loan.memberId)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: loan.purpose
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: account.cleared ? "text-sm font-medium text-forest" : "text-right font-medium text-clay-ink",
									children: account.cleared ? "Cleared" : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										amount: account.balance,
										currency: rules.currency
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm font-normal text-muted",
										children: "left"
									})] })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 h-1.5 overflow-hidden rounded-full bg-line",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full bg-forest",
									style: { width: `${width}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										amount: loan.principal,
										currency: rules.currency
									}),
									" principal · ",
									loan.interestPercent,
									"% ·",
									" ",
									formatDay(loan.issuedOn, "d MMM"),
									guarantor ? ` · guaranteed by ${guarantor}` : ""
								]
							}),
							!account.cleared ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "mt-3",
								variant: "quiet",
								onClick: () => openRepay(loan.id, account.balance),
								children: "Receive payment"
							}) : null
						]
					}, loan.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open: issuing,
				title: "Issue a loan",
				onClose: () => setIssuing(false),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							"New loans use today’s rate of ",
							rules.interestPercent,
							"%."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-col gap-2",
						children: activeMembers.map((member) => {
							const room = loanRoom(books, member.id);
							const selected = memberId === member.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": selected,
								disabled: room.room <= 0,
								onClick: () => {
									setMemberId(member.id);
									setGuarantorId("");
									setIssueError(null);
								},
								className: selected ? "min-h-12 rounded-2xl border border-forest bg-moss px-3 py-2 text-left" : "min-h-12 rounded-2xl border border-line px-3 py-2 text-left disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-medium",
									children: member.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm text-muted",
									children: room.room > 0 ? `Up to ${formatMoney(room.room, rules.currency)}` : room.reason
								})]
							}, member.id);
						})
					}),
					selectedRoom && selectedRoom.room > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Amount",
								hint: `Shares held ${formatMoney(selectedRoom.shares, rules.currency)}. The box can lend ${formatMoney(selectedRoom.cash, rules.currency)}.`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									inputMode: "numeric",
									value: amount,
									onChange: (event) => setAmount(event.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "self-start text-sm font-medium text-forest",
								onClick: () => setAmount(String(selectedRoom.room)),
								children: "Lend the maximum"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "What it’s for",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									value: purpose,
									maxLength: 80,
									placeholder: "School fees, stock, rent",
									onChange: (event) => setPurpose(event.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Term in sittings",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									inputMode: "numeric",
									value: term,
									onChange: (event) => setTerm(event.target.value)
								})
							}),
							rules.requireGuarantor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Guarantor",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: fieldClass,
									value: guarantorId,
									onChange: (event) => setGuarantorId(event.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choose"
									}), activeMembers.filter((member) => member.id !== memberId && memberShares(books, member.id) > 0).map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: member.id,
										children: member.name
									}, member.id))]
								})
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Date",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									className: fieldClass,
									value: issuedOn,
									onChange: (event) => setIssuedOn(event.target.value)
								})
							})
						]
					}) : null,
					issueError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3",
						role: "alert",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: issueError })
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-4 w-full",
						disabled: !memberId,
						onClick: () => {
							if (!selectedRoom) return;
							const principal = Math.round(Number(amount));
							if (!Number.isFinite(principal) || principal <= 0) {
								setIssueError("Enter how much to lend.");
								return;
							}
							if (principal > selectedRoom.room) {
								setIssueError(selectedRoom.room <= 0 ? selectedRoom.reason : `They can borrow up to ${formatMoney(selectedRoom.room, rules.currency)}.`);
								return;
							}
							const result = issueLoan({
								memberId,
								guarantorId: guarantorId || null,
								principal,
								purpose,
								termMeetings: Math.round(Number(term)),
								issuedOn
							});
							if (!result.ok) {
								setIssueError(result.error);
								return;
							}
							setIssuing(false);
						},
						children: "Lend the money"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: Boolean(repayLoan),
				title: "Receive payment",
				onClose: () => setRepayId(null),
				children: repayLoan && repayAccount ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							memberName(books, repayLoan.memberId),
							" still owes",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
								amount: repayAccount.balance,
								currency: rules.currency
							}),
							" on ",
							repayLoan.purpose,
							". Interest is taken first."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-col gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Amount received",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								inputMode: "numeric",
								value: repayAmount,
								onChange: (event) => setRepayAmount(event.target.value)
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Date",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								className: fieldClass,
								value: repayDate,
								onChange: (event) => setRepayDate(event.target.value)
							})
						})]
					}),
					repayError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3",
						role: "alert",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: repayError })
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-4 w-full",
						onClick: () => {
							const result = repay({
								loanId: repayLoan.id,
								amount: Math.round(Number(repayAmount)),
								date: repayDate
							});
							if (!result.ok) {
								setRepayError(result.error);
								return;
							}
							setRepayId(null);
						},
						children: "Record repayment"
					})
				] }) : null
			})
		]
	});
}
//#endregion
export { LoansPage as component };
