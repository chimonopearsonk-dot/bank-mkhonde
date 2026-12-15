import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/sacco/shell";
import { Button, fieldClass, Field, Money, Notice, Sheet } from "@/components/sacco/ui";
import {
  formatDay,
  formatMoney,
  loanAccount,
  loanRoom,
  memberName,
  memberShares,
  sortMembers,
  todayIso,
} from "@/lib/sacco/engine";
import { useBooks, useSacco } from "@/lib/sacco/store";

export const Route = createFileRoute("/loans")({ component: LoansPage });

function LoansPage() {
  const books = useBooks();
  const issueLoan = useSacco((state) => state.issueLoan);
  const repay = useSacco((state) => state.repay);
  const { rules } = books;
  const activeMembers = sortMembers(books.members).filter((member) => member.active);
  const rows = books.loans
    .map((loan) => ({ loan, account: loanAccount(loan, books.repayments) }))
    .sort(
      (a, b) => Number(a.account.cleared) - Number(b.account.cleared) || b.loan.issuedOn.localeCompare(a.loan.issuedOn),
    );

  const [issuing, setIssuing] = useState(false);
  const [memberId, setMemberId] = useState("");
  const [amount, setAmount] = useState("");
  const [purpose, setPurpose] = useState("");
  const [term, setTerm] = useState(String(rules.defaultLoanMeetings));
  const [guarantorId, setGuarantorId] = useState("");
  const [issuedOn, setIssuedOn] = useState("");
  const [issueError, setIssueError] = useState<string | null>(null);

  const [repayId, setRepayId] = useState<string | null>(null);
  const [repayAmount, setRepayAmount] = useState("");
  const [repayDate, setRepayDate] = useState("");
  const [repayError, setRepayError] = useState<string | null>(null);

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

  const openRepay = (loanId: string, balance: number) => {
    setRepayId(loanId);
    setRepayAmount(String(balance));
    setRepayDate(todayIso());
    setRepayError(null);
  };

  return (
    <Shell title="Credit">
      <p className="text-sm text-muted">
        Loans cost {rules.interestPercent}% flat and stop at {rules.maxLoanMultiple}× a member’s shares. Interest is
        collected before principal.
      </p>
      <Button className="mt-4" onClick={openIssue}>
        Issue a loan
      </Button>

      {rows.length === 0 ? (
        <p className="mt-6 text-sm text-muted">No loans this cycle. Share savings can be lent when a member asks.</p>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {rows.map(({ loan, account }) => {
            const width = account.totalDue === 0 ? 0 : Math.round((account.paid / account.totalDue) * 100);
            const guarantor = loan.guarantorId ? memberName(books, loan.guarantorId) : null;
            return (
              <li key={loan.id} className="rounded-3xl border border-line bg-paper p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{memberName(books, loan.memberId)}</p>
                    <p className="text-sm text-muted">{loan.purpose}</p>
                  </div>
                  <p
                    className={
                      account.cleared ? "text-sm font-medium text-forest" : "text-right font-medium text-clay-ink"
                    }
                  >
                    {account.cleared ? (
                      "Cleared"
                    ) : (
                      <>
                        <Money amount={account.balance} currency={rules.currency} />
                        <span className="block text-sm font-normal text-muted">left</span>
                      </>
                    )}
                  </p>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
                  <div className="h-full rounded-full bg-forest" style={{ width: `${width}%` }} />
                </div>
                <p className="mt-2 text-sm text-muted">
                  <Money amount={loan.principal} currency={rules.currency} /> principal · {loan.interestPercent}% ·{" "}
                  {formatDay(loan.issuedOn, "d MMM")}
                  {guarantor ? ` · guaranteed by ${guarantor}` : ""}
                </p>
                {!account.cleared ? (
                  <Button className="mt-3" variant="quiet" onClick={() => openRepay(loan.id, account.balance)}>
                    Receive payment
                  </Button>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}

      <Sheet open={issuing} title="Issue a loan" onClose={() => setIssuing(false)}>
        <p className="text-sm text-muted">New loans use today’s rate of {rules.interestPercent}%.</p>
        <div className="mt-3 flex flex-col gap-2">
          {activeMembers.map((member) => {
            const room = loanRoom(books, member.id);
            const selected = memberId === member.id;
            return (
              <button
                key={member.id}
                type="button"
                aria-pressed={selected}
                disabled={room.room <= 0}
                onClick={() => {
                  setMemberId(member.id);
                  setGuarantorId("");
                  setIssueError(null);
                }}
                className={
                  selected
                    ? "min-h-12 rounded-2xl border border-forest bg-moss px-3 py-2 text-left"
                    : "min-h-12 rounded-2xl border border-line px-3 py-2 text-left disabled:opacity-50"
                }
              >
                <span className="block font-medium">{member.name}</span>
                <span className="block text-sm text-muted">
                  {room.room > 0 ? `Up to ${formatMoney(room.room, rules.currency)}` : room.reason}
                </span>
              </button>
            );
          })}
        </div>
        {selectedRoom && selectedRoom.room > 0 ? (
          <div className="mt-4 flex flex-col gap-3">
            <Field
              label="Amount"
              hint={`Shares held ${formatMoney(selectedRoom.shares, rules.currency)}. The box can lend ${formatMoney(selectedRoom.cash, rules.currency)}.`}
            >
              <input
                className={fieldClass}
                inputMode="numeric"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
            </Field>
            <button
              type="button"
              className="self-start text-sm font-medium text-forest"
              onClick={() => setAmount(String(selectedRoom.room))}
            >
              Lend the maximum
            </button>
            <Field label="What it’s for">
              <input
                className={fieldClass}
                value={purpose}
                maxLength={80}
                placeholder="School fees, stock, rent"
                onChange={(event) => setPurpose(event.target.value)}
              />
            </Field>
            <Field label="Term in sittings">
              <input
                className={fieldClass}
                inputMode="numeric"
                value={term}
                onChange={(event) => setTerm(event.target.value)}
              />
            </Field>
            {rules.requireGuarantor ? (
              <Field label="Guarantor">
                <select
                  className={fieldClass}
                  value={guarantorId}
                  onChange={(event) => setGuarantorId(event.target.value)}
                >
                  <option value="">Choose</option>
                  {activeMembers
                    .filter((member) => member.id !== memberId && memberShares(books, member.id) > 0)
                    .map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.name}
                      </option>
                    ))}
                </select>
              </Field>
            ) : null}
            <Field label="Date">
              <input
                type="date"
                className={fieldClass}
                value={issuedOn}
                onChange={(event) => setIssuedOn(event.target.value)}
              />
            </Field>
          </div>
        ) : null}
        {issueError ? (
          <div className="mt-3" role="alert">
            <Notice>{issueError}</Notice>
          </div>
        ) : null}
        <Button
          className="mt-4 w-full"
          disabled={!memberId}
          onClick={() => {
            if (!selectedRoom) return;
            const principal = Math.round(Number(amount));
            if (!Number.isFinite(principal) || principal <= 0) {
              setIssueError("Enter how much to lend.");
              return;
            }
            if (principal > selectedRoom.room) {
              setIssueError(
                selectedRoom.room <= 0
                  ? selectedRoom.reason
                  : `They can borrow up to ${formatMoney(selectedRoom.room, rules.currency)}.`,
              );
              return;
            }
            const result = issueLoan({
              memberId,
              guarantorId: guarantorId || null,
              principal,
              purpose,
              termMeetings: Math.round(Number(term)),
              issuedOn,
            });
            if (!result.ok) {
              setIssueError(result.error);
              return;
            }
            setIssuing(false);
          }}
        >
          Lend the money
        </Button>
      </Sheet>

      <Sheet open={Boolean(repayLoan)} title="Receive payment" onClose={() => setRepayId(null)}>
        {repayLoan && repayAccount ? (
          <>
            <p className="text-sm text-muted">
              {memberName(books, repayLoan.memberId)} still owes{" "}
              <Money amount={repayAccount.balance} currency={rules.currency} /> on {repayLoan.purpose}. Interest is
              taken first.
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <Field label="Amount received">
                <input
                  className={fieldClass}
                  inputMode="numeric"
                  value={repayAmount}
                  onChange={(event) => setRepayAmount(event.target.value)}
                />
              </Field>
              <Field label="Date">
                <input
                  type="date"
                  className={fieldClass}
                  value={repayDate}
                  onChange={(event) => setRepayDate(event.target.value)}
                />
              </Field>
            </div>
            {repayError ? (
              <div className="mt-3" role="alert">
                <Notice>{repayError}</Notice>
              </div>
            ) : null}
            <Button
              className="mt-4 w-full"
              onClick={() => {
                const result = repay({
                  loanId: repayLoan.id,
                  amount: Math.round(Number(repayAmount)),
                  date: repayDate,
                });
                if (!result.ok) {
                  setRepayError(result.error);
                  return;
                }
                setRepayId(null);
              }}
            >
              Record repayment
            </Button>
          </>
        ) : null}
      </Sheet>
    </Shell>
  );
}
