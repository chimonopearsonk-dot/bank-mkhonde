import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as useSacco, D as memberShares, E as memberShareCount, O as memberSocial, R as useBooks, _ as fieldClass, a as Money, b as loanAccount, c as ROLE_LABEL, d as Shell, i as Field, l as Segment, n as Button, o as Notice, t as Avatar, u as Sheet, v as formatDay } from "./shell-Dr7Af7EU.mjs";
import { n as Route } from "./router-CTO7x7xs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/members._memberId-BMX3y-kn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROLES = [
	{
		value: "chair",
		label: "Chair"
	},
	{
		value: "treasurer",
		label: "Treasurer"
	},
	{
		value: "secretary",
		label: "Secretary"
	},
	{
		value: "member",
		label: "Member"
	}
];
function MemberPage() {
	const { memberId } = Route.useParams();
	const navigate = useNavigate();
	const books = useBooks();
	const updateMember = useSacco((state) => state.updateMember);
	const retireMember = useSacco((state) => state.retireMember);
	const restoreMember = useSacco((state) => state.restoreMember);
	const removeMember = useSacco((state) => state.removeMember);
	const member = books.members.find((item) => item.id === memberId);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [retiring, setRetiring] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)(member?.name ?? "");
	const [phone, setPhone] = (0, import_react.useState)(member?.phone ?? "");
	const [role, setRole] = (0, import_react.useState)(member?.role ?? "member");
	const [error, setError] = (0, import_react.useState)(null);
	if (!member) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		title: "Member",
		back: {
			to: "/members",
			label: "People"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: "This person is not in the circle." })
	});
	const currency = books.rules.currency;
	const shares = memberShares(books, member.id);
	const social = memberSocial(books, member.id);
	const count = memberShareCount(books, member.id);
	const loans = books.loans.filter((loan) => loan.memberId === member.id);
	const owed = loans.reduce((sum, loan) => sum + loanAccount(loan, books.repayments).balance, 0);
	const hasHistory = books.contributions.some((c) => c.memberId === member.id) || books.loans.some((loan) => loan.memberId === member.id || loan.guarantorId === member.id);
	const events = [];
	for (const contribution of books.contributions.filter((c) => c.memberId === member.id)) {
		const date = books.meetings.find((item) => item.id === contribution.meetingId)?.date ?? books.rules.cycleStart;
		events.push({
			key: contribution.id,
			date,
			order: 1,
			title: contribution.absent ? "Missed the sitting" : `Bought ${contribution.shares} shares`,
			detail: contribution.absent ? "Absence fine" : contribution.socialAmount > 0 ? "Includes the social fund" : "Shares only",
			amount: contribution.shareAmount + contribution.socialAmount + contribution.penaltyAmount,
			tone: contribution.absent ? "fine" : "in"
		});
	}
	for (const loan of loans) {
		events.push({
			key: loan.id,
			date: loan.issuedOn,
			order: 2,
			title: loan.purpose,
			detail: `Borrowed at ${loan.interestPercent}% flat`,
			amount: loan.principal,
			tone: "out"
		});
		for (const repayment of books.repayments.filter((item) => item.loanId === loan.id)) events.push({
			key: repayment.id,
			date: repayment.date,
			order: 3,
			title: "Repayment",
			detail: loan.purpose,
			amount: repayment.amount,
			tone: "in"
		});
	}
	events.sort((a, b) => b.date.localeCompare(a.date) || b.order - a.order);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		title: member.name,
		back: {
			to: "/members",
			label: "People"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
					name: member.name,
					id: member.id
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: ROLE_LABEL[member.role]
				}), member.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "text-sm font-medium text-forest",
					href: `tel:${member.phone.replace(/\s+/g, "")}`,
					children: member.phone
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "No phone on the account"
				})] })]
			}),
			!member.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: "Retired from the circle. Their history stays in the book." })
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-4 grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl border border-line bg-paper p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "Shares"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm font-medium",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
									amount: shares,
									currency
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: count
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl border border-line bg-paper p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: "Social"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-medium",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
								amount: social,
								currency
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl border border-line bg-paper p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: "Owes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: owed > 0 ? "mt-1 text-sm font-medium text-clay-ink" : "mt-1 text-sm font-medium",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
								amount: owed,
								currency
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					onClick: () => {
						setName(member.name);
						setPhone(member.phone);
						setRole(member.role);
						setError(null);
						setEditing(true);
					},
					children: "Edit account"
				}), member.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => {
						setError(null);
						setRetiring(true);
					},
					children: "Retire"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					onClick: () => restoreMember(member.id),
					children: "Restore"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-8 font-serif text-2xl",
				children: "Passbook"
			}),
			events.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "Nothing recorded yet this cycle."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-3 overflow-hidden rounded-3xl border border-line bg-paper",
				children: events.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-start justify-between gap-3 border-b border-line px-4 py-3 last:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: event.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								formatDay(event.date, "d MMM"),
								" · ",
								event.detail
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: event.tone === "out" ? "shrink-0 font-medium text-clay-ink" : "shrink-0 font-medium text-forest",
						children: [event.tone === "out" ? "−" : "+", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							amount: event.amount,
							currency
						})]
					})]
				}, event.key))
			}),
			!hasHistory ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-4 min-h-11 text-sm font-medium text-clay-ink",
				onClick: () => {
					const result = removeMember(member.id);
					if (!result.ok) {
						setError(result.error);
						return;
					}
					navigate({ to: "/members" });
				},
				children: "Remove account"
			}) : null,
			error && !editing && !retiring ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				role: "alert",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: error })
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open: editing,
				title: "Edit account",
				onClose: () => setEditing(false),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Name",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									value: name,
									maxLength: 48,
									onChange: (event) => setName(event.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Phone",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									type: "tel",
									value: phone,
									maxLength: 24,
									onChange: (event) => setPhone(event.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-1.5 text-sm font-medium",
								children: "Role"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
								label: "Role",
								value: role,
								options: ROLES,
								onChange: setRole
							})] })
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
							const result = updateMember(member.id, {
								name,
								phone,
								role
							});
							if (!result.ok) {
								setError(result.error);
								return;
							}
							setEditing(false);
						},
						children: "Save account"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open: retiring,
				title: "Retire this account",
				onClose: () => setRetiring(false),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [member.name, " leaves the sittings. Shares already bought this cycle still come back at payout."]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3",
						role: "alert",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: error })
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-4 w-full",
						variant: "danger",
						onClick: () => {
							const result = retireMember(member.id);
							if (!result.ok) {
								setError(result.error);
								return;
							}
							setRetiring(false);
						},
						children: "Retire from the circle"
					})
				]
			})
		]
	});
}
//#endregion
export { MemberPage as component };
