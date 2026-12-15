import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as useSacco, R as useBooks, _ as fieldClass, d as Shell, f as ToggleRow, h as constitution, i as Field, l as Segment, n as Button, r as CURRENCIES, s as NumberField, u as Sheet } from "./shell-Dr7Af7EU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rules-B-lYxVE-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RulesPage() {
	const books = useBooks();
	const setRules = useSacco((state) => state.setRules);
	const resetDemo = useSacco((state) => state.resetDemo);
	const { rules } = books;
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	const terms = constitution(rules);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		title: "Terms",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-3xl border-t-4 border-t-clay bg-paper p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-clay-ink",
					children: "How the money moves"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 space-y-3 text-sm leading-relaxed",
					children: terms.map((paragraph, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, index))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "Change a rule and the payout preview follows. Share price and fines apply to new sittings. Loans already out keep the interest rate they were given."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: "The circle"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Book name",
						hint: "Shown under Bank Mkhonde. Saved on this phone.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: rules.groupName,
							maxLength: 48,
							onChange: (event) => setRules({ groupName: event.target.value }),
							onBlur: () => {
								const trimmed = rules.groupName.trim();
								setRules({ groupName: trimmed || "Kilimani Neighbours" });
							}
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Currency",
						hint: "Choose MWK for Malawi. Amounts stay the same numbers; only the symbol changes to MK.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: fieldClass,
							value: rules.currency,
							onChange: (event) => setRules({ currency: event.target.value }),
							children: CURRENCIES.map((currency) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: currency.code,
								children: [
									currency.code,
									" · ",
									currency.label
								]
							}, currency.code))
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: "When you meet"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1.5 text-sm font-medium",
							children: "Sitting"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
							label: "How often the circle meets",
							value: rules.meetingInterval,
							onChange: (meetingInterval) => setRules({ meetingInterval }),
							options: [
								{
									value: "weekly",
									label: "Weekly"
								},
								{
									value: "biweekly",
									label: "Fortnight"
								},
								{
									value: "monthly",
									label: "Monthly"
								}
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1.5 text-sm font-medium",
							children: "Cycle length"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
							label: "Length of a cycle",
							value: rules.cycleMonths,
							onChange: (cycleMonths) => setRules({ cycleMonths }),
							options: [
								{
									value: 3,
									label: "3 months"
								},
								{
									value: 6,
									label: "6 months"
								},
								{
									value: 12,
									label: "1 year"
								}
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Cycle started",
							hint: "Planned sittings are counted from this day.",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								className: fieldClass,
								value: rules.cycleStart,
								onChange: (event) => {
									if (event.target.value) setRules({ cycleStart: event.target.value });
								}
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: "Shares and social fund"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Price of one share",
							hint: "Used the next time a sitting is saved. Money already recorded stays put.",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
								value: rules.shareUnit,
								onCommit: (shareUnit) => setRules({ shareUnit })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Minimum shares per sitting",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
								value: rules.minShares,
								onCommit: (minShares) => setRules({ minShares })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Social fund per sitting",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
								value: rules.socialAmount,
								onCommit: (socialAmount) => setRules({ socialAmount })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1.5 text-sm font-medium",
							children: "At the close, the social fund…"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
							label: "What happens to the social fund",
							value: rules.socialPolicy,
							onChange: (socialPolicy) => setRules({ socialPolicy }),
							options: [{
								value: "return",
								label: "Is paid back"
							}, {
								value: "welfare",
								label: "Stays as welfare"
							}]
						})] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: "Loans"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Flat interest for the whole loan",
							hint: "Percent. Charged once, not every sitting.",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
								allowDecimal: true,
								value: rules.interestPercent,
								onCommit: (interestPercent) => setRules({ interestPercent })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Maximum loan, as a multiple of shares",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
								allowDecimal: true,
								value: rules.maxLoanMultiple,
								onCommit: (maxLoanMultiple) => setRules({ maxLoanMultiple })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Usual term, in sittings",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
								value: rules.defaultLoanMeetings,
								onCommit: (defaultLoanMeetings) => setRules({ defaultLoanMeetings })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
							label: "Require a guarantor",
							hint: "Someone else in the circle who already holds shares.",
							checked: rules.requireGuarantor,
							onChange: (requireGuarantor) => setRules({ requireGuarantor })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
							label: "Keep welfare out of loans",
							hint: "Money held as welfare cannot be lent. Shares still can.",
							checked: rules.reserveWelfare,
							onChange: (reserveWelfare) => setRules({ reserveWelfare })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: "Fines and the split"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Fine",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
								value: rules.penaltyAmount,
								onCommit: (penaltyAmount) => setRules({ penaltyAmount })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
							label: "Fine an absence",
							checked: rules.penaltyOnAbsence,
							onChange: (penaltyOnAbsence) => setRules({ penaltyOnAbsence })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
							label: "Fine a short sitting",
							hint: "When someone attends but buys fewer than the minimum shares.",
							checked: rules.penaltyOnShortfall,
							onChange: (penaltyOnShortfall) => setRules({ penaltyOnShortfall })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-1.5 text-sm font-medium",
								children: "Who receives the interest and fines"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
								label: "How interest is shared",
								value: rules.interestSplit,
								onChange: (interestSplit) => setRules({ interestSplit }),
								options: [
									{
										value: "by-shares",
										label: "By shares"
									},
									{
										value: "equal",
										label: "Equally"
									},
									{
										value: "by-time",
										label: "By time held"
									}
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: rules.interestSplit === "equal" ? "Everyone who bought at least one share gets the same slice." : rules.interestSplit === "by-time" ? "A share bought at the first sitting earns more than one bought at the last." : "A member with twice the shares receives twice the interest."
							})
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10 border-t border-line pt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl",
						children: "Sample circle"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Kilimani Neighbours is loaded so you can try a sitting, a repayment, and a payout. Restoring it clears the book you have now."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-4",
						variant: "danger",
						onClick: () => setConfirm(true),
						children: "Restore the sample"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open: confirm,
				title: "Restore the sample?",
				onClose: () => setConfirm(false),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-muted",
						children: "This puts Kilimani Neighbours back: eight members, five sittings, and David’s open loan. Anything you changed in this book is replaced."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-4 w-full",
						variant: "danger",
						onClick: () => {
							resetDemo();
							setConfirm(false);
						},
						children: "Restore Kilimani Neighbours"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-2 w-full",
						variant: "ghost",
						onClick: () => setConfirm(false),
						children: "Keep my book"
					})
				]
			})
		]
	});
}
//#endregion
export { RulesPage as component };
