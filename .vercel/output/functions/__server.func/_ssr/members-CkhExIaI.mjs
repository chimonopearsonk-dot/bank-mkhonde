import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as ChevronRight } from "../_libs/lucide-react.mjs";
import { B as useSacco, D as memberShares, F as sortMembers, R as useBooks, T as memberOwed, _ as fieldClass, a as Money, c as ROLE_LABEL, d as Shell, i as Field, l as Segment, n as Button, o as Notice, t as Avatar, u as Sheet } from "./shell-Dr7Af7EU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/members-CkhExIaI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROLES = [
	{
		value: "member",
		label: "Member"
	},
	{
		value: "secretary",
		label: "Secretary"
	},
	{
		value: "treasurer",
		label: "Treasurer"
	}
];
function MembersPage() {
	const books = useBooks();
	const addMember = useSacco((state) => state.addMember);
	const restoreMember = useSacco((state) => state.restoreMember);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("member");
	const [error, setError] = (0, import_react.useState)(null);
	const active = sortMembers(books.members.filter((member) => member.active));
	const retired = sortMembers(books.members.filter((member) => !member.active));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		title: "People",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Each person has an account for shares, the social fund, and loans."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-4",
				onClick: () => {
					setName("");
					setPhone("");
					setRole("member");
					setError(null);
					setOpen(true);
				},
				children: "Add a member"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 overflow-hidden rounded-3xl border border-line bg-paper",
				children: active.map((member) => {
					const shares = memberShares(books, member.id);
					const owed = memberOwed(books, member.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "border-b border-line last:border-b-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/members/$memberId",
							params: { memberId: member.id },
							className: "flex min-h-16 items-center gap-3 px-4 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									name: member.name,
									id: member.id
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate font-medium",
										children: member.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "block text-sm text-muted",
										children: [
											ROLE_LABEL[member.role],
											" · ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
												amount: shares,
												currency: books.rules.currency
											}),
											" in shares",
											owed > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												" ",
												"· owes ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
													amount: owed,
													currency: books.rules.currency
												})
											] }) : null
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-5 shrink-0 text-muted" })
							]
						})
					}, member.id);
				})
			}),
			retired.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: "Retired"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-2",
					children: retired.map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/members/$memberId",
							params: { memberId: member.id },
							className: "min-w-0 truncate font-medium",
							children: member.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 shrink-0 text-sm font-medium text-forest",
							onClick: () => restoreMember(member.id),
							children: "Restore"
						})]
					}, member.id))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open,
				title: "New account",
				onClose: () => setOpen(false),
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
								hint: "Optional. Used only in this book.",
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
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Chair is set from an existing account, so a circle keeps one clear lead."
							})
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
							const result = addMember({
								name,
								phone,
								role
							});
							if (!result.ok) {
								setError(result.error);
								return;
							}
							setOpen(false);
						},
						children: "Create account"
					})
				]
			})
		]
	});
}
//#endregion
export { MembersPage as component };
