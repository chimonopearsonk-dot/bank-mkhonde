import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Shell } from "@/components/sacco/shell";
import { Avatar, Button, fieldClass, Field, Money, Notice, Segment, Sheet } from "@/components/sacco/ui";
import {
  formatDay,
  loanAccount,
  memberShareCount,
  memberShares,
  memberSocial,
  ROLE_LABEL,
  type Role,
} from "@/lib/sacco/engine";
import { useBooks, useSacco } from "@/lib/sacco/store";

export const Route = createFileRoute("/members/$memberId")({ component: MemberPage });

const ROLES: { value: Role; label: string }[] = [
  { value: "chair", label: "Chair" },
  { value: "treasurer", label: "Treasurer" },
  { value: "secretary", label: "Secretary" },
  { value: "member", label: "Member" },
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
  const [editing, setEditing] = useState(false);
  const [retiring, setRetiring] = useState(false);
  const [name, setName] = useState(member?.name ?? "");
  const [phone, setPhone] = useState(member?.phone ?? "");
  const [role, setRole] = useState<Role>(member?.role ?? "member");
  const [error, setError] = useState<string | null>(null);

  if (!member) {
    return (
      <Shell title="Member" back={{ to: "/members", label: "People" }}>
        <Notice>This person is not in the circle.</Notice>
      </Shell>
    );
  }

  const currency = books.rules.currency;
  const shares = memberShares(books, member.id);
  const social = memberSocial(books, member.id);
  const count = memberShareCount(books, member.id);
  const loans = books.loans.filter((loan) => loan.memberId === member.id);
  const owed = loans.reduce((sum, loan) => sum + loanAccount(loan, books.repayments).balance, 0);
  const hasHistory =
    books.contributions.some((c) => c.memberId === member.id) ||
    books.loans.some((loan) => loan.memberId === member.id || loan.guarantorId === member.id);

  type Event = {
    key: string;
    date: string;
    order: number;
    title: string;
    detail: string;
    amount: number;
    tone: "in" | "out" | "fine";
  };
  const events: Event[] = [];
  for (const contribution of books.contributions.filter((c) => c.memberId === member.id)) {
    const meeting = books.meetings.find((item) => item.id === contribution.meetingId);
    const date = meeting?.date ?? books.rules.cycleStart;
    events.push({
      key: contribution.id,
      date,
      order: 1,
      title: contribution.absent ? "Missed the sitting" : `Bought ${contribution.shares} shares`,
      detail: contribution.absent
        ? "Absence fine"
        : contribution.socialAmount > 0
          ? "Includes the social fund"
          : "Shares only",
      amount: contribution.shareAmount + contribution.socialAmount + contribution.penaltyAmount,
      tone: contribution.absent ? "fine" : "in",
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
      tone: "out",
    });
    for (const repayment of books.repayments.filter((item) => item.loanId === loan.id)) {
      events.push({
        key: repayment.id,
        date: repayment.date,
        order: 3,
        title: "Repayment",
        detail: loan.purpose,
        amount: repayment.amount,
        tone: "in",
      });
    }
  }
  events.sort((a, b) => b.date.localeCompare(a.date) || b.order - a.order);

  return (
    <Shell title={member.name} back={{ to: "/members", label: "People" }}>
      <div className="flex items-center gap-3">
        <Avatar name={member.name} id={member.id} />
        <div>
          <p className="text-sm text-muted">{ROLE_LABEL[member.role]}</p>
          {member.phone ? (
            <a className="text-sm font-medium text-forest" href={`tel:${member.phone.replace(/\s+/g, "")}`}>
              {member.phone}
            </a>
          ) : (
            <p className="text-sm text-muted">No phone on the account</p>
          )}
        </div>
      </div>
      {!member.active ? (
        <div className="mt-3">
          <Notice>Retired from the circle. Their history stays in the book.</Notice>
        </div>
      ) : null}

      <ul className="mt-4 grid grid-cols-3 gap-2">
        <li className="rounded-2xl border border-line bg-paper p-3">
          <p className="text-xs text-muted">Shares</p>
          <p className="mt-1 text-sm font-medium">
            <Money amount={shares} currency={currency} />
          </p>
          <p className="text-xs text-muted">{count}</p>
        </li>
        <li className="rounded-2xl border border-line bg-paper p-3">
          <p className="text-xs text-muted">Social</p>
          <p className="mt-1 text-sm font-medium">
            <Money amount={social} currency={currency} />
          </p>
        </li>
        <li className="rounded-2xl border border-line bg-paper p-3">
          <p className="text-xs text-muted">Owes</p>
          <p className={owed > 0 ? "mt-1 text-sm font-medium text-clay-ink" : "mt-1 text-sm font-medium"}>
            <Money amount={owed} currency={currency} />
          </p>
        </li>
      </ul>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          variant="quiet"
          onClick={() => {
            setName(member.name);
            setPhone(member.phone);
            setRole(member.role);
            setError(null);
            setEditing(true);
          }}
        >
          Edit account
        </Button>
        {member.active ? (
          <Button
            variant="ghost"
            onClick={() => {
              setError(null);
              setRetiring(true);
            }}
          >
            Retire
          </Button>
        ) : (
          <Button variant="quiet" onClick={() => restoreMember(member.id)}>
            Restore
          </Button>
        )}
      </div>

      <h2 className="mt-8 font-serif text-2xl">Passbook</h2>
      {events.length === 0 ? (
        <p className="mt-2 text-sm text-muted">Nothing recorded yet this cycle.</p>
      ) : (
        <ol className="mt-3 overflow-hidden rounded-3xl border border-line bg-paper">
          {events.map((event) => (
            <li
              key={event.key}
              className="flex items-start justify-between gap-3 border-b border-line px-4 py-3 last:border-b-0"
            >
              <div className="min-w-0">
                <p className="font-medium">{event.title}</p>
                <p className="text-sm text-muted">
                  {formatDay(event.date, "d MMM")} · {event.detail}
                </p>
              </div>
              <p
                className={
                  event.tone === "out" ? "shrink-0 font-medium text-clay-ink" : "shrink-0 font-medium text-forest"
                }
              >
                {event.tone === "out" ? "−" : "+"}
                <Money amount={event.amount} currency={currency} />
              </p>
            </li>
          ))}
        </ol>
      )}

      {!hasHistory ? (
        <button
          type="button"
          className="mt-4 min-h-11 text-sm font-medium text-clay-ink"
          onClick={() => {
            const result = removeMember(member.id);
            if (!result.ok) {
              setError(result.error);
              return;
            }
            void navigate({ to: "/members" });
          }}
        >
          Remove account
        </button>
      ) : null}
      {error && !editing && !retiring ? (
        <div className="mt-3" role="alert">
          <Notice>{error}</Notice>
        </div>
      ) : null}

      <Sheet open={editing} title="Edit account" onClose={() => setEditing(false)}>
        <div className="flex flex-col gap-3">
          <Field label="Name">
            <input className={fieldClass} value={name} maxLength={48} onChange={(event) => setName(event.target.value)} />
          </Field>
          <Field label="Phone">
            <input
              className={fieldClass}
              type="tel"
              value={phone}
              maxLength={24}
              onChange={(event) => setPhone(event.target.value)}
            />
          </Field>
          <div>
            <p className="mb-1.5 text-sm font-medium">Role</p>
            <Segment label="Role" value={role} options={ROLES} onChange={setRole} />
          </div>
        </div>
        {error ? (
          <div className="mt-3" role="alert">
            <Notice>{error}</Notice>
          </div>
        ) : null}
        <Button
          className="mt-4 w-full"
          onClick={() => {
            const result = updateMember(member.id, { name, phone, role });
            if (!result.ok) {
              setError(result.error);
              return;
            }
            setEditing(false);
          }}
        >
          Save account
        </Button>
      </Sheet>

      <Sheet open={retiring} title="Retire this account" onClose={() => setRetiring(false)}>
        <p className="text-sm text-muted">
          {member.name} leaves the sittings. Shares already bought this cycle still come back at payout.
        </p>
        {error ? (
          <div className="mt-3" role="alert">
            <Notice>{error}</Notice>
          </div>
        ) : null}
        <Button
          className="mt-4 w-full"
          variant="danger"
          onClick={() => {
            const result = retireMember(member.id);
            if (!result.ok) {
              setError(result.error);
              return;
            }
            setRetiring(false);
          }}
        >
          Retire from the circle
        </Button>
      </Sheet>
    </Shell>
  );
}
