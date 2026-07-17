import { SquareKanban, LayoutGrid, MoveRight, Flag, Search } from "lucide-react";

/* ════ ▶ AUTH LAYOUT ════ */
/* Split-screen shell for Login/Register, styled like react_demo's Home
   hero: a light blue-tinted panel, a pill badge, a bold heading with
   one blue-600 accent word, and a plain feature list — no dark
   gradients or glow effects. The right panel centers the form. */

const FEATURES = [
  {
    icon: LayoutGrid,
    title: "One board, every task",
    description: "Queued, in progress, and done — all your work in three clear columns.",
  },
  {
    icon: MoveRight,
    title: "Drag to update",
    description: "Move a card forward as you work on it. No forms, no status dropdowns.",
  },
  {
    icon: Flag,
    title: "Priority & due dates",
    description: "Flag what's urgent and see at a glance what's overdue.",
  },
  {
    icon: Search,
    title: "Find anything fast",
    description: "Search and filter so a busy board never feels overwhelming.",
  },
];

const AuthLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen">
      {/* Product story panel — desktop only */}
      <div className="relative hidden w-[44%] max-w-[540px] flex-col justify-center overflow-hidden border-r border-(--color-border) bg-(--color-accent-soft) px-10 py-12 lg:flex">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-(--color-accent) text-(--color-accent-ink)">
            <SquareKanban className="size-[18px]" strokeWidth={2.25} />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-(--color-text)">Taskboard</span>
        </div>

        <span className="mt-10 inline-block w-fit rounded-full bg-(--color-surface) px-4 py-1 text-xs font-semibold uppercase tracking-wide text-(--color-accent-strong)">
          Simple task tracking
        </span>

        <h1 className="mt-4 text-[32px] font-extrabold leading-[1.15] tracking-tight text-(--color-text)">
          Plan your work.
          <br />
          <span className="text-(--color-accent)">Actually ship it.</span>
        </h1>

        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-(--color-text-muted)">
          A focused kanban board for your day-to-day tasks. Organize what's next, flag what's
          urgent, and drag things to done — no clutter, no setup.
        </p>

        <ul className="mt-10 flex flex-col gap-5">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="flex gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-(--color-surface) text-(--color-accent)">
                <feature.icon className="size-4" strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm font-semibold text-(--color-text)">{feature.title}</p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-(--color-text-muted)">
                  {feature.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-12">{children}</div>
    </div>
  );
};

export default AuthLayout;
