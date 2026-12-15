import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Minus, Plus } from "lucide-react";
import { Shell, useHydrated } from "@/components/sacco/shell";
import { Avatar, Button, fieldClass, Money, Notice } from "@/components/sacco/ui";
import {
  assessLine,
  formatDay,
  nextOpenDate,
  ROLE_LABEL,
  scheduledDates,
  seedBooks,
  sortMembers,
  type Books,
  type DraftLine,
} from "@/lib/sacco/engine";
import { useBooks, useSacco } from "@/lib/sacco/store";

export const Route = createFileRoute("/meet")({ component: MeetPage });

function linesFor(books: Books, date: string) {
  const meeting = books.meetings.find((item) => item.date === date);
  const lines: DraftLine[] = sortMembers(books.members)
    .filter((member) => member.active)
    .map((member) => {
      const existing = meeting
        ? books.contributions.find((c) => c.meetingId === meeting.id && c.memberId === member.id)
        : undefined;
      if (existing) {
        return {
          memberId: member.id,
          shares: existing.shares,
          social: existing.socialAmount,
          absent: existing.absent,
        };
      }
      return {
        memberId: member.id,
        shares: books.rules.minShares,
        social: books.rules.socialAmount,
        absent: false,
      };
    });
  return { note: meeting?.note ?? "", lines, meetingId: meeting?.id ?? null };
}

function boot() {
  const seed = seedBooks();
  const date = nextOpenDate(seed.rules, seed.meetings) ?? seed.rules.cycleStart;
  return { date, ...linesFor(seed, date) };
}

function MeetPage() {
  const books = useBooks();
  const hydrated = useHydrated();
  const saveSitting = useSacco((state) => state.saveSitting);
  const removeSitting = useSacco((state) => state.removeSitting);
  const [date, setDate] = useState(() => boot().date);
  const [note, setNote] = useState(() => boot().note);
  const [lines, setLines] = useState<DraftLine[]>(() => boot().lines);
  const [meetingId, setMeetingId] = useState<string | null>(() => boot().meetingId);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [picked, setPicked] = useState(false);

  const load = (nextDate: string, source: Books) => {
    const next = linesFor(source, nextDate);
    setDate(nextDate);
    setNote(next.note);
    setLines(next.lines);
    setMeetingId(next.meetingId);
    setError(null);
    setSaved(false);
  };

  useEffect(() => {
    if (!hydrated || picked) return;
    const live = useSacco.getState();
    const next = nextOpenDate(live.rules, live.meetings) ?? live.rules.cycleStart;
    load(next, live);
  }, [hydrated, picked]);

  useEffect(() => {
    document.querySelector<HTMLElement>("[data-current-date]")?.scrollIntoView({
      inline: "center",
      block: "nearest",
    });
  }, [date]);

  const { rules } = books;
  const scheduled = scheduledDates(rules);
  const held = new Set(books.meetings.map((meeting) => meeting.date));
  const extra = books.meetings.map((meeting) => meeting.date).filter((item) => !scheduled.includes(item));
  const chips = [...scheduled, ...extra].sort();
  const assessed = lines.map((line) => ({ line, ...assessLine(rules, line) }));
  const inflow = assessed.reduce((sum, row) => sum + row.shareAmount + row.socialAmount + row.penaltyAmount, 0);
  const members = sortMembers(books.members);

  const update = (memberId: string, patch: Partial<DraftLine>) => {
    setSaved(false);
    setLines((current) => current.map((line) => (line.memberId === memberId ? { ...line, ...patch } : line)));
  };

  return (
    <Shell title="This sitting">
      <p className="text-sm text-muted">
        Minimum {rules.minShares} {rules.minShares === 1 ? "share" : "shares"} at{" "}
        <Money amount={rules.shareUnit} currency={rules.currency} />
        {rules.socialAmount > 0 ? (
          <>
            , plus <Money amount={rules.socialAmount} currency={rules.currency} /> social
          </>
        ) : null}
        {rules.penaltyAmount > 0 && (rules.penaltyOnAbsence || rules.penaltyOnShortfall) ? (
          <>
            . A shortfall or absence is a <Money amount={rules.penaltyAmount} currency={rules.currency} /> fine
          </>
        ) : null}
        .
      </p>

      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {chips.map((chip) => {
          const selected = chip === date;
          return (
            <button
              key={chip}
              type="button"
              data-current-date={selected ? "true" : undefined}
              onClick={() => {
                setPicked(true);
                load(chip, books);
              }}
              className={
                selected
                  ? "inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full bg-forest px-3 text-sm font-medium text-on-forest"
                  : "inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border border-line bg-paper px-3 text-sm font-medium"
              }
            >
              {formatDay(chip, "d MMM")}
              {held.has(chip) ? <Check className="size-3.5" /> : null}
            </button>
          );
        })}
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-medium">Date</span>
        <input
          type="date"
          className={fieldClass}
          value={date}
          onChange={(event) => {
            if (!event.target.value) return;
            setPicked(true);
            load(event.target.value, books);
          }}
        />
      </label>

      {lines.length === 0 ? (
        <div className="mt-4">
          <Notice>Add a member before recording a sitting.</Notice>
        </div>
      ) : (
        <ul className="mt-4 overflow-hidden rounded-3xl border border-line bg-paper">
          {assessed.map(({ line, shareAmount, socialAmount, penaltyAmount }) => {
            const member = members.find((item) => item.id === line.memberId);
            if (!member) return null;
            return (
              <li key={member.id} className="border-b border-line px-4 py-4 last:border-b-0">
                <div className="flex items-center gap-3">
                  <Avatar name={member.name} id={member.id} />
                  <div className="min-w-0">
                    <p className="truncate font-medium">{member.name}</p>
                    <p className="text-sm text-muted">{ROLE_LABEL[member.role]}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-muted">Shares</p>
                    <p className="text-sm">
                      <Money amount={shareAmount} currency={rules.currency} />
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="grid size-11 place-items-center rounded-full border border-line bg-cream"
                      aria-label={`Fewer shares for ${member.name}`}
                      disabled={line.absent || line.shares <= 0}
                      onClick={() => update(member.id, { shares: Math.max(0, line.shares - 1) })}
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="w-6 text-center font-medium tabular-nums">{line.absent ? 0 : line.shares}</span>
                    <button
                      type="button"
                      className="grid size-11 place-items-center rounded-full border border-line bg-cream"
                      aria-label={`More shares for ${member.name}`}
                      disabled={line.absent || line.shares >= 50}
                      onClick={() => update(member.id, { shares: line.shares + 1 })}
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {rules.socialAmount > 0 ? (
                    <button
                      type="button"
                      aria-pressed={!line.absent && line.social > 0}
                      disabled={line.absent}
                      onClick={() => update(member.id, { social: line.social > 0 ? 0 : rules.socialAmount })}
                      className={
                        !line.absent && line.social > 0
                          ? "min-h-11 rounded-full bg-moss px-3 text-sm font-medium text-forest"
                          : "min-h-11 rounded-full border border-line px-3 text-sm font-medium text-muted"
                      }
                    >
                      Social {line.absent ? "—" : <Money amount={socialAmount} currency={rules.currency} />}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    aria-pressed={line.absent}
                    onClick={() => update(member.id, { absent: !line.absent })}
                    className={
                      line.absent
                        ? "min-h-11 rounded-full bg-clay-soft px-3 text-sm font-medium text-clay-ink"
                        : "min-h-11 rounded-full border border-line px-3 text-sm font-medium"
                    }
                  >
                    {line.absent ? "Absent" : "Mark absent"}
                  </button>
                </div>
                {penaltyAmount > 0 ? (
                  <p className="mt-2 text-sm text-clay-ink">
                    Fine <Money amount={penaltyAmount} currency={rules.currency} />
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}

      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-medium">Note</span>
        <textarea
          className="min-h-24 w-full rounded-xl border border-line bg-cream px-3 py-3 text-base outline-none"
          maxLength={280}
          value={note}
          placeholder="Anything the circle agreed"
          onChange={(event) => {
            setSaved(false);
            setNote(event.target.value);
          }}
        />
      </label>

      {error ? (
        <div className="mt-3" role="alert">
          <Notice>{error}</Notice>
        </div>
      ) : null}
      {saved ? (
        <div className="mt-3">
          <Notice tone="moss">{meetingId ? "Sitting updated." : "Sitting saved."}</Notice>
        </div>
      ) : null}

      {meetingId ? (
        <button
          type="button"
          className="mt-4 min-h-11 text-sm font-medium text-clay-ink"
          onClick={() => {
            const result = removeSitting(meetingId);
            if (!result.ok) {
              setError(result.error);
              return;
            }
            load(date, useSacco.getState());
          }}
        >
          Remove this sitting
        </button>
      ) : null}

      <div className="above-nav sticky z-30 mt-4 flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper p-3">
        <div>
          <p className="text-xs text-muted">Comes into the box</p>
          <p className="font-medium">
            <Money amount={inflow} currency={rules.currency} />
          </p>
        </div>
        <Button
          disabled={lines.length === 0}
          onClick={() => {
            const result = saveSitting({ date, note, lines });
            if (!result.ok) {
              setError(result.error);
              setSaved(false);
              return;
            }
            setError(null);
            setSaved(true);
            const live = useSacco.getState();
            setMeetingId(live.meetings.find((meeting) => meeting.date === date)?.id ?? null);
          }}
        >
          {meetingId ? "Update" : "Save sitting"}
        </Button>
      </div>
    </Shell>
  );
}
