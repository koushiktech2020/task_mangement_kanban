import { SquareKanban } from "lucide-react";

/* ════════════════════════════════════════════════════════════
   ▶ AUTH LAYOUT
   The same ink-navy drafting-table canvas as the board itself, so
   sign-in reads as the front door of the same room — not a
   separate marketing page. One quiet, centered column: brand mark
   on top, paper card below.
   ════════════════════════════════════════════════════════════ */

const AuthLayout = ({ children }) => {
  return (
    <div className="board-canvas flex min-h-screen flex-col items-center justify-center px-4 pt-24 pb-12">
      <div className="mb-8 flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-(--color-accent) text-(--color-accent-ink)">
          <SquareKanban className="size-[18px]" strokeWidth={2.25} />
        </span>
        <span className="font-display text-lg font-semibold tracking-tight text-white">Taskboard</span>
      </div>

      {children}
    </div>
  );
};

export default AuthLayout;
