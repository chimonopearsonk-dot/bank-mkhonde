import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Shell } from "@/components/sacco/shell";
import { Avatar, Button, fieldClass, Field, Money, Notice, Segment, Sheet } from "@/components/sacco/ui";
import { memberOwed, memberShares, ROLE_LABEL, sortMembers, type Role } from "@/lib/sacco/engine";
import { useBooks, useSacco } from "@/lib/sacco/store";

export const Route = createFileRoute("/members")({ component: MembersPage });

const ROLES: { value: Role; label: string }[] = [
  { value: "member", label: "Member" },
  { value: "secretary", label: "Secretary" },
  { value: "treasurer", label: "Treasurer" },
];

function MembersPage() {
  const books = useBooks();
  const addMember = useSacco((state) => state.addMember);
  const restoreMember = useSacco((state) => state.restoreMember);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<Role>("member");
  const [error, setError] = useState<string | null>(null);
  const active = sortMembers(books.members.filter((member) => member.active));
  const retired = sortMembers(books.members.filter((member) => !member.active));

  return (
    <Shell title="People">
      <p className="text-sm text-muted">Each person has an account for shares, the social fund, and loans.</p>
      <Button
        className="mt-4"
        onClick={() => {
          setName("");
          setPhone("");
          setRole("member");
          setError(null);
          setOpen(true);
        }}
      >
        Add a member
      </Button>

      <ul className="mt-4 overflow-hidden rounded-3xl border border-line bg-paper">
        {active.map((member) => {
          const shares = memberShares(books, member.id);
          const owed = memberOwed(books, member.id);
          return (
            <li key={member.id} className="border-b border-line last:border-b-0">
              <Link
                to="/members/$memberId"
                params={{ memberId: member.id }}
                className="flex min-h-16 items-center gap-3 px-4 py-3"
              >
                <Avatar name={member.name} id={member.id} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{member.name}</span>
                  <span className="block text-sm text-muted">
                    {ROLE_LABEL[member.role]} · <Money amount={shares} currency={books.rules.currency} /> in shares
                    {owed > 0 ? (
                      <>
                        {" "}
                        · owes <Money amount={owed} currency={books.rules.currency} />
                      </>
                    ) : null}
                  </span>
                </span>
                <ChevronRight className="size-5 shrink-0 text-muted" />
              </Link>
            </li>
          );
        })}
      </ul>

      {retired.length > 0 ? (
        <section className="mt-6">
          <h2 className="font-serif text-2xl">Retired</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {retired.map((member) => (
              <li key={member.id} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-3">
                <Link to="/members/$memberId" params={{ memberId: member.id }} className="min-w-0 truncate font-medium">
                  {member.name}
                </Link>
                <button
                  type="button"
                  className="min-h-11 shrink-0 text-sm font-medium text-forest"
                  onClick={() => restoreMember(member.id)}
                >
                  Restore
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <Sheet open={open} title="New account" onClose={() => setOpen(false)}>
        <div className="flex flex-col gap-3">
          <Field label="Name">
            <input className={fieldClass} value={name} maxLength={48} onChange={(event) => setName(event.target.value)} />
          </Field>
          <Field label="Phone" hint="Optional. Used only in this book.">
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
          <p className="text-sm text-muted">Chair is set from an existing account, so a circle keeps one clear lead.</p>
        </div>
        {error ? (
          <div className="mt-3" role="alert">
            <Notice>{error}</Notice>
          </div>
        ) : null}
        <Button
          className="mt-4 w-full"
          onClick={() => {
            const result = addMember({ name, phone, role });
            if (!result.ok) {
              setError(result.error);
              return;
            }
            setOpen(false);
          }}
        >
          Create account
        </Button>
      </Sheet>
    </Shell>
  );
}
