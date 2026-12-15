import { addDays, addMonths, differenceInCalendarDays, format } from "date-fns";

export type Role = "chair" | "treasurer" | "secretary" | "member";
export type Interval = "weekly" | "biweekly" | "monthly";
export type SocialPolicy = "return" | "welfare";
export type InterestSplit = "by-shares" | "equal" | "by-time";

export type Rules = {
  groupName: string;
  currency: string;
  meetingInterval: Interval;
  cycleMonths: 3 | 6 | 12;
  cycleStart: string;
  shareUnit: number;
  minShares: number;
  socialAmount: number;
  socialPolicy: SocialPolicy;
  interestPercent: number;
  maxLoanMultiple: number;
  defaultLoanMeetings: number;
  requireGuarantor: boolean;
  penaltyAmount: number;
  penaltyOnAbsence: boolean;
  penaltyOnShortfall: boolean;
  interestSplit: InterestSplit;
  reserveWelfare: boolean;
};

export type Member = {
  id: string;
  name: string;
  phone: string;
  role: Role;
  active: boolean;
};

export type Meeting = {
  id: string;
  date: string;
  note: string;
};

export type Contribution = {
  id: string;
  meetingId: string;
  memberId: string;
  shares: number;
  shareAmount: number;
  socialAmount: number;
  penaltyAmount: number;
  absent: boolean;
};

export type Loan = {
  id: string;
  memberId: string;
  guarantorId: string | null;
  principal: number;
  interestPercent: number;
  termMeetings: number;
  purpose: string;
  issuedOn: string;
};

export type Repayment = {
  id: string;
  loanId: string;
  amount: number;
  date: string;
};

export type PayoutLine = {
  memberId: string;
  name: string;
  shares: number;
  social: number;
  interest: number;
  total: number;
};

export type Disbursement = {
  id: string;
  closedOn: string;
  cycleStart: string;
  cycleMonths: number;
  groupName: string;
  interestPool: number;
  retainedWelfare: number;
  paidOut: number;
  lines: PayoutLine[];
};

export type Books = {
  rules: Rules;
  members: Member[];
  meetings: Meeting[];
  contributions: Contribution[];
  loans: Loan[];
  repayments: Repayment[];
  disbursements: Disbursement[];
  carriedWelfare: number;
};

export type DraftLine = {
  memberId: string;
  shares: number;
  social: number;
  absent: boolean;
};

export type Blocker =
  | { kind: "loan"; loanId: string; memberId: string; balance: number; purpose: string }
  | { kind: "empty" };

export const CURRENCIES: { code: string; label: string }[] = [
  { code: "MWK", label: "Malawian kwacha" },
  { code: "KES", label: "Kenyan shilling" },
  { code: "UGX", label: "Ugandan shilling" },
  { code: "TZS", label: "Tanzanian shilling" },
  { code: "RWF", label: "Rwandan franc" },
  { code: "NGN", label: "Nigerian naira" },
  { code: "GHS", label: "Ghanaian cedi" },
  { code: "ZAR", label: "South African rand" },
  { code: "USD", label: "US dollar" },
  { code: "GBP", label: "British pound" },
  { code: "EUR", label: "Euro" },
];

export const ROLE_LABEL: Record<Role, string> = {
  chair: "Chair",
  treasurer: "Treasurer",
  secretary: "Secretary",
  member: "Member",
};

const ROLE_RANK: Record<Role, number> = {
  chair: 0,
  treasurer: 1,
  secretary: 2,
  member: 3,
};

export function parseDay(iso: string): Date {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(y || 1970, (m || 1) - 1, d || 1);
}

export function formatDay(iso: string, pattern = "d MMM yyyy"): string {
  return format(parseDay(iso), pattern);
}

export function todayIso(): string {
  return format(new Date(), "yyyy-MM-dd");
}

export function isDay(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  return format(parseDay(iso), "yyyy-MM-dd") === iso;
}

export function formatMoney(amount: number, currency: string): string {
  const digits = Number.isInteger(amount) ? 0 : 2;
  const locale = currency === "MWK" ? "en-MW" : "en";
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString("en")}`;
  }
}

export function defaultRules(): Rules {
  return {
    groupName: "Bank Mkhonde",
    currency: "MWK",
    meetingInterval: "monthly",
    cycleMonths: 6,
    cycleStart: "2026-07-04",
    shareUnit: 1000,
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
    reserveWelfare: true,
  };
}

export function cleanRules(input: Rules): Rules {
  const base = defaultRules();
  const whole = (value: number, min: number, max: number, fallback: number) => {
    if (!Number.isFinite(value)) return fallback;
    return Math.min(max, Math.max(min, Math.round(value)));
  };
  const dec = (value: number, min: number, max: number, fallback: number) => {
    if (!Number.isFinite(value)) return fallback;
    const rounded = Math.round(value * 100) / 100;
    return Math.min(max, Math.max(min, rounded));
  };
  const interval: Interval =
    input.meetingInterval === "weekly" || input.meetingInterval === "biweekly"
      ? input.meetingInterval
      : "monthly";
  const cycleMonths: 3 | 6 | 12 =
    input.cycleMonths === 3 || input.cycleMonths === 12 ? input.cycleMonths : 6;
  const split: InterestSplit =
    input.interestSplit === "equal" || input.interestSplit === "by-time"
      ? input.interestSplit
      : "by-shares";
  return {
    groupName: input.groupName.slice(0, 48),
    currency: CURRENCIES.some((c) => c.code === input.currency) ? input.currency : base.currency,
    meetingInterval: interval,
    cycleMonths,
    cycleStart: isDay(input.cycleStart) ? input.cycleStart : base.cycleStart,
    shareUnit: whole(input.shareUnit, 1, 1_000_000, base.shareUnit),
    minShares: whole(input.minShares, 0, 100, base.minShares),
    socialAmount: whole(input.socialAmount, 0, 1_000_000, base.socialAmount),
    socialPolicy: input.socialPolicy === "welfare" ? "welfare" : "return",
    interestPercent: dec(input.interestPercent, 0, 100, base.interestPercent),
    maxLoanMultiple: dec(input.maxLoanMultiple, 0, 20, base.maxLoanMultiple),
    defaultLoanMeetings: whole(input.defaultLoanMeetings, 1, 36, base.defaultLoanMeetings),
    requireGuarantor: Boolean(input.requireGuarantor),
    penaltyAmount: whole(input.penaltyAmount, 0, 1_000_000, base.penaltyAmount),
    penaltyOnAbsence: Boolean(input.penaltyOnAbsence),
    penaltyOnShortfall: Boolean(input.penaltyOnShortfall),
    interestSplit: split,
    reserveWelfare: Boolean(input.reserveWelfare),
  };
}

export function cycleEnd(rules: Rules): string {
  return format(addMonths(parseDay(rules.cycleStart), rules.cycleMonths), "yyyy-MM-dd");
}

export function scheduledDates(rules: Rules): string[] {
  const start = parseDay(rules.cycleStart);
  const end = parseDay(cycleEnd(rules));
  const dates: string[] = [];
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

export function nextOpenDate(rules: Rules, meetings: Meeting[]): string | null {
  const held = new Set(meetings.map((m) => m.date));
  return scheduledDates(rules).find((d) => !held.has(d)) ?? null;
}

export function assessLine(rules: Rules, line: DraftLine) {
  const absent = line.absent;
  const shares = absent ? 0 : Math.max(0, Math.round(line.shares));
  const socialAmount = absent ? 0 : Math.max(0, Math.round(line.social));
  const short = !absent && shares < rules.minShares;
  const fined =
    (absent && rules.penaltyOnAbsence) || (short && rules.penaltyOnShortfall && rules.minShares > 0);
  const penaltyAmount = fined ? rules.penaltyAmount : 0;
  return {
    absent,
    shares,
    shareAmount: shares * rules.shareUnit,
    socialAmount,
    penaltyAmount,
    short,
  };
}

export function loanAccount(loan: Loan, repayments: Repayment[]) {
  const interestDue = Math.round((loan.principal * loan.interestPercent) / 100);
  const totalDue = loan.principal + interestDue;
  const paidRaw = repayments
    .filter((r) => r.loanId === loan.id)
    .reduce((sum, r) => sum + r.amount, 0);
  const paid = Math.min(totalDue, Math.max(0, paidRaw));
  const interestPaid = Math.min(paid, interestDue);
  const principalPaid = paid - interestPaid;
  const balance = totalDue - paid;
  return { interestDue, totalDue, paid, interestPaid, principalPaid, balance, cleared: balance === 0 };
}

export function memberName(books: Books, memberId: string): string {
  return books.members.find((m) => m.id === memberId)?.name ?? "Member";
}

export function sortMembers(members: Member[]): Member[] {
  return [...members].sort(
    (a, b) => ROLE_RANK[a.role] - ROLE_RANK[b.role] || a.name.localeCompare(b.name),
  );
}

export function contributionsOf(books: Books, memberId: string): Contribution[] {
  return books.contributions.filter((c) => c.memberId === memberId);
}

export function memberShares(books: Books, memberId: string): number {
  return contributionsOf(books, memberId).reduce((sum, c) => sum + c.shareAmount, 0);
}

export function memberShareCount(books: Books, memberId: string): number {
  return contributionsOf(books, memberId).reduce((sum, c) => sum + c.shares, 0);
}

export function memberSocial(books: Books, memberId: string): number {
  return contributionsOf(books, memberId).reduce((sum, c) => sum + c.socialAmount, 0);
}

export function memberPrincipalOutstanding(books: Books, memberId: string): number {
  return books.loans
    .filter((l) => l.memberId === memberId)
    .reduce((sum, loan) => {
      const account = loanAccount(loan, books.repayments);
      return sum + (loan.principal - account.principalPaid);
    }, 0);
}

export function memberOwed(books: Books, memberId: string): number {
  return books.loans
    .filter((l) => l.memberId === memberId)
    .reduce((sum, loan) => sum + loanAccount(loan, books.repayments).balance, 0);
}

export type Totals = {
  shareCapital: number;
  social: number;
  penalties: number;
  repaid: number;
  principalIssued: number;
  interestEarned: number;
  principalOutstanding: number;
  owed: number;
  cash: number;
};

export function totals(books: Books): Totals {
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
  const cash =
    shareCapital + social + penalties + repaid - principalIssued + books.carriedWelfare;
  return {
    shareCapital,
    social,
    penalties,
    repaid,
    principalIssued,
    interestEarned,
    principalOutstanding,
    owed,
    cash,
  };
}

export function reservedWelfare(books: Books): number {
  if (!books.rules.reserveWelfare) return 0;
  const kept = books.rules.socialPolicy === "welfare" ? totals(books).social : 0;
  return books.carriedWelfare + kept;
}

export function loanableCash(books: Books): number {
  return Math.max(0, totals(books).cash - reservedWelfare(books));
}

export function loanRoom(books: Books, memberId: string) {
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
  return { shares, outstanding, multipleCap, cash, room, reason };
}

function allocate(pool: number, weights: { id: string; weight: number }[]): Map<string, number> {
  const clean = Math.max(0, Math.round(pool));
  const result = new Map<string, number>();
  const total = weights.reduce((sum, w) => sum + Math.max(0, w.weight), 0);
  if (clean === 0 || total <= 0) {
    for (const w of weights) result.set(w.id, 0);
    return result;
  }
  const rows = weights.map((w) => {
    const exact = (clean * Math.max(0, w.weight)) / total;
    const base = Math.floor(exact);
    return { id: w.id, amount: base, frac: exact - base };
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

export type Settlement = {
  lines: PayoutLine[];
  interestPool: number;
  paidOut: number;
  retained: number;
  socialKept: number;
  interestKept: number;
};

export function settlement(books: Books): Settlement {
  const snap = totals(books);
  const interestPool = snap.interestEarned + snap.penalties;
  const end = parseDay(cycleEnd(books.rules));
  const participants = books.members.filter((member) => {
    if (member.active) return true;
    return memberShares(books, member.id) > 0 || memberSocial(books, member.id) > 0;
  });
  const weights = participants.map((member) => {
    if (books.rules.interestSplit === "equal") {
      return { id: member.id, weight: memberShares(books, member.id) > 0 ? 1 : 0 };
    }
    if (books.rules.interestSplit === "by-time") {
      const weight = contributionsOf(books, member.id).reduce((sum, c) => {
        const meeting = books.meetings.find((m) => m.id === c.meetingId);
        const held = meeting ? Math.max(1, differenceInCalendarDays(end, parseDay(meeting.date))) : 1;
        return sum + c.shareAmount * held;
      }, 0);
      return { id: member.id, weight };
    }
    return { id: member.id, weight: memberShares(books, member.id) };
  });
  const sharesOfPool = allocate(interestPool, weights);
  const lines = participants
    .map((member) => {
      const shares = memberShares(books, member.id);
      const social = books.rules.socialPolicy === "return" ? memberSocial(books, member.id) : 0;
      const interest = sharesOfPool.get(member.id) ?? 0;
      return {
        memberId: member.id,
        name: member.name,
        shares,
        social,
        interest,
        total: shares + social + interest,
      };
    })
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  const paidOut = lines.reduce((sum, line) => sum + line.total, 0);
  const interestAllocated = lines.reduce((sum, line) => sum + line.interest, 0);
  const socialKept = books.rules.socialPolicy === "welfare" ? snap.social : 0;
  const interestKept = interestPool - interestAllocated;
  const retained = socialKept + interestKept;
  return { lines, interestPool, paidOut, retained, socialKept, interestKept };
}

export function audit(books: Books) {
  const snap = totals(books);
  const settled = settlement(books);
  const delta = snap.cash + snap.principalOutstanding - (settled.paidOut + settled.retained);
  return { delta, cash: snap.cash, ...settled, outstanding: snap.principalOutstanding };
}

export function closeBlockers(books: Books): Blocker[] {
  const blockers: Blocker[] = [];
  for (const loan of books.loans) {
    const account = loanAccount(loan, books.repayments);
    if (account.balance > 0) {
      blockers.push({
        kind: "loan",
        loanId: loan.id,
        memberId: loan.memberId,
        balance: account.balance,
        purpose: loan.purpose,
      });
    }
  }
  if (blockers.length === 0) {
    const snap = totals(books);
    if (snap.shareCapital + snap.social + snap.interestEarned + snap.penalties <= 0) {
      blockers.push({ kind: "empty" });
    }
  }
  return blockers;
}

export function meetingInflow(books: Books, meetingId: string): number {
  return books.contributions
    .filter((c) => c.meetingId === meetingId)
    .reduce((sum, c) => sum + c.shareAmount + c.socialAmount + c.penaltyAmount, 0);
}

export function constitution(rules: Rules): string[] {
  const money = (amount: number) => formatMoney(amount, rules.currency);
  const when =
    rules.meetingInterval === "weekly"
      ? "every week"
      : rules.meetingInterval === "biweekly"
        ? "every fortnight"
        : "once a month";
  const socialBit =
    rules.socialAmount > 0 ? `, and ${money(rules.socialAmount)} goes to the social fund` : "";
  const socialFate =
    rules.socialPolicy === "return"
      ? "Social contributions are paid back to the member who made them."
      : "Social contributions stay in the welfare pot and are not paid out.";
  const split =
    rules.interestSplit === "equal"
      ? "Interest and fines are split equally among members who bought shares."
      : rules.interestSplit === "by-time"
        ? "Interest and fines follow how long each share has sat in the box — earlier shares earn more."
        : "Interest and fines are split in proportion to the shares each member bought.";
  const fineParts = [
    rules.penaltyOnAbsence ? "missing a sitting" : "",
    rules.penaltyOnShortfall ? "buying fewer shares than the minimum" : "",
  ].filter(Boolean);
  const fine =
    rules.penaltyAmount > 0 && fineParts.length > 0
      ? `A fine of ${money(rules.penaltyAmount)} is charged for ${fineParts.join(" or ")}. Fines join the pool that is shared out.`
      : "The circle is not charging fines.";
  const guarantor = rules.requireGuarantor
    ? "Every loan needs a guarantor who already holds shares."
    : "A guarantor is not required.";
  const welfare = rules.reserveWelfare
    ? "Money kept as welfare is not lent out."
    : "Welfare money may be lent with the rest of the box.";
  return [
    `${rules.groupName || "This circle"} meets ${when}. A cycle runs for ${rules.cycleMonths} months, then the box is paid out.`,
    `At a sitting, a member buys at least ${rules.minShares} ${rules.minShares === 1 ? "share" : "shares"} at ${money(rules.shareUnit)} each${socialBit}.`,
    `Loans cost ${rules.interestPercent}% flat for the whole term, and nobody may owe more than ${rules.maxLoanMultiple}× the shares they hold. ${guarantor} ${welfare}`,
    fine,
    `At the close, each member is paid the shares they bought. ${socialFate} ${split}`,
  ];
}

export function payoutSentence(rules: Rules): string {
  const social =
    rules.socialPolicy === "return"
      ? "each member is paid back their shares and their social fund"
      : "each member is paid back their shares, and the social fund stays as welfare";
  const split =
    rules.interestSplit === "equal"
      ? "Interest and fines are shared equally among members who bought shares."
      : rules.interestSplit === "by-time"
        ? "Interest and fines favour shares that have been in the box longer."
        : "Interest and fines are shared in proportion to shares.";
  return `When the cycle closes, ${social}. ${split}`;
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  const letters = parts.map((part) => part[0]?.toUpperCase() ?? "").join("");
  return letters || "?";
}

export function toneIndex(id: string): number {
  let hash = 0;
  for (const char of id) hash = (hash + char.charCodeAt(0)) % 4;
  return hash;
}

export function seedBooks(): Books {
  const rules = defaultRules();
  const members: Member[] = [
    { id: "m-amina", name: "Amina Hassan", phone: "+254 712 440 218", role: "chair", active: true },
    { id: "m-joseph", name: "Joseph Kariuki", phone: "+254 722 118 903", role: "treasurer", active: true },
    { id: "m-grace", name: "Grace Wanjiku", phone: "+254 701 552 014", role: "secretary", active: true },
    { id: "m-peter", name: "Peter Otieno", phone: "+254 711 883 620", role: "member", active: true },
    { id: "m-fatma", name: "Fatma Ali", phone: "+254 733 290 441", role: "member", active: true },
    { id: "m-david", name: "David Mwangi", phone: "+254 715 004 772", role: "member", active: true },
    { id: "m-lucy", name: "Lucy Njeri", phone: "+254 720 661 305", role: "member", active: true },
    { id: "m-samuel", name: "Samuel Kipchoge", phone: "+254 707 918 256", role: "member", active: true },
  ];
  const plan: Record<string, number[]> = {
    "m-amina": [2, 2, 3, 2, 2],
    "m-joseph": [3, 3, 3, 2, 3],
    "m-grace": [2, 2, 2, 2, 2],
    "m-peter": [2, 2, 4, 2, 2],
    "m-fatma": [2, 2, 2, 2, 0],
    "m-david": [4, 2, 2, 3, 2],
    "m-lucy": [2, 2, 2, 2, 2],
    "m-samuel": [2, 3, 2, 2, 2],
  };
  const dates = ["2026-07-04", "2026-08-04", "2026-09-04", "2026-10-04", "2026-11-04"];
  const notes: Record<string, string> = {
    "2026-07-04": "First sitting of the cycle. Everyone bought in.",
    "2026-11-04": "Fatma is travelling. The absence fine stands.",
  };
  const meetings: Meeting[] = dates.map((date) => ({
    id: `meet-${date}`,
    date,
    note: notes[date] ?? "",
  }));
  const contributions: Contribution[] = [];
  for (const member of members) {
    const sharesPlan = plan[member.id] ?? [];
    sharesPlan.forEach((shares, index) => {
      const date = dates[index];
      if (!date) return;
      const absent = shares === 0;
      const assessed = assessLine(rules, {
        memberId: member.id,
        shares,
        social: rules.socialAmount,
        absent,
      });
      contributions.push({
        id: `c-${date}-${member.id}`,
        meetingId: `meet-${date}`,
        memberId: member.id,
        ...assessed,
      });
    });
  }
  const loans: Loan[] = [
    {
      id: "loan-lucy",
      memberId: "m-lucy",
      guarantorId: "m-grace",
      principal: 10000,
      interestPercent: 10,
      termMeetings: 3,
      purpose: "School fees",
      issuedOn: "2026-08-04",
    },
    {
      id: "loan-peter",
      memberId: "m-peter",
      guarantorId: "m-amina",
      principal: 20000,
      interestPercent: 10,
      termMeetings: 3,
      purpose: "Shop stock",
      issuedOn: "2026-09-04",
    },
    {
      id: "loan-david",
      memberId: "m-david",
      guarantorId: "m-joseph",
      principal: 15000,
      interestPercent: 10,
      termMeetings: 3,
      purpose: "Boda repair",
      issuedOn: "2026-10-04",
    },
  ];
  const repayments: Repayment[] = [
    { id: "r-lucy-1", loanId: "loan-lucy", amount: 6000, date: "2026-09-04" },
    { id: "r-lucy-2", loanId: "loan-lucy", amount: 5000, date: "2026-10-04" },
    { id: "r-peter-1", loanId: "loan-peter", amount: 10000, date: "2026-10-04" },
    { id: "r-peter-2", loanId: "loan-peter", amount: 12000, date: "2026-11-04" },
    { id: "r-david-1", loanId: "loan-david", amount: 5500, date: "2026-11-04" },
  ];
  return {
    rules,
    members,
    meetings,
    contributions,
    loans,
    repayments,
    disbursements: [],
    carriedWelfare: 0,
  };
}

export function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-3)}`;
}
