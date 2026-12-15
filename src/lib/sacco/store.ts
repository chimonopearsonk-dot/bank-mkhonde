import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useShallow } from "zustand/react/shallow";
import {
  assessLine,
  cleanRules,
  closeBlockers,
  defaultRules,
  loanAccount,
  loanRoom,
  memberShares,
  seedBooks,
  settlement,
  todayIso,
  totals,
  uid,
  type Books,
  type Disbursement,
  type DraftLine,
  type Member,
  type Role,
  type Rules,
} from "@/lib/sacco/engine";

export type ActionResult = { ok: true } | { ok: false; error: string };
export type CloseResult = { ok: true; disbursement: Disbursement } | { ok: false; error: string };

type Actions = {
  setRules: (patch: Partial<Rules>) => void;
  addMember: (input: { name: string; phone: string; role: Role }) => ActionResult;
  updateMember: (id: string, patch: { name?: string; phone?: string; role?: Role }) => ActionResult;
  retireMember: (id: string) => ActionResult;
  restoreMember: (id: string) => void;
  removeMember: (id: string) => ActionResult;
  saveSitting: (input: { date: string; note: string; lines: DraftLine[] }) => ActionResult;
  removeSitting: (meetingId: string) => ActionResult;
  issueLoan: (input: {
    memberId: string;
    guarantorId: string | null;
    principal: number;
    purpose: string;
    termMeetings: number;
    issuedOn: string;
  }) => ActionResult;
  repay: (input: { loanId: string; amount: number; date: string }) => ActionResult;
  closeCycle: () => CloseResult;
  resetDemo: () => void;
};

export type SaccoState = Books & Actions;

function pick(state: SaccoState): Books {
  return {
    rules: state.rules,
    members: state.members,
    meetings: state.meetings,
    contributions: state.contributions,
    loans: state.loans,
    repayments: state.repayments,
    disbursements: state.disbursements,
    carriedWelfare: state.carriedWelfare,
  };
}

function asWhole(value: number): number | null {
  if (!Number.isFinite(value)) return null;
  const rounded = Math.round(value);
  if (rounded < 0 || rounded > 10_000_000) return null;
  return rounded;
}

export const useSacco = create<SaccoState>()(
  persist(
    (set, get) => ({
      ...seedBooks(),
      setRules: (patch) => {
        const next = cleanRules({ ...get().rules, ...patch });
        set({ rules: next });
      },
      addMember: (input) => {
        const name = input.name.trim().replace(/\s+/g, " ");
        if (name.length < 2) return { ok: false, error: "Enter the member's name." };
        if (get().members.length >= 40) {
          return { ok: false, error: "This circle already has 40 accounts." };
        }
        const member: Member = {
          id: uid("m"),
          name: name.slice(0, 48),
          phone: input.phone.trim().slice(0, 24),
          role: input.role,
          active: true,
        };
        set({ members: [...get().members, member] });
        return { ok: true };
      },
      updateMember: (id, patch) => {
        const current = get().members.find((m) => m.id === id);
        if (!current) return { ok: false, error: "That member is not in the circle." };
        const name = (patch.name ?? current.name).trim().replace(/\s+/g, " ");
        if (name.length < 2) return { ok: false, error: "Enter the member's name." };
        set({
          members: get().members.map((m) =>
            m.id === id
              ? {
                  ...m,
                  name: name.slice(0, 48),
                  phone: (patch.phone ?? m.phone).trim().slice(0, 24),
                  role: patch.role ?? m.role,
                }
              : m,
          ),
        });
        return { ok: true };
      },
      retireMember: (id) => {
        const books = pick(get());
        if (books.loans.some((loan) => loan.memberId === id && loanAccount(loan, books.repayments).balance > 0)) {
          return { ok: false, error: "Clear their loan before they leave." };
        }
        const active = books.members.filter((m) => m.active);
        if (active.length <= 1 && active.some((m) => m.id === id)) {
          return { ok: false, error: "A circle needs at least one member." };
        }
        set({
          members: get().members.map((m) => (m.id === id ? { ...m, active: false } : m)),
        });
        return { ok: true };
      },
      restoreMember: (id) => {
        set({
          members: get().members.map((m) => (m.id === id ? { ...m, active: true } : m)),
        });
      },
      removeMember: (id) => {
        const books = pick(get());
        const member = books.members.find((m) => m.id === id);
        if (!member) return { ok: false, error: "That member is not in the circle." };
        const hasHistory =
          books.contributions.some((c) => c.memberId === id) ||
          books.loans.some((l) => l.memberId === id || l.guarantorId === id);
        if (hasHistory) {
          return { ok: false, error: "They have a history this cycle. Retire the account instead." };
        }
        if (member.active && books.members.filter((m) => m.active).length <= 1) {
          return { ok: false, error: "A circle needs at least one member." };
        }
        set({ members: books.members.filter((m) => m.id !== id) });
        return { ok: true };
      },
      saveSitting: (input) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
          return { ok: false, error: "Choose a valid sitting date." };
        }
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
            ...assessed,
          };
        });
        const meetings = existing
          ? books.meetings.map((m) =>
              m.id === meetingId ? { ...m, note: input.note.trim().slice(0, 280) } : m,
            )
          : [
              ...books.meetings,
              { id: meetingId, date: input.date, note: input.note.trim().slice(0, 280) },
            ];
        const contributions = [
          ...books.contributions.filter((c) => c.meetingId !== meetingId || !touched.has(c.memberId)),
          ...fresh,
        ];
        const next: Books = { ...books, meetings, contributions };
        if (totals(next).cash < 0) {
          return {
            ok: false,
            error: "That would take the box below zero. Loans already out depend on this cash.",
          };
        }
        set({ meetings, contributions });
        return { ok: true };
      },
      removeSitting: (meetingId) => {
        const books = pick(get());
        if (!books.meetings.some((m) => m.id === meetingId)) {
          return { ok: false, error: "That sitting is not in the book." };
        }
        const next: Books = {
          ...books,
          meetings: books.meetings.filter((m) => m.id !== meetingId),
          contributions: books.contributions.filter((c) => c.meetingId !== meetingId),
        };
        if (totals(next).cash < 0) {
          return {
            ok: false,
            error: "Removing this sitting would leave the loans short of cash.",
          };
        }
        set({ meetings: next.meetings, contributions: next.contributions });
        return { ok: true };
      },
      issueLoan: (input) => {
        const books = pick(get());
        const member = books.members.find((m) => m.id === input.memberId && m.active);
        if (!member) return { ok: false, error: "Choose a member who is still in the circle." };
        const principal = asWhole(input.principal);
        if (principal === null || principal <= 0) {
          return { ok: false, error: "Enter how much to lend." };
        }
        const room = loanRoom(books, member.id);
        if (principal > room.room) {
          if (room.reason) return { ok: false, error: room.reason };
          return {
            ok: false,
            error: `The most they can take is ${room.room.toLocaleString("en")}.`,
          };
        }
        let guarantorId: string | null = input.guarantorId;
        if (books.rules.requireGuarantor) {
          if (!guarantorId || guarantorId === member.id) {
            return { ok: false, error: "Choose a guarantor other than the borrower." };
          }
          const guarantor = books.members.find((m) => m.id === guarantorId && m.active);
          if (!guarantor) return { ok: false, error: "Choose a guarantor who is still in the circle." };
          if (memberShares(books, guarantor.id) <= 0) {
            return { ok: false, error: "The guarantor needs to hold shares." };
          }
        } else if (!guarantorId || guarantorId === member.id) {
          guarantorId = null;
        }
        const term = asWhole(input.termMeetings);
        if (term === null || term < 1) return { ok: false, error: "Set a term of at least one sitting." };
        const purpose = input.purpose.trim().slice(0, 80) || "General";
        const issuedOn = /^\d{4}-\d{2}-\d{2}$/.test(input.issuedOn) ? input.issuedOn : todayIso();
        set({
          loans: [
            ...books.loans,
            {
              id: uid("loan"),
              memberId: member.id,
              guarantorId: guarantorId,
              principal,
              interestPercent: books.rules.interestPercent,
              termMeetings: term,
              purpose,
              issuedOn,
            },
          ],
        });
        return { ok: true };
      },
      repay: (input) => {
        const books = pick(get());
        const loan = books.loans.find((l) => l.id === input.loanId);
        if (!loan) return { ok: false, error: "That loan is not in the book." };
        const account = loanAccount(loan, books.repayments);
        if (account.cleared) return { ok: false, error: "This loan is already cleared." };
        const amount = asWhole(input.amount);
        if (amount === null || amount <= 0) return { ok: false, error: "Enter the amount received." };
        if (amount > account.balance) {
          return { ok: false, error: "That is more than they still owe." };
        }
        const date = /^\d{4}-\d{2}-\d{2}$/.test(input.date) ? input.date : todayIso();
        set({
          repayments: [...books.repayments, { id: uid("r"), loanId: loan.id, amount, date }],
        });
        return { ok: true };
      },
      closeCycle: () => {
        const books = pick(get());
        const blockers = closeBlockers(books);
        if (blockers.some((b) => b.kind === "loan")) {
          return { ok: false, error: "Clear every open loan before the payout." };
        }
        if (blockers.some((b) => b.kind === "empty")) {
          return { ok: false, error: "Nothing has been contributed this cycle." };
        }
        const settled = settlement(books);
        const closedOn = todayIso();
        const disbursement: Disbursement = {
          id: uid("pay"),
          closedOn,
          cycleStart: books.rules.cycleStart,
          cycleMonths: books.rules.cycleMonths,
          groupName: books.rules.groupName,
          interestPool: settled.interestPool,
          retainedWelfare: settled.retained,
          paidOut: settled.paidOut,
          lines: settled.lines,
        };
        set({
          meetings: [],
          contributions: [],
          loans: [],
          repayments: [],
          carriedWelfare: books.carriedWelfare + settled.retained,
          disbursements: [disbursement, ...books.disbursements],
          rules: { ...books.rules, cycleStart: closedOn },
        });
        return { ok: true, disbursement };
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
          carriedWelfare: fresh.carriedWelfare,
        });
      },
    }),
    {
      name: "bank-mkhonde-v1",
      skipHydration: true,
      partialize: (state) => ({
        rules: state.rules,
        members: state.members,
        meetings: state.meetings,
        contributions: state.contributions,
        loans: state.loans,
        repayments: state.repayments,
        disbursements: state.disbursements,
        carriedWelfare: state.carriedWelfare,
      }),
      merge: (persisted, current) => {
        const saved = (persisted ?? {}) as Partial<Books>;
        if (!saved.rules || !saved.members) return current;
        return {
          ...current,
          rules: cleanRules({ ...defaultRules(), ...saved.rules }),
          members: saved.members,
          meetings: saved.meetings ?? [],
          contributions: saved.contributions ?? [],
          loans: saved.loans ?? [],
          repayments: saved.repayments ?? [],
          disbursements: saved.disbursements ?? [],
          carriedWelfare: saved.carriedWelfare ?? 0,
        };
      },
    },
  ),
);

export function useBooks(): Books {
  return useSacco(
    useShallow((state) => ({
      rules: state.rules,
      members: state.members,
      meetings: state.meetings,
      contributions: state.contributions,
      loans: state.loans,
      repayments: state.repayments,
      disbursements: state.disbursements,
      carriedWelfare: state.carriedWelfare,
    })),
  );
}

