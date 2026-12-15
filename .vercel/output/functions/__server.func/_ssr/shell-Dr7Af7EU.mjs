import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as SlidersHorizontal, c as Landmark, f as CalendarCheck, l as HandCoins, n as Wallet, p as ArrowLeft, r as Users, t as X } from "../_libs/lucide-react.mjs";
import { i as addDays, n as differenceInCalendarDays, r as addMonths, t as format } from "../_libs/date-fns.mjs";
import { n as persist, r as create, t as useShallow } from "../_libs/zustand.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-Dr7Af7EU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CURRENCIES = [
	{
		code: "MWK",
		label: "Malawian kwacha"
	},
	{
		code: "KES",
		label: "Kenyan shilling"
	},
	{
		code: "UGX",
		label: "Ugandan shilling"
	},
	{
		code: "TZS",
		label: "Tanzanian shilling"
	},
	{
		code: "RWF",
		label: "Rwandan franc"
	},
	{
		code: "NGN",
		label: "Nigerian naira"
	},
	{
		code: "GHS",
		label: "Ghanaian cedi"
	},
	{
		code: "ZAR",
		label: "South African rand"
	},
	{
		code: "USD",
		label: "US dollar"
	},
	{
		code: "GBP",
		label: "British pound"
	},
	{
		code: "EUR",
		label: "Euro"
	}
];
var ROLE_LABEL = {
	chair: "Chair",
	treasurer: "Treasurer",
	secretary: "Secretary",
	member: "Member"
};
var ROLE_RANK = {
	chair: 0,
	treasurer: 1,
	secretary: 2,
	member: 3
};
function parseDay(iso) {
	const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
	return new Date(y || 1970, (m || 1) - 1, d || 1);
}
function formatDay(iso, pattern = "d MMM yyyy") {
	return format(parseDay(iso), pattern);
}
function todayIso() {
	return format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
}
function isDay(iso) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
	return format(parseDay(iso), "yyyy-MM-dd") === iso;
}
function formatMoney(amount, currency) {
	const digits = Number.isInteger(amount) ? 0 : 2;
	const locale = currency === "MWK" ? "en-MW" : "en";
	try {
		return new Intl.NumberFormat(locale, {
			style: "currency",
			currency,
			minimumFractionDigits: digits,
			maximumFractionDigits: digits
		}).format(amount);
	} catch {
		return `${currency} ${amount.toLocaleString("en")}`;
	}
}
function defaultRules() {
	return {
		groupName: "Kilimani Neighbours",
		currency: "KES",
		meetingInterval: "monthly",
		cycleMonths: 6,
		cycleStart: "2026-07-04",
		shareUnit: 1e3,
		minShares: 2,
		socialAmount: 200,
		socialPolicy: "return",
		interestPercent: 10,
		maxLoanMultiple: 3,
		defaultLoanMeetings: 3,
		requireGuarantor: true,
		penaltyAmount: 500,
		penaltyOnAbsence: true,
		penaltyOnShortfall: true,
		interestSplit: "by-shares",
		reserveWelfare: true
	};
}
function cleanRules(input) {
	const base = defaultRules();
	const whole = (value, min, max, fallback) => {
		if (!Number.isFinite(value)) return fallback;
		return Math.min(max, Math.max(min, Math.round(value)));
	};
	const dec = (value, min, max, fallback) => {
		if (!Number.isFinite(value)) return fallback;
		const rounded = Math.round(value * 100) / 100;
		return Math.min(max, Math.max(min, rounded));
	};
	const interval = input.meetingInterval === "weekly" || input.meetingInterval === "biweekly" ? input.meetingInterval : "monthly";
	const cycleMonths = input.cycleMonths === 3 || input.cycleMonths === 12 ? input.cycleMonths : 6;
	const split = input.interestSplit === "equal" || input.interestSplit === "by-time" ? input.interestSplit : "by-shares";
	return {
		groupName: input.groupName.slice(0, 48),
		currency: CURRENCIES.some((c) => c.code === input.currency) ? input.currency : base.currency,
		meetingInterval: interval,
		cycleMonths,
		cycleStart: isDay(input.cycleStart) ? input.cycleStart : base.cycleStart,
		shareUnit: whole(input.shareUnit, 1, 1e6, base.shareUnit),
		minShares: whole(input.minShares, 0, 100, base.minShares),
		socialAmount: whole(input.socialAmount, 0, 1e6, base.socialAmount),
		socialPolicy: input.socialPolicy === "welfare" ? "welfare" : "return",
		interestPercent: dec(input.interestPercent, 0, 100, base.interestPercent),
		maxLoanMultiple: dec(input.maxLoanMultiple, 0, 20, base.maxLoanMultiple),
		defaultLoanMeetings: whole(input.defaultLoanMeetings, 1, 36, base.defaultLoanMeetings),
		requireGuarantor: Boolean(input.requireGuarantor),
		penaltyAmount: whole(input.penaltyAmount, 0, 1e6, base.penaltyAmount),
		penaltyOnAbsence: Boolean(input.penaltyOnAbsence),
		penaltyOnShortfall: Boolean(input.penaltyOnShortfall),
		interestSplit: split,
		reserveWelfare: Boolean(input.reserveWelfare)
	};
}
function cycleEnd(rules) {
	return format(addMonths(parseDay(rules.cycleStart), rules.cycleMonths), "yyyy-MM-dd");
}
function scheduledDates(rules) {
	const start = parseDay(rules.cycleStart);
	const end = parseDay(cycleEnd(rules));
	const dates = [];
	if (rules.meetingInterval === "monthly") {
		let cursor = start;
		while (cursor < end && dates.length < 60) {
			dates.push(format(cursor, "yyyy-MM-dd"));
			cursor = addMonths(cursor, 1);
		}
		return dates;
	}
	const step = rules.meetingInterval === "weekly" ? 7 : 14;
	let cursor = start;
	while (cursor < end && dates.length < 80) {
		dates.push(format(cursor, "yyyy-MM-dd"));
		cursor = addDays(cursor, step);
	}
	return dates;
}
function nextOpenDate(rules, meetings) {
	const held = new Set(meetings.map((m) => m.date));
	return scheduledDates(rules).find((d) => !held.has(d)) ?? null;
}
function assessLine(rules, line) {
	const absent = line.absent;
	const shares = absent ? 0 : Math.max(0, Math.round(line.shares));
	const socialAmount = absent ? 0 : Math.max(0, Math.round(line.social));
	const short = !absent && shares < rules.minShares;
	const penaltyAmount = absent && rules.penaltyOnAbsence || short && rules.penaltyOnShortfall && rules.minShares > 0 ? rules.penaltyAmount : 0;
	return {
		absent,
		shares,
		shareAmount: shares * rules.shareUnit,
		socialAmount,
		penaltyAmount,
		short
	};
}
function loanAccount(loan, repayments) {
	const interestDue = Math.round(loan.principal * loan.interestPercent / 100);
	const totalDue = loan.principal + interestDue;
	const paidRaw = repayments.filter((r) => r.loanId === loan.id).reduce((sum, r) => sum + r.amount, 0);
	const paid = Math.min(totalDue, Math.max(0, paidRaw));
	const interestPaid = Math.min(paid, interestDue);
	const principalPaid = paid - interestPaid;
	const balance = totalDue - paid;
	return {
		interestDue,
		totalDue,
		paid,
		interestPaid,
		principalPaid,
		balance,
		cleared: balance === 0
	};
}
function memberName(books, memberId) {
	return books.members.find((m) => m.id === memberId)?.name ?? "Member";
}
function sortMembers(members) {
	return [...members].sort((a, b) => ROLE_RANK[a.role] - ROLE_RANK[b.role] || a.name.localeCompare(b.name));
}
function contributionsOf(books, memberId) {
	return books.contributions.filter((c) => c.memberId === memberId);
}
function memberShares(books, memberId) {
	return contributionsOf(books, memberId).reduce((sum, c) => sum + c.shareAmount, 0);
}
function memberShareCount(books, memberId) {
	return contributionsOf(books, memberId).reduce((sum, c) => sum + c.shares, 0);
}
function memberSocial(books, memberId) {
	return contributionsOf(books, memberId).reduce((sum, c) => sum + c.socialAmount, 0);
}
function memberPrincipalOutstanding(books, memberId) {
	return books.loans.filter((l) => l.memberId === memberId).reduce((sum, loan) => {
		const account = loanAccount(loan, books.repayments);
		return sum + (loan.principal - account.principalPaid);
	}, 0);
}
function memberOwed(books, memberId) {
	return books.loans.filter((l) => l.memberId === memberId).reduce((sum, loan) => sum + loanAccount(loan, books.repayments).balance, 0);
}
function totals(books) {
	const shareCapital = books.contributions.reduce((sum, c) => sum + c.shareAmount, 0);
	const social = books.contributions.reduce((sum, c) => sum + c.socialAmount, 0);
	const penalties = books.contributions.reduce((sum, c) => sum + c.penaltyAmount, 0);
	const repaid = books.repayments.reduce((sum, r) => sum + r.amount, 0);
	const principalIssued = books.loans.reduce((sum, l) => sum + l.principal, 0);
	let interestEarned = 0;
	let principalOutstanding = 0;
	let owed = 0;
	for (const loan of books.loans) {
		const account = loanAccount(loan, books.repayments);
		interestEarned += account.interestPaid;
		principalOutstanding += loan.principal - account.principalPaid;
		owed += account.balance;
	}
	const cash = shareCapital + social + penalties + repaid - principalIssued + books.carriedWelfare;
	return {
		shareCapital,
		social,
		penalties,
		repaid,
		principalIssued,
		interestEarned,
		principalOutstanding,
		owed,
		cash
	};
}
function reservedWelfare(books) {
	if (!books.rules.reserveWelfare) return 0;
	const kept = books.rules.socialPolicy === "welfare" ? totals(books).social : 0;
	return books.carriedWelfare + kept;
}
function loanableCash(books) {
	return Math.max(0, totals(books).cash - reservedWelfare(books));
}
function loanRoom(books, memberId) {
	const shares = memberShares(books, memberId);
	const outstanding = memberPrincipalOutstanding(books, memberId);
	const multipleCap = Math.max(0, Math.floor(shares * books.rules.maxLoanMultiple - outstanding));
	const cash = Math.floor(loanableCash(books));
	const room = Math.max(0, Math.min(multipleCap, cash));
	let reason = "";
	if (room <= 0) {
		if (shares <= 0) reason = "Buy shares before borrowing.";
		else if (multipleCap <= cash) reason = "They are at the share multiple already.";
		else reason = "The box has nothing free to lend.";
	}
	return {
		shares,
		outstanding,
		multipleCap,
		cash,
		room,
		reason
	};
}
function allocate(pool, weights) {
	const clean = Math.max(0, Math.round(pool));
	const result = /* @__PURE__ */ new Map();
	const total = weights.reduce((sum, w) => sum + Math.max(0, w.weight), 0);
	if (clean === 0 || total <= 0) {
		for (const w of weights) result.set(w.id, 0);
		return result;
	}
	const rows = weights.map((w) => {
		const exact = clean * Math.max(0, w.weight) / total;
		const base = Math.floor(exact);
		return {
			id: w.id,
			amount: base,
			frac: exact - base
		};
	});
	let left = clean - rows.reduce((sum, row) => sum + row.amount, 0);
	rows.sort((a, b) => b.frac - a.frac || a.id.localeCompare(b.id));
	for (const row of rows) {
		if (left <= 0) break;
		row.amount += 1;
		left -= 1;
	}
	for (const row of rows) result.set(row.id, row.amount);
	return result;
}
function settlement(books) {
	const snap = totals(books);
	const interestPool = snap.interestEarned + snap.penalties;
	const end = parseDay(cycleEnd(books.rules));
	const participants = books.members.filter((member) => {
		if (member.active) return true;
		return memberShares(books, member.id) > 0 || memberSocial(books, member.id) > 0;
	});
	const sharesOfPool = allocate(interestPool, participants.map((member) => {
		if (books.rules.interestSplit === "equal") return {
			id: member.id,
			weight: memberShares(books, member.id) > 0 ? 1 : 0
		};
		if (books.rules.interestSplit === "by-time") {
			const weight = contributionsOf(books, member.id).reduce((sum, c) => {
				const meeting = books.meetings.find((m) => m.id === c.meetingId);
				const held = meeting ? Math.max(1, differenceInCalendarDays(end, parseDay(meeting.date))) : 1;
				return sum + c.shareAmount * held;
			}, 0);
			return {
				id: member.id,
				weight
			};
		}
		return {
			id: member.id,
			weight: memberShares(books, member.id)
		};
	}));
	const lines = participants.map((member) => {
		const shares = memberShares(books, member.id);
		const social = books.rules.socialPolicy === "return" ? memberSocial(books, member.id) : 0;
		const interest = sharesOfPool.get(member.id) ?? 0;
		return {
			memberId: member.id,
			name: member.name,
			shares,
			social,
			interest,
			total: shares + social + interest
		};
	}).sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
	const paidOut = lines.reduce((sum, line) => sum + line.total, 0);
	const interestAllocated = lines.reduce((sum, line) => sum + line.interest, 0);
	const socialKept = books.rules.socialPolicy === "welfare" ? snap.social : 0;
	const interestKept = interestPool - interestAllocated;
	return {
		lines,
		interestPool,
		paidOut,
		retained: socialKept + interestKept,
		socialKept,
		interestKept
	};
}
function closeBlockers(books) {
	const blockers = [];
	for (const loan of books.loans) {
		const account = loanAccount(loan, books.repayments);
		if (account.balance > 0) blockers.push({
			kind: "loan",
			loanId: loan.id,
			memberId: loan.memberId,
			balance: account.balance,
			purpose: loan.purpose
		});
	}
	if (blockers.length === 0) {
		const snap = totals(books);
		if (snap.shareCapital + snap.social + snap.interestEarned + snap.penalties <= 0) blockers.push({ kind: "empty" });
	}
	return blockers;
}
function meetingInflow(books, meetingId) {
	return books.contributions.filter((c) => c.meetingId === meetingId).reduce((sum, c) => sum + c.shareAmount + c.socialAmount + c.penaltyAmount, 0);
}
function constitution(rules) {
	const money = (amount) => formatMoney(amount, rules.currency);
	const when = rules.meetingInterval === "weekly" ? "every week" : rules.meetingInterval === "biweekly" ? "every fortnight" : "once a month";
	const socialBit = rules.socialAmount > 0 ? `, and ${money(rules.socialAmount)} goes to the social fund` : "";
	const socialFate = rules.socialPolicy === "return" ? "Social contributions are paid back to the member who made them." : "Social contributions stay in the welfare pot and are not paid out.";
	const split = rules.interestSplit === "equal" ? "Interest and fines are split equally among members who bought shares." : rules.interestSplit === "by-time" ? "Interest and fines follow how long each share has sat in the box — earlier shares earn more." : "Interest and fines are split in proportion to the shares each member bought.";
	const fineParts = [rules.penaltyOnAbsence ? "missing a sitting" : "", rules.penaltyOnShortfall ? "buying fewer shares than the minimum" : ""].filter(Boolean);
	const fine = rules.penaltyAmount > 0 && fineParts.length > 0 ? `A fine of ${money(rules.penaltyAmount)} is charged for ${fineParts.join(" or ")}. Fines join the pool that is shared out.` : "The circle is not charging fines.";
	const guarantor = rules.requireGuarantor ? "Every loan needs a guarantor who already holds shares." : "A guarantor is not required.";
	const welfare = rules.reserveWelfare ? "Money kept as welfare is not lent out." : "Welfare money may be lent with the rest of the box.";
	return [
		`${rules.groupName || "This circle"} meets ${when}. A cycle runs for ${rules.cycleMonths} months, then the box is paid out.`,
		`At a sitting, a member buys at least ${rules.minShares} ${rules.minShares === 1 ? "share" : "shares"} at ${money(rules.shareUnit)} each${socialBit}.`,
		`Loans cost ${rules.interestPercent}% flat for the whole term, and nobody may owe more than ${rules.maxLoanMultiple}× the shares they hold. ${guarantor} ${welfare}`,
		fine,
		`At the close, each member is paid the shares they bought. ${socialFate} ${split}`
	];
}
function payoutSentence(rules) {
	return `When the cycle closes, ${rules.socialPolicy === "return" ? "each member is paid back their shares and their social fund" : "each member is paid back their shares, and the social fund stays as welfare"}. ${rules.interestSplit === "equal" ? "Interest and fines are shared equally among members who bought shares." : rules.interestSplit === "by-time" ? "Interest and fines favour shares that have been in the box longer." : "Interest and fines are shared in proportion to shares."}`;
}
function initials(name) {
	return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("") || "?";
}
function toneIndex(id) {
	let hash = 0;
	for (const char of id) hash = (hash + char.charCodeAt(0)) % 4;
	return hash;
}
function seedBooks() {
	const rules = defaultRules();
	const members = [
		{
			id: "m-amina",
			name: "Amina Hassan",
			phone: "+254 712 440 218",
			role: "chair",
			active: true
		},
		{
			id: "m-joseph",
			name: "Joseph Kariuki",
			phone: "+254 722 118 903",
			role: "treasurer",
			active: true
		},
		{
			id: "m-grace",
			name: "Grace Wanjiku",
			phone: "+254 701 552 014",
			role: "secretary",
			active: true
		},
		{
			id: "m-peter",
			name: "Peter Otieno",
			phone: "+254 711 883 620",
			role: "member",
			active: true
		},
		{
			id: "m-fatma",
			name: "Fatma Ali",
			phone: "+254 733 290 441",
			role: "member",
			active: true
		},
		{
			id: "m-david",
			name: "David Mwangi",
			phone: "+254 715 004 772",
			role: "member",
			active: true
		},
		{
			id: "m-lucy",
			name: "Lucy Njeri",
			phone: "+254 720 661 305",
			role: "member",
			active: true
		},
		{
			id: "m-samuel",
			name: "Samuel Kipchoge",
			phone: "+254 707 918 256",
			role: "member",
			active: true
		}
	];
	const plan = {
		"m-amina": [
			2,
			2,
			3,
			2,
			2
		],
		"m-joseph": [
			3,
			3,
			3,
			2,
			3
		],
		"m-grace": [
			2,
			2,
			2,
			2,
			2
		],
		"m-peter": [
			2,
			2,
			4,
			2,
			2
		],
		"m-fatma": [
			2,
			2,
			2,
			2,
			0
		],
		"m-david": [
			4,
			2,
			2,
			3,
			2
		],
		"m-lucy": [
			2,
			2,
			2,
			2,
			2
		],
		"m-samuel": [
			2,
			3,
			2,
			2,
			2
		]
	};
	const dates = [
		"2026-07-04",
		"2026-08-04",
		"2026-09-04",
		"2026-10-04",
		"2026-11-04"
	];
	const notes = {
		"2026-07-04": "First sitting of the cycle. Everyone bought in.",
		"2026-11-04": "Fatma is travelling. The absence fine stands."
	};
	const meetings = dates.map((date) => ({
		id: `meet-${date}`,
		date,
		note: notes[date] ?? ""
	}));
	const contributions = [];
	for (const member of members) (plan[member.id] ?? []).forEach((shares, index) => {
		const date = dates[index];
		if (!date) return;
		const absent = shares === 0;
		const assessed = assessLine(rules, {
			memberId: member.id,
			shares,
			social: rules.socialAmount,
			absent
		});
		contributions.push({
			id: `c-${date}-${member.id}`,
			meetingId: `meet-${date}`,
			memberId: member.id,
			...assessed
		});
	});
	return {
		rules,
		members,
		meetings,
		contributions,
		loans: [
			{
				id: "loan-lucy",
				memberId: "m-lucy",
				guarantorId: "m-grace",
				principal: 1e4,
				interestPercent: 10,
				termMeetings: 3,
				purpose: "School fees",
				issuedOn: "2026-08-04"
			},
			{
				id: "loan-peter",
				memberId: "m-peter",
				guarantorId: "m-amina",
				principal: 2e4,
				interestPercent: 10,
				termMeetings: 3,
				purpose: "Shop stock",
				issuedOn: "2026-09-04"
			},
			{
				id: "loan-david",
				memberId: "m-david",
				guarantorId: "m-joseph",
				principal: 15e3,
				interestPercent: 10,
				termMeetings: 3,
				purpose: "Boda repair",
				issuedOn: "2026-10-04"
			}
		],
		repayments: [
			{
				id: "r-lucy-1",
				loanId: "loan-lucy",
				amount: 6e3,
				date: "2026-09-04"
			},
			{
				id: "r-lucy-2",
				loanId: "loan-lucy",
				amount: 5e3,
				date: "2026-10-04"
			},
			{
				id: "r-peter-1",
				loanId: "loan-peter",
				amount: 1e4,
				date: "2026-10-04"
			},
			{
				id: "r-peter-2",
				loanId: "loan-peter",
				amount: 12e3,
				date: "2026-11-04"
			},
			{
				id: "r-david-1",
				loanId: "loan-david",
				amount: 5500,
				date: "2026-11-04"
			}
		],
		disbursements: [],
		carriedWelfare: 0
	};
}
function uid(prefix) {
	return `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-3)}`;
}
function pick(state) {
	return {
		rules: state.rules,
		members: state.members,
		meetings: state.meetings,
		contributions: state.contributions,
		loans: state.loans,
		repayments: state.repayments,
		disbursements: state.disbursements,
		carriedWelfare: state.carriedWelfare
	};
}
function asWhole(value) {
	if (!Number.isFinite(value)) return null;
	const rounded = Math.round(value);
	if (rounded < 0 || rounded > 1e7) return null;
	return rounded;
}
var useSacco = create()(persist((set, get) => ({
	...seedBooks(),
	setRules: (patch) => {
		set({ rules: cleanRules({
			...get().rules,
			...patch
		}) });
	},
	addMember: (input) => {
		const name = input.name.trim().replace(/\s+/g, " ");
		if (name.length < 2) return {
			ok: false,
			error: "Enter the member's name."
		};
		if (get().members.length >= 40) return {
			ok: false,
			error: "This circle already has 40 accounts."
		};
		const member = {
			id: uid("m"),
			name: name.slice(0, 48),
			phone: input.phone.trim().slice(0, 24),
			role: input.role,
			active: true
		};
		set({ members: [...get().members, member] });
		return { ok: true };
	},
	updateMember: (id, patch) => {
		const current = get().members.find((m) => m.id === id);
		if (!current) return {
			ok: false,
			error: "That member is not in the circle."
		};
		const name = (patch.name ?? current.name).trim().replace(/\s+/g, " ");
		if (name.length < 2) return {
			ok: false,
			error: "Enter the member's name."
		};
		set({ members: get().members.map((m) => m.id === id ? {
			...m,
			name: name.slice(0, 48),
			phone: (patch.phone ?? m.phone).trim().slice(0, 24),
			role: patch.role ?? m.role
		} : m) });
		return { ok: true };
	},
	retireMember: (id) => {
		const books = pick(get());
		if (books.loans.some((loan) => loan.memberId === id && loanAccount(loan, books.repayments).balance > 0)) return {
			ok: false,
			error: "Clear their loan before they leave."
		};
		const active = books.members.filter((m) => m.active);
		if (active.length <= 1 && active.some((m) => m.id === id)) return {
			ok: false,
			error: "A circle needs at least one member."
		};
		set({ members: get().members.map((m) => m.id === id ? {
			...m,
			active: false
		} : m) });
		return { ok: true };
	},
	restoreMember: (id) => {
		set({ members: get().members.map((m) => m.id === id ? {
			...m,
			active: true
		} : m) });
	},
	removeMember: (id) => {
		const books = pick(get());
		const member = books.members.find((m) => m.id === id);
		if (!member) return {
			ok: false,
			error: "That member is not in the circle."
		};
		if (books.contributions.some((c) => c.memberId === id) || books.loans.some((l) => l.memberId === id || l.guarantorId === id)) return {
			ok: false,
			error: "They have a history this cycle. Retire the account instead."
		};
		if (member.active && books.members.filter((m) => m.active).length <= 1) return {
			ok: false,
			error: "A circle needs at least one member."
		};
		set({ members: books.members.filter((m) => m.id !== id) });
		return { ok: true };
	},
	saveSitting: (input) => {
		if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) return {
			ok: false,
			error: "Choose a valid sitting date."
		};
		const books = pick(get());
		const existing = books.meetings.find((m) => m.date === input.date);
		const meetingId = existing?.id ?? uid("meet");
		const touched = new Set(input.lines.map((line) => line.memberId));
		const fresh = input.lines.map((line) => {
			const assessed = assessLine(books.rules, line);
			return {
				id: uid("c"),
				meetingId,
				memberId: line.memberId,
				...assessed
			};
		});
		const meetings = existing ? books.meetings.map((m) => m.id === meetingId ? {
			...m,
			note: input.note.trim().slice(0, 280)
		} : m) : [...books.meetings, {
			id: meetingId,
			date: input.date,
			note: input.note.trim().slice(0, 280)
		}];
		const contributions = [...books.contributions.filter((c) => c.meetingId !== meetingId || !touched.has(c.memberId)), ...fresh];
		if (totals({
			...books,
			meetings,
			contributions
		}).cash < 0) return {
			ok: false,
			error: "That would take the box below zero. Loans already out depend on this cash."
		};
		set({
			meetings,
			contributions
		});
		return { ok: true };
	},
	removeSitting: (meetingId) => {
		const books = pick(get());
		if (!books.meetings.some((m) => m.id === meetingId)) return {
			ok: false,
			error: "That sitting is not in the book."
		};
		const next = {
			...books,
			meetings: books.meetings.filter((m) => m.id !== meetingId),
			contributions: books.contributions.filter((c) => c.meetingId !== meetingId)
		};
		if (totals(next).cash < 0) return {
			ok: false,
			error: "Removing this sitting would leave the loans short of cash."
		};
		set({
			meetings: next.meetings,
			contributions: next.contributions
		});
		return { ok: true };
	},
	issueLoan: (input) => {
		const books = pick(get());
		const member = books.members.find((m) => m.id === input.memberId && m.active);
		if (!member) return {
			ok: false,
			error: "Choose a member who is still in the circle."
		};
		const principal = asWhole(input.principal);
		if (principal === null || principal <= 0) return {
			ok: false,
			error: "Enter how much to lend."
		};
		const room = loanRoom(books, member.id);
		if (principal > room.room) {
			if (room.reason) return {
				ok: false,
				error: room.reason
			};
			return {
				ok: false,
				error: `The most they can take is ${room.room.toLocaleString("en")}.`
			};
		}
		let guarantorId = input.guarantorId;
		if (books.rules.requireGuarantor) {
			if (!guarantorId || guarantorId === member.id) return {
				ok: false,
				error: "Choose a guarantor other than the borrower."
			};
			const guarantor = books.members.find((m) => m.id === guarantorId && m.active);
			if (!guarantor) return {
				ok: false,
				error: "Choose a guarantor who is still in the circle."
			};
			if (memberShares(books, guarantor.id) <= 0) return {
				ok: false,
				error: "The guarantor needs to hold shares."
			};
		} else if (!guarantorId || guarantorId === member.id) guarantorId = null;
		const term = asWhole(input.termMeetings);
		if (term === null || term < 1) return {
			ok: false,
			error: "Set a term of at least one sitting."
		};
		const purpose = input.purpose.trim().slice(0, 80) || "General";
		const issuedOn = /^\d{4}-\d{2}-\d{2}$/.test(input.issuedOn) ? input.issuedOn : todayIso();
		set({ loans: [...books.loans, {
			id: uid("loan"),
			memberId: member.id,
			guarantorId,
			principal,
			interestPercent: books.rules.interestPercent,
			termMeetings: term,
			purpose,
			issuedOn
		}] });
		return { ok: true };
	},
	repay: (input) => {
		const books = pick(get());
		const loan = books.loans.find((l) => l.id === input.loanId);
		if (!loan) return {
			ok: false,
			error: "That loan is not in the book."
		};
		const account = loanAccount(loan, books.repayments);
		if (account.cleared) return {
			ok: false,
			error: "This loan is already cleared."
		};
		const amount = asWhole(input.amount);
		if (amount === null || amount <= 0) return {
			ok: false,
			error: "Enter the amount received."
		};
		if (amount > account.balance) return {
			ok: false,
			error: "That is more than they still owe."
		};
		const date = /^\d{4}-\d{2}-\d{2}$/.test(input.date) ? input.date : todayIso();
		set({ repayments: [...books.repayments, {
			id: uid("r"),
			loanId: loan.id,
			amount,
			date
		}] });
		return { ok: true };
	},
	closeCycle: () => {
		const books = pick(get());
		const blockers = closeBlockers(books);
		if (blockers.some((b) => b.kind === "loan")) return {
			ok: false,
			error: "Clear every open loan before the payout."
		};
		if (blockers.some((b) => b.kind === "empty")) return {
			ok: false,
			error: "Nothing has been contributed this cycle."
		};
		const settled = settlement(books);
		const closedOn = todayIso();
		const disbursement = {
			id: uid("pay"),
			closedOn,
			cycleStart: books.rules.cycleStart,
			cycleMonths: books.rules.cycleMonths,
			groupName: books.rules.groupName,
			interestPool: settled.interestPool,
			retainedWelfare: settled.retained,
			paidOut: settled.paidOut,
			lines: settled.lines
		};
		set({
			meetings: [],
			contributions: [],
			loans: [],
			repayments: [],
			carriedWelfare: books.carriedWelfare + settled.retained,
			disbursements: [disbursement, ...books.disbursements],
			rules: {
				...books.rules,
				cycleStart: closedOn
			}
		});
		return {
			ok: true,
			disbursement
		};
	},
	resetDemo: () => {
		const fresh = seedBooks();
		set({
			rules: fresh.rules,
			members: fresh.members,
			meetings: fresh.meetings,
			contributions: fresh.contributions,
			loans: fresh.loans,
			repayments: fresh.repayments,
			disbursements: fresh.disbursements,
			carriedWelfare: fresh.carriedWelfare
		});
	}
}), {
	name: "umoja-circle-v1",
	skipHydration: true,
	partialize: (state) => ({
		rules: state.rules,
		members: state.members,
		meetings: state.meetings,
		contributions: state.contributions,
		loans: state.loans,
		repayments: state.repayments,
		disbursements: state.disbursements,
		carriedWelfare: state.carriedWelfare
	}),
	merge: (persisted, current) => {
		const saved = persisted ?? {};
		if (!saved.rules || !saved.members) return current;
		return {
			...current,
			rules: cleanRules({
				...defaultRules(),
				...saved.rules
			}),
			members: saved.members,
			meetings: saved.meetings ?? [],
			contributions: saved.contributions ?? [],
			loans: saved.loans ?? [],
			repayments: saved.repayments ?? [],
			disbursements: saved.disbursements ?? [],
			carriedWelfare: saved.carriedWelfare ?? 0
		};
	}
}));
function useBooks() {
	return useSacco(useShallow((state) => ({
		rules: state.rules,
		members: state.members,
		meetings: state.meetings,
		contributions: state.contributions,
		loans: state.loans,
		repayments: state.repayments,
		disbursements: state.disbursements,
		carriedWelfare: state.carriedWelfare
	})));
}
function cn(...values) {
	return twMerge(clsx(values));
}
var TONES = [
	"bg-forest text-on-forest",
	"bg-forest-deep text-on-forest",
	"bg-clay text-on-forest",
	"bg-moss text-forest"
];
function Money({ amount, currency, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("tabular-nums", className),
		children: formatMoney(amount, currency)
	});
}
function Avatar({ name, id, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("grid size-11 shrink-0 place-items-center rounded-full text-sm font-medium", TONES[toneIndex(id)], className),
		"aria-hidden": "true",
		children: initials(name)
	});
}
function Button({ variant = "primary", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-4 text-base font-medium transition-colors disabled:opacity-50", variant === "primary" && "bg-forest text-on-forest md:hover:bg-forest-deep", variant === "quiet" && "bg-moss text-forest", variant === "ghost" && "bg-transparent text-ink", variant === "danger" && "bg-clay-soft text-clay-ink", className),
		...props
	});
}
var fieldClass = "h-12 w-full rounded-xl border border-line bg-cream px-3 text-base outline-none";
function Field({ label, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mb-1.5 block text-sm font-medium",
				children: label
			}),
			children,
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1.5 block text-sm text-muted",
				children: hint
			}) : null
		]
	});
}
function NumberField({ value, onCommit, allowDecimal = false, labelledBy }) {
	const [text, setText] = (0, import_react.useState)(String(value));
	const [focused, setFocused] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!focused) setText(String(value));
	}, [value, focused]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		"aria-labelledby": labelledBy,
		inputMode: allowDecimal ? "decimal" : "numeric",
		className: fieldClass,
		value: text,
		autoComplete: "off",
		onFocus: () => setFocused(true),
		onChange: (event) => setText(event.target.value),
		onBlur: () => {
			setFocused(false);
			const parsed = Number(text);
			if (text.trim() === "" || !Number.isFinite(parsed)) {
				setText(String(value));
				return;
			}
			onCommit(parsed);
		}
	});
}
function Segment({ value, options, onChange, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "radiogroup",
		"aria-label": label,
		className: cn("grid gap-1 rounded-2xl bg-cream p-1", options.length === 4 ? "grid-cols-2" : options.length === 2 ? "grid-cols-2" : "grid-cols-3"),
		children: options.map((option) => {
			const selected = option.value === value;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "radio",
				"aria-checked": selected,
				onClick: () => onChange(option.value),
				className: cn("min-h-11 rounded-xl px-2 text-sm font-medium", selected ? "bg-paper text-ink" : "text-muted"),
				children: option.label
			}, String(option.value));
		})
	});
}
function ToggleRow({ label, hint, checked, onChange }) {
	const id = (0, import_react.useId)();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			htmlFor: id,
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-medium",
				children: label
			}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 block text-sm text-muted",
				children: hint
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			id,
			type: "button",
			role: "switch",
			"aria-checked": checked,
			onClick: () => onChange(!checked),
			className: cn("relative h-7 w-12 shrink-0 rounded-full transition-colors", checked ? "bg-forest" : "bg-line"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("absolute top-0.5 size-6 rounded-full bg-paper", checked ? "right-0.5" : "left-0.5") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: label
			})]
		})]
	});
}
function Sheet({ open, title, onClose, children }) {
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (event) => {
			if (event.key === "Escape") onClose();
		};
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = previous;
			window.removeEventListener("keydown", onKey);
		};
	}, [open, onClose]);
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center md:items-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "absolute inset-0 bg-ink/40",
			"aria-label": "Close",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": title,
			className: "relative z-10 max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl bg-paper px-5 pt-4 pb-8 md:max-w-md md:rounded-3xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "grid size-11 place-items-center rounded-full text-ink",
					"aria-label": "Close",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				})]
			}), children]
		})]
	});
}
function Notice({ tone = "clay", children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("rounded-2xl px-4 py-3 text-sm leading-relaxed", tone === "clay" ? "bg-clay-soft text-clay-ink" : "bg-moss text-forest"),
		children
	});
}
var HydratedContext = (0, import_react.createContext)(false);
function useHydrated() {
	return (0, import_react.useContext)(HydratedContext);
}
var NAV = [
	{
		to: "/",
		label: "Circle",
		icon: Landmark
	},
	{
		to: "/meet",
		label: "Sitting",
		icon: CalendarCheck
	},
	{
		to: "/loans",
		label: "Credit",
		icon: HandCoins
	},
	{
		to: "/members",
		label: "People",
		icon: Users
	},
	{
		to: "/cycle",
		label: "Payout",
		icon: Wallet
	}
];
function isActive(path, to) {
	if (to === "/") return path === "/";
	return path === to || path.startsWith(`${to}/`);
}
function Shell({ title, hideTitleOnMobile = false, back, children }) {
	const [ready, setReady] = (0, import_react.useState)(false);
	const path = useRouterState({ select: (state) => state.location.pathname });
	const books = useBooks();
	const groupName = books.rules.groupName.trim() || "Your circle";
	const payoutReady = nextOpenDate(books.rules, books.meetings) === null && closeBlockers(books).length === 0;
	(0, import_react.useEffect)(() => {
		let live = true;
		Promise.resolve(useSacco.persist.rehydrate()).then(() => {
			if (live) setReady(true);
		});
		return () => {
			live = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HydratedContext.Provider, {
		value: ready,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-dvh bg-cream text-ink",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex min-h-dvh w-full max-w-6xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-line bg-paper px-4 py-6 md:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "px-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-serif text-3xl leading-none text-forest",
								children: "Bank Mkhonde"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block truncate text-sm text-muted",
								children: groupName
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "mt-8 flex flex-col gap-1",
							"aria-label": "Circle",
							children: NAV.map((item) => {
								const active = isActive(path, item.to);
								const Icon = item.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: item.to,
									"aria-current": active ? "page" : void 0,
									className: cn("flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium", active ? "bg-moss text-forest" : "text-ink"),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" }),
										item.label,
										item.to === "/cycle" && payoutReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto size-2 rounded-full bg-clay",
											"aria-label": "Ready to pay out"
										}) : null
									]
								}, item.to);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/rules",
							"aria-current": path === "/rules" ? "page" : void 0,
							className: cn("mt-2 flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium", path === "/rules" ? "bg-moss text-forest" : "text-ink"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-5" }), "Terms"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-auto px-3 text-sm text-muted",
							children: "A circle that saves, lends, and pays out together."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-1 flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "sticky top-0 z-30 flex h-14 items-center justify-between bg-cream/95 px-4 backdrop-blur md:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-serif text-xl leading-none text-forest",
								children: "Bank Mkhonde"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-xs text-muted",
								children: groupName
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/rules",
							"aria-label": "Circle terms",
							"aria-current": path === "/rules" ? "page" : void 0,
							className: "grid size-11 place-items-center rounded-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
						className: "mx-auto w-full max-w-xl self-center px-4 pt-2 pb-28 md:px-8 md:pt-8 md:pb-16",
						children: [
							back ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: back.to,
								className: "inline-flex min-h-11 items-center gap-1 text-sm font-medium text-forest",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), back.label]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: cn("font-serif text-3xl", hideTitleOnMobile ? "sr-only" : back ? "pt-1" : "pt-1"),
								children: title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cn(!hideTitleOnMobile && "mt-4"),
								children
							})
						]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper md:hidden",
				"aria-label": "Circle",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-16 grid-cols-5",
					children: NAV.map((item) => {
						const active = isActive(path, item.to);
						const Icon = item.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							"aria-current": active ? "page" : void 0,
							className: cn("relative flex flex-col items-center justify-center gap-0.5 text-xs font-medium", active ? "text-forest" : "text-muted"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" }),
								item.label,
								item.to === "/cycle" && payoutReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-2 right-4 size-2 rounded-full bg-clay" }) : null
							]
						}, item.to);
					})
				})
			})]
		})
	});
}
//#endregion
export { payoutSentence as A, useSacco as B, meetingInflow as C, memberShares as D, memberShareCount as E, sortMembers as F, todayIso as I, totals as L, scheduledDates as M, seedBooks as N, memberSocial as O, settlement as P, useBooks as R, loanableCash as S, memberOwed as T, fieldClass as _, Money as a, loanAccount as b, ROLE_LABEL as c, Shell as d, ToggleRow as f, cycleEnd as g, constitution as h, Field as i, reservedWelfare as j, nextOpenDate as k, Segment as l, closeBlockers as m, Button as n, Notice as o, assessLine as p, CURRENCIES as r, NumberField as s, Avatar as t, Sheet as u, formatDay as v, memberName as w, loanRoom as x, formatMoney as y, useHydrated as z };
