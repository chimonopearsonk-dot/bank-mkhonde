import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, CalendarCheck, HandCoins, Landmark, SlidersHorizontal, Users, Wallet } from "lucide-react";
import { closeBlockers, nextOpenDate } from "@/lib/sacco/engine";
import { useBooks, useSacco } from "@/lib/sacco/store";
import { cn } from "@/components/sacco/ui";

const HydratedContext = createContext(false);

export function useHydrated() {
  return useContext(HydratedContext);
}

const NAV = [
  { to: "/", label: "Circle", icon: Landmark },
  { to: "/meet", label: "Sitting", icon: CalendarCheck },
  { to: "/loans", label: "Credit", icon: HandCoins },
  { to: "/members", label: "People", icon: Users },
  { to: "/cycle", label: "Payout", icon: Wallet },
] as const;

function isActive(path: string, to: string) {
  if (to === "/") return path === "/";
  return path === to || path.startsWith(`${to}/`);
}

export function Shell({
  title,
  hideTitleOnMobile = false,
  back,
  children,
}: {
  title: string;
  hideTitleOnMobile?: boolean;
  back?: { to: "/members"; label: string };
  children: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const path = useRouterState({ select: (state) => state.location.pathname });
  const books = useBooks();
  const groupName = books.rules.groupName.trim() || "Bank Mkhonde";
  const showCircle = groupName.toLowerCase() !== "bank mkhonde";
  const payoutReady =
    nextOpenDate(books.rules, books.meetings) === null && closeBlockers(books).length === 0;

  useEffect(() => {
    let live = true;
    void Promise.resolve(useSacco.persist.rehydrate()).then(() => {
      if (live) setReady(true);
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <HydratedContext.Provider value={ready}>
      <div className="min-h-dvh bg-cream text-ink">
        <div className="mx-auto flex min-h-dvh w-full max-w-6xl">
          <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-line bg-paper px-4 py-6 md:flex">
            <Link to="/" className="px-3">
              <span className="block font-serif text-3xl leading-none text-forest">Bank Mkhonde</span>
              {showCircle ? (
                <span className="mt-1 block truncate text-sm text-muted">{groupName}</span>
              ) : null}
            </Link>
            <nav className="mt-8 flex flex-col gap-1" aria-label="Circle">
              {NAV.map((item) => {
                const active = isActive(path, item.to);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium",
                      active ? "bg-moss text-forest" : "text-ink",
                    )}
                  >
                    <Icon className="size-5" />
                    {item.label}
                    {item.to === "/cycle" && payoutReady ? (
                      <span className="ml-auto size-2 rounded-full bg-clay" aria-label="Ready to pay out" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>
            <Link
              to="/rules"
              aria-current={path === "/rules" ? "page" : undefined}
              className={cn(
                "mt-2 flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium",
                path === "/rules" ? "bg-moss text-forest" : "text-ink",
              )}
            >
              <SlidersHorizontal className="size-5" />
              Terms
            </Link>
            <p className="mt-auto px-3 text-sm text-muted">A circle that saves, lends, and pays out together.</p>
          </aside>

          <div className="flex min-w-0 flex-1 flex-col">
            <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-cream/95 px-4 backdrop-blur md:hidden">
              <Link to="/" className="min-w-0">
                <span className="block font-serif text-xl leading-none text-forest">Bank Mkhonde</span>
                {showCircle ? (
                  <span className="block truncate text-xs text-muted">{groupName}</span>
                ) : null}
              </Link>
              <Link
                to="/rules"
                aria-label="Circle terms"
                aria-current={path === "/rules" ? "page" : undefined}
                className="grid size-11 place-items-center rounded-full"
              >
                <SlidersHorizontal className="size-5" />
              </Link>
            </header>

            <main className="mx-auto w-full max-w-xl self-center px-4 pt-2 pb-28 md:px-8 md:pt-8 md:pb-16">
              {back ? (
                <Link
                  to={back.to}
                  className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-forest"
                >
                  <ArrowLeft className="size-4" />
                  {back.label}
                </Link>
              ) : null}
              <h1
                className={cn(
                  "font-serif text-3xl",
                  hideTitleOnMobile ? "sr-only" : back ? "pt-1" : "pt-1",
                )}
              >
                {title}
              </h1>
              <div className={cn(!hideTitleOnMobile && "mt-4")}>{children}</div>
            </main>
          </div>
        </div>

        <nav
          className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper md:hidden"
          aria-label="Circle"
        >
          <div className="grid h-16 grid-cols-5">
            {NAV.map((item) => {
              const active = isActive(path, item.to);
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex flex-col items-center justify-center gap-0.5 text-xs font-medium",
                    active ? "text-forest" : "text-muted",
                  )}
                >
                  <Icon className="size-5" />
                  {item.label}
                  {item.to === "/cycle" && payoutReady ? (
                    <span className="absolute top-2 right-4 size-2 rounded-full bg-clay" />
                  ) : null}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </HydratedContext.Provider>
  );
}
