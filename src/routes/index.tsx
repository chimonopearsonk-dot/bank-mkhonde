import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Shell } from "@/components/sacco/shell";
import { Money, Notice } from "@/components/sacco/ui";
import {
  cycleEnd,
  formatDay,
  formatMoney,
  loanAccount,
  loanableCash,
  meetingInflow,
  memberName,
  nextOpenDate,
  payoutSentence,
  reservedWelfare,
  ROLE_LABEL,
  scheduledDates,
  todayIso,
  totals,
} from "@/lib/sacco/engine";
import { useBooks } from "@/lib/sacco/store";

export const Route = createFileRoute("/")({ component: Home });

function useToday() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    setToday(todayIso());
  }, []);
  return today;
}

function Home() {
  const books = useBooks();
  const today = useToday();
  const { rules } = books;
  const snap = totals(books);
  const loanable = loanableCash(books);
  const reserved = reservedWelfare(books);
  const dates = scheduledDates(rules);
  const held = new Set(books.meetings.map((meeting) => meeting.date));
  const recorded = dates.filter((date) => held.has(date)).length;
  const planned = dates.length;
  const progress = planned === 0 ? 0 : Math.min(100, Math.round((recorded / planned) * 100));
  const open = nextOpenDate(rules, books.meetings);
  const end = cycleEnd(rules);
  const treasurer = books.members.find((member) => member.active && member.role === "treasurer");
  const openLoans = books.loans
    .map((loan) => ({ loan, account: loanAccount(loan, books.repayments) }))
    .filter((row) => row.account.balance > 0)
    .sort((a, b) => b.account.balance - a.account.balance);
  const bars = [...books.meetings]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((meeting) => ({ date: meeting.date, amount: meetingInflow(books, meeting.id) }));
  const peak = Math.max(...bars.map((bar) => bar.amount), 1);
  const lastPayout = books.disbursements[0];

  let sittingLabel = "Next sitting";
  if (!open) sittingLabel = "Sittings complete";
  else if (today && open < today) sittingLabel = "Still to record";
  else if (today && open === today) sittingLabel = "Sitting today";

  return (
    <Shell title={rules.groupName.trim() || "Your circle"} hideTitleOnMobile>
      <div className="flex items-baseline justify-between gap-3 text-sm text-muted">
        <span>
          {recorded} of {planned || "—"} sittings
        </span>
        <span>Closes {formatDay(end, "d MMM yyyy")}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div className="h-full rounded-full bg-forest" style={{ width: `${progress}%` }} />
      </div>
      {treasurer ? (
        <p className="mt-3 text-sm text-muted">
          {treasurer.name}, {ROLE_LABEL[treasurer.role].toLowerCase()}, keeps this book.
        </p>
      ) : null}

      <section className="mt-5 overflow-hidden rounded-3xl border-t-4 border-t-clay bg-forest px-5 py-6 text-on-forest">
        <p className="text-sm text-on-forest/75">Cash in the box</p>
        <p className="mt-2 font-serif text-4xl leading-none">
          <Money amount={snap.cash} currency={rules.currency} />
        </p>
        <p className="mt-3 text-sm text-on-forest/75">
          {snap.owed > 0
            ? `${formatMoney(snap.owed, rules.currency)} is still owed to the circle`
            : "Every loan is cleared"}
        </p>
      </section>

      <ul className="mt-3 grid grid-cols-2 gap-3">
        <li className="rounded-3xl border border-line bg-paper p-4">
          <p className="text-sm text-muted">Shares bought</p>
          <p className="mt-2 text-lg font-medium">
            <Money amount={snap.shareCapital} currency={rules.currency} />
          </p>
        </li>
        <li className="rounded-3xl border border-line bg-paper p-4">
          <p className="text-sm text-muted">
            {rules.socialPolicy === "welfare" ? "Welfare pot" : "Social to return"}
          </p>
          <p className="mt-2 text-lg font-medium">
            <Money
              amount={rules.socialPolicy === "welfare" ? snap.social + books.carriedWelfare : snap.social}
              currency={rules.currency}
            />
          </p>
        </li>
        <li className="rounded-3xl border border-line bg-paper p-4">
          <p className="text-sm text-muted">Interest earned</p>
          <p className="mt-2 text-lg font-medium text-forest">
            <Money amount={snap.interestEarned} currency={rules.currency} />
          </p>
          {snap.penalties > 0 ? (
            <p className="mt-1 text-sm text-muted">
              Plus <Money amount={snap.penalties} currency={rules.currency} /> in fines
            </p>
          ) : null}
        </li>
        <li className="rounded-3xl border border-line bg-paper p-4">
          <p className="text-sm text-muted">Free to lend</p>
          <p className="mt-2 text-lg font-medium">
            <Money amount={loanable} currency={rules.currency} />
          </p>
          {reserved > 0 && loanable < snap.cash ? (
            <p className="mt-1 text-sm text-muted">Welfare stays in the box</p>
          ) : null}
        </li>
      </ul>

      <section className="mt-3 rounded-3xl border border-line bg-paper p-4">
        <p className="text-sm text-muted">{sittingLabel}</p>
        {open ? (
          <>
            <p className="mt-1 font-serif text-2xl">{formatDay(open, "EEEE, d MMM")}</p>
            <p className="mt-1 text-sm text-muted">
              {recorded === 0
                ? "No sitting has been recorded this cycle."
                : `${recorded} ${recorded === 1 ? "sitting is" : "sittings are"} already in the book.`}
            </p>
            <Link
              to="/meet"
              className="mt-4 inline-flex min-h-12 items-center justify-center rounded-2xl bg-forest px-4 font-medium text-on-forest"
            >
              Record sitting
            </Link>
          </>
        ) : (
          <>
            <p className="mt-1 font-serif text-2xl">The cycle can close</p>
            <p className="mt-1 text-sm text-muted">Every planned sitting is recorded.</p>
            <Link
              to="/cycle"
              className="mt-4 inline-flex min-h-12 items-center justify-center rounded-2xl bg-forest px-4 font-medium text-on-forest"
            >
              Review payout
            </Link>
          </>
        )}
      </section>

      {openLoans.length > 0 ? (
        <section className="mt-3">
          <div className="mb-2 flex items-baseline justify-between">
            <h2 className="font-serif text-2xl">Open loans</h2>
            <Link to="/loans" className="text-sm font-medium text-forest">
              All credit
            </Link>
          </div>
          <ul className="flex flex-col gap-2">
            {openLoans.slice(0, 2).map(({ loan, account }) => (
              <li key={loan.id}>
                <Link
                  to="/loans"
                  className="flex items-center justify-between gap-3 rounded-3xl border border-line bg-paper px-4 py-3"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{memberName(books, loan.memberId)}</span>
                    <span className="block text-sm text-muted">{loan.purpose}</span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-medium text-clay-ink">
                      <Money amount={account.balance} currency={rules.currency} />
                    </span>
                    <span className="block text-sm text-muted">still owed</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {bars.length > 0 ? (
        <section className="mt-6">
          <h2 className="font-serif text-2xl">Money in by sitting</h2>
          <div
            className="mt-3 rounded-3xl border border-line bg-paper p-4"
            role="img"
            aria-label={bars
              .map((bar) => `${formatDay(bar.date, "d MMM")} ${formatMoney(bar.amount, rules.currency)}`)
              .join(", ")}
          >
            <div className="flex h-24 items-end gap-2">
              {bars.map((bar) => (
                <div key={bar.date} className="flex h-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-lg bg-forest"
                    style={{ height: `${Math.max(8, Math.round((bar.amount / peak) * 100))}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              {bars.map((bar) => (
                <span key={bar.date} className="flex-1 text-center text-xs text-muted">
                  {formatDay(bar.date, "MMM")}
                </span>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {lastPayout ? (
        <p className="mt-4 text-sm text-muted">
          Last cycle paid out <Money amount={lastPayout.paidOut} currency={rules.currency} /> on{" "}
          {formatDay(lastPayout.closedOn)}.
        </p>
      ) : null}

      <Link
        to="/rules"
        className="mt-4 flex items-center justify-between gap-3 rounded-3xl border border-line bg-paper px-4 py-4"
      >
        <span>
          <span className="block font-medium">How this circle runs</span>
          <span className="mt-1 block text-sm text-muted">{payoutSentence(rules)}</span>
        </span>
        <ChevronRight className="size-5 shrink-0 text-muted" />
      </Link>

      {snap.cash < 0 ? (
        <div className="mt-3">
          <Notice>The box is short. Record the missing cash before lending again.</Notice>
        </div>
      ) : null}
    </Shell>
  );
}
