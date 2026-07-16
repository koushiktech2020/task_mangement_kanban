import { SquareKanban, LayoutGrid, MoveRight, Flag, Search } from "lucide-react";

/* ════ ▶ AUTH LAYOUT ════ */
/* Split-screen shell for Login/Register. The left panel is pure product
   story — what Taskboard is and why someone would want an account —
   so a first-time visitor understands the product before they're asked
   to commit to signing up. The right panel just centers whatever form
   (Login or Register) is passed in as children. */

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

const MiniBoardPreview = () => (
  <div className="relative grid grid-cols-3 gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm">
    {[
      { label: "Queued", count: 2 },
      { label: "In progress", count: 2 },
      { label: "Done", count: 1 },
    ].map((col) => (
      <div key={col.label} className="flex flex-col gap-1.5">
        <span className="px-0.5 text-[9px] font-medium uppercase tracking-wider text-slate-400">
          {col.label}
        </span>
        {Array.from({ length: col.count }).map((_, index) => (
          <div
            key={index}
            className="h-7 rounded-md bg-white/[0.07] ring-1 ring-inset ring-white/[0.06]"
          />
        ))}
      </div>
    ))}
  </div>
);

const AuthLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen">
      {/* Product story panel — desktop only */}
      <div className="relative hidden w-[44%] max-w-[540px] flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-10 py-12 text-white lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-blue-500/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
              <SquareKanban className="size-[18px]" strokeWidth={2.25} />
            </div>
            <span className="font-display text-[15px] font-semibold tracking-tight">Taskboard</span>
          </div>

          <h1 className="mt-12 font-display text-[32px] font-semibold leading-[1.15] tracking-tight">
            Plan your work.
            <br />
            Actually ship it.
          </h1>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-slate-300">
            A focused kanban board for your day-to-day tasks. Organize what's next, flag what's
            urgent, and drag things to done — no clutter, no setup.
          </p>

          <ul className="mt-10 flex flex-col gap-5">
            {FEATURES.map((feature) => (
              <li key={feature.title} className="flex gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/10">
                  <feature.icon className="size-4" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{feature.title}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-10">
          <MiniBoardPreview />
          <p className="mt-3 text-center text-[11px] text-slate-500">
            This is what your board looks like — you'll have one in about 30 seconds.
          </p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-12">{children}</div>
    </div>
  );
};

export default AuthLayout;
