import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/sacco/shell";
import { Button, Money, Notice, Sheet } from "@/components/sacco/ui";
import {
  closeBlockers,
  formatDay,
  formatMoney,
  memberName,
  memberOwed,
  payoutSentence,
  settlement,
  totals,
} from "@/lib/sacco/engine";
import { useBooks, useSacco } from "@/lib/sacco/store";

export const Route = createFileRoute("/cycle")({ component: CyclePage });

function CyclePage() {
  const books = useBooks();
  const closeCycle = useSacco((state) => state.closeCycle);
  const { rules } = books;
  const settled = settlement(books);
  const snap = totals(books);
  const blockers = closeBlockers(books);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<string | null>(null);
  const ready = blockers.length === 0;

  return (
    <Shell title="Payout">
      <p className="text-sm leading-relaxed text-muted">{payoutSentence(rules)}</p>
      <p className="mt-2 text-sm text-muted">
        Figures use interest already collected
        {settled.interestPool > 0 ? (
          <>
            {" "}
            — <Money amount={settled.interestPool} currency={rules.currency} /> in the pool
          </>
        ) : null}
        . A later repayment can still add interest.
      </p>

      {blockers.length > 0 ? (
        <div className="mt-4 flex flex-col gap-2">
          {blockers.map((blocker) =>
            blocker.kind === "loan" ? (
              <Notice key={blocker.loanId}>
                {memberName(books, blocker.memberId)} still owes{" "}
                {formatMoney(blocker.balance, rules.currency)} on {blocker.purpose}.{" "}
                <Link to="/loans" className="font-medium underline">
                  Receive the payment
                </Link>{" "}
                before the circle can pay out.
              </Notice>
            ) : (
              <Notice key="empty">Record a sitting before closing the cycle. There is nothing to pay out.</Notice>
            ),
          )}
        </div>
      ) : (
        <div className="mt-4">
          <Notice tone="moss">Loans are clear. The circle can disburse this cycle.</Notice>
        </div>
      )}

      <ul className="mt-4">
        {settled.lines.map((line) => {
          const owed = memberOwed(books, line.memberId);
          return (
            <li key={line.memberId} className="border-b border-line py-3">
              <div className="flex items-baseline justify-between gap-3">
                <p className="truncate font-medium">{line.name}</p>
                <p className="font-medium">
                  <Money amount={line.total} currency={rules.currency} />
                </p>
              </div>
              <p className="mt-1 text-sm text-muted">
                Shares <Money amount={line.shares} currency={rules.currency} />
                {" · "}
                Social <Money amount={line.social} currency={rules.currency} />
                {" · "}
                Pool <Money amount={line.interest} currency={rules.currency} />
              </p>
              {owed > 0 ? (
                <p className="mt-1 text-sm text-clay-ink">
                  Owes <Money amount={owed} currency={rules.currency} />
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <span className="font-medium">Leaves the box</span>
        <span className="font-serif text-3xl">
          <Money amount={settled.paidOut} currency={rules.currency} />
        </span>
      </div>
      {settled.retained > 0 ? (
        <p className="mt-1 text-sm text-muted">
          <Money amount={settled.retained} currency={rules.currency} /> stays behind as welfare.
        </p>
      ) : (
        <p className="mt-1 text-sm text-muted">Nothing is held back. Social contributions are returned with the shares.</p>
      )}
      {snap.cash < settled.paidOut ? (
        <p className="mt-1 text-sm text-muted">
          The box holds <Money amount={snap.cash} currency={rules.currency} />. The rest comes back when the open loans
          are paid.
        </p>
      ) : null}

      <Button className="mt-5 w-full" disabled={!ready} onClick={() => { setError(null); setOpen(true); }}>
        Close cycle and disburse
      </Button>

      {books.disbursements.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-serif text-2xl">Past cycles</h2>
          <ul className="mt-3 flex flex-col gap-3">
            {books.disbursements.map((item) => (
              <li key={item.id} className="rounded-3xl border border-line bg-paper p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-medium">{item.groupName}</p>
                  <p className="font-medium">
                    <Money amount={item.paidOut} currency={rules.currency} />
                  </p>
                </div>
                <p className="mt-1 text-sm text-muted">
                  Closed {formatDay(item.closedOn)} · started {formatDay(item.cycleStart)} · {item.cycleMonths} months
                </p>
                {receipt === item.id ? (
                  <ul className="mt-3 border-t border-line pt-2">
                    {item.lines.map((line) => (
                      <li key={line.memberId} className="flex justify-between gap-3 py-1 text-sm">
                        <span className="truncate">{line.name}</span>
                        <Money amount={line.total} currency={rules.currency} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <button
                    type="button"
                    className="mt-2 min-h-11 text-sm font-medium text-forest"
                    onClick={() => setReceipt(item.id)}
                  >
                    Show who was paid
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <Sheet open={open} title="Disburse the cycle" onClose={() => setOpen(false)}>
        <p className="text-sm leading-relaxed text-muted">
          {formatMoney(settled.paidOut, rules.currency)} goes back to members
          {settled.retained > 0
            ? `, and ${formatMoney(settled.retained, rules.currency)} stays in welfare`
            : ""}
          . The next cycle starts today. People stay; this cycle’s sittings and loans are closed.
        </p>
        {error ? (
          <div className="mt-3" role="alert">
            <Notice>{error}</Notice>
          </div>
        ) : null}
        <Button
          className="mt-4 w-full"
          onClick={() => {
            const result = closeCycle();
            if (!result.ok) {
              setError(result.error);
              return;
            }
            setReceipt(result.disbursement.id);
            setOpen(false);
          }}
        >
          Pay everyone and start again
        </Button>
      </Sheet>
    </Shell>
  );
}
