import { useEffect, useId, useState, type ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { X } from "lucide-react";
import { formatMoney, initials, toneIndex } from "@/lib/sacco/engine";

export function cn(...values: ClassValue[]) {
  return twMerge(clsx(values));
}

const TONES = [
  "bg-forest text-on-forest",
  "bg-forest-deep text-on-forest",
  "bg-clay text-on-forest",
  "bg-moss text-forest",
];

export function Money({
  amount,
  currency,
  className,
}: {
  amount: number;
  currency: string;
  className?: string;
}) {
  return <span className={cn("tabular-nums", className)}>{formatMoney(amount, currency)}</span>;
}

export function Avatar({ name, id, className }: { name: string; id: string; className?: string }) {
  return (
    <span
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full text-sm font-medium",
        TONES[toneIndex(id)],
        className,
      )}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "quiet" | "ghost" | "danger";
}) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-4 text-base font-medium transition-colors disabled:opacity-50",
        variant === "primary" && "bg-forest text-on-forest md:hover:bg-forest-deep",
        variant === "quiet" && "bg-moss text-forest",
        variant === "ghost" && "bg-transparent text-ink",
        variant === "danger" && "bg-clay-soft text-clay-ink",
        className,
      )}
      {...props}
    />
  );
}

export const fieldClass =
  "h-12 w-full rounded-xl border border-line bg-cream px-3 text-base outline-none";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {hint ? <span className="mt-1.5 block text-sm text-muted">{hint}</span> : null}
    </label>
  );
}

export function NumberField({
  value,
  onCommit,
  allowDecimal = false,
  labelledBy,
}: {
  value: number;
  onCommit: (value: number) => void;
  allowDecimal?: boolean;
  labelledBy?: string;
}) {
  const [text, setText] = useState(String(value));
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    if (!focused) setText(String(value));
  }, [value, focused]);
  return (
    <input
      aria-labelledby={labelledBy}
      inputMode={allowDecimal ? "decimal" : "numeric"}
      className={fieldClass}
      value={text}
      autoComplete="off"
      onFocus={() => setFocused(true)}
      onChange={(event) => setText(event.target.value)}
      onBlur={() => {
        setFocused(false);
        const parsed = Number(text);
        if (text.trim() === "" || !Number.isFinite(parsed)) {
          setText(String(value));
          return;
        }
        onCommit(parsed);
      }}
    />
  );
}

export function Segment<T extends string | number>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        "grid gap-1 rounded-2xl bg-cream p-1",
        options.length === 4 ? "grid-cols-2" : options.length === 2 ? "grid-cols-2" : "grid-cols-3",
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={String(option.value)}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "min-h-11 rounded-xl px-2 text-sm font-medium",
              selected ? "bg-paper text-ink" : "text-muted",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function ToggleRow({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <label htmlFor={id} className="min-w-0">
        <span className="block font-medium">{label}</span>
        {hint ? <span className="mt-0.5 block text-sm text-muted">{hint}</span> : null}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition-colors",
          checked ? "bg-forest" : "bg-line",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-6 rounded-full bg-paper",
            checked ? "right-0.5" : "left-0.5",
          )}
        />
        <span className="sr-only">{label}</span>
      </button>
    </div>
  );
}

export function Sheet({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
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
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
      <button type="button" className="absolute inset-0 bg-ink/40" aria-label="Close" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative z-10 max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl bg-paper px-5 pt-4 pb-8 md:max-w-md md:rounded-3xl"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-serif text-2xl">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid size-11 place-items-center rounded-full text-ink"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Notice({ tone = "clay", children }: { tone?: "clay" | "moss"; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-2xl px-4 py-3 text-sm leading-relaxed",
        tone === "clay" ? "bg-clay-soft text-clay-ink" : "bg-moss text-forest",
      )}
    >
      {children}
    </div>
  );
}
