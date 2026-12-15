import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/sacco/shell";
import { Button, fieldClass, Field, NumberField, Segment, Sheet, ToggleRow } from "@/components/sacco/ui";
import {
  constitution,
  CURRENCIES,
  type InterestSplit,
  type Interval,
  type SocialPolicy,
} from "@/lib/sacco/engine";
import { useBooks, useSacco } from "@/lib/sacco/store";

export const Route = createFileRoute("/rules")({ component: RulesPage });

function RulesPage() {
  const books = useBooks();
  const setRules = useSacco((state) => state.setRules);
  const resetDemo = useSacco((state) => state.resetDemo);
  const { rules } = books;
  const [confirm, setConfirm] = useState(false);
  const terms = constitution(rules);

  return (
    <Shell title="Terms">
      <article className="rounded-3xl border-t-4 border-t-clay bg-paper p-5">
        <p className="text-sm font-medium text-clay-ink">How the money moves</p>
        <div className="mt-3 space-y-3 text-sm leading-relaxed">
          {terms.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
      <p className="mt-3 text-sm text-muted">
        Change a rule and the payout preview follows. Share price and fines apply to new sittings. Loans already out
        keep the interest rate they were given.
      </p>

      <section className="mt-8">
        <h2 className="font-serif text-2xl">The circle</h2>
        <div className="mt-3 flex flex-col gap-3">
          <Field label="Book name" hint="Shown large at the top of every screen. Saved on this phone.">
            <input
              className={fieldClass}
              value={rules.groupName}
              maxLength={48}
              onChange={(event) => setRules({ groupName: event.target.value })}
              onBlur={() => {
                const trimmed = rules.groupName.trim();
                setRules({ groupName: trimmed || "Bank Mkhonde" });
              }}
            />
          </Field>
          <Field
            label="Currency"
            hint="Choose MWK for Malawi. Amounts stay the same numbers; only the symbol changes to MK."
          >
            <select
              className={fieldClass}
              value={rules.currency}
              onChange={(event) => setRules({ currency: event.target.value })}
            >
              {CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} · {currency.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl">When you meet</h2>
        <div className="mt-3 flex flex-col gap-4">
          <div>
            <p className="mb-1.5 text-sm font-medium">Sitting</p>
            <Segment<Interval>
              label="How often the circle meets"
              value={rules.meetingInterval}
              onChange={(meetingInterval) => setRules({ meetingInterval })}
              options={[
                { value: "weekly", label: "Weekly" },
                { value: "biweekly", label: "Fortnight" },
                { value: "monthly", label: "Monthly" },
              ]}
            />
          </div>
          <div>
            <p className="mb-1.5 text-sm font-medium">Cycle length</p>
            <Segment
              label="Length of a cycle"
              value={rules.cycleMonths}
              onChange={(cycleMonths) => setRules({ cycleMonths })}
              options={[
                { value: 3, label: "3 months" },
                { value: 6, label: "6 months" },
                { value: 12, label: "1 year" },
              ]}
            />
          </div>
          <Field label="Cycle started" hint="Planned sittings are counted from this day.">
            <input
              type="date"
              className={fieldClass}
              value={rules.cycleStart}
              onChange={(event) => {
                if (event.target.value) setRules({ cycleStart: event.target.value });
              }}
            />
          </Field>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl">Shares and social fund</h2>
        <div className="mt-3 flex flex-col gap-4">
          <Field label="Price of one share" hint="Used the next time a sitting is saved. Money already recorded stays put.">
            <NumberField value={rules.shareUnit} onCommit={(shareUnit) => setRules({ shareUnit })} />
          </Field>
          <Field label="Minimum shares per sitting">
            <NumberField value={rules.minShares} onCommit={(minShares) => setRules({ minShares })} />
          </Field>
          <Field label="Social fund per sitting">
            <NumberField value={rules.socialAmount} onCommit={(socialAmount) => setRules({ socialAmount })} />
          </Field>
          <div>
            <p className="mb-1.5 text-sm font-medium">At the close, the social fund…</p>
            <Segment<SocialPolicy>
              label="What happens to the social fund"
              value={rules.socialPolicy}
              onChange={(socialPolicy) => setRules({ socialPolicy })}
              options={[
                { value: "return", label: "Is paid back" },
                { value: "welfare", label: "Stays as welfare" },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl">Loans</h2>
        <div className="mt-3 flex flex-col gap-4">
          <Field label="Flat interest for the whole loan" hint="Percent. Charged once, not every sitting.">
            <NumberField
              allowDecimal
              value={rules.interestPercent}
              onCommit={(interestPercent) => setRules({ interestPercent })}
            />
          </Field>
          <Field label="Maximum loan, as a multiple of shares">
            <NumberField
              allowDecimal
              value={rules.maxLoanMultiple}
              onCommit={(maxLoanMultiple) => setRules({ maxLoanMultiple })}
            />
          </Field>
          <Field label="Usual term, in sittings">
            <NumberField
              value={rules.defaultLoanMeetings}
              onCommit={(defaultLoanMeetings) => setRules({ defaultLoanMeetings })}
            />
          </Field>
          <ToggleRow
            label="Require a guarantor"
            hint="Someone else in the circle who already holds shares."
            checked={rules.requireGuarantor}
            onChange={(requireGuarantor) => setRules({ requireGuarantor })}
          />
          <ToggleRow
            label="Keep welfare out of loans"
            hint="Money held as welfare cannot be lent. Shares still can."
            checked={rules.reserveWelfare}
            onChange={(reserveWelfare) => setRules({ reserveWelfare })}
          />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl">Fines and the split</h2>
        <div className="mt-3 flex flex-col gap-4">
          <Field label="Fine">
            <NumberField value={rules.penaltyAmount} onCommit={(penaltyAmount) => setRules({ penaltyAmount })} />
          </Field>
          <ToggleRow
            label="Fine an absence"
            checked={rules.penaltyOnAbsence}
            onChange={(penaltyOnAbsence) => setRules({ penaltyOnAbsence })}
          />
          <ToggleRow
            label="Fine a short sitting"
            hint="When someone attends but buys fewer than the minimum shares."
            checked={rules.penaltyOnShortfall}
            onChange={(penaltyOnShortfall) => setRules({ penaltyOnShortfall })}
          />
          <div>
            <p className="mb-1.5 text-sm font-medium">Who receives the interest and fines</p>
            <Segment<InterestSplit>
              label="How interest is shared"
              value={rules.interestSplit}
              onChange={(interestSplit) => setRules({ interestSplit })}
              options={[
                { value: "by-shares", label: "By shares" },
                { value: "equal", label: "Equally" },
                { value: "by-time", label: "By time held" },
              ]}
            />
            <p className="mt-2 text-sm text-muted">
              {rules.interestSplit === "equal"
                ? "Everyone who bought at least one share gets the same slice."
                : rules.interestSplit === "by-time"
                  ? "A share bought at the first sitting earns more than one bought at the last."
                  : "A member with twice the shares receives twice the interest."}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10 border-t border-line pt-6">
        <h2 className="font-serif text-2xl">Sample circle</h2>
        <p className="mt-2 text-sm text-muted">
          A sample book is loaded so you can try a sitting, a repayment, and a payout. Restoring it clears the book
          you have now and puts Bank Mkhonde back.
        </p>
        <Button className="mt-4" variant="danger" onClick={() => setConfirm(true)}>
          Restore the sample
        </Button>
      </section>

      <Sheet open={confirm} title="Restore the sample?" onClose={() => setConfirm(false)}>
        <p className="text-sm leading-relaxed text-muted">
          This puts Bank Mkhonde back: eight members, five sittings, and David’s open loan. Anything you changed in
          this book is replaced.
        </p>
        <Button
          className="mt-4 w-full"
          variant="danger"
          onClick={() => {
            resetDemo();
            setConfirm(false);
          }}
        >
          Restore Bank Mkhonde
        </Button>
        <Button className="mt-2 w-full" variant="ghost" onClick={() => setConfirm(false)}>
          Keep my book
        </Button>
      </Sheet>
    </Shell>
  );
}
