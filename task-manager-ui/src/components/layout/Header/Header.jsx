import { useState } from "react";
import { LogOut, SquareKanban } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { getInitials } from "@/utils/getInitials";
import ConfirmDialog from "@/components/common/ConfirmDialog";

/* ════ ▶ HEADER ════ */
/* Matched to react_demo's Header.jsx: sticky, white/blurred, a solid
   blue-600 logo badge, plain wordmark — no gradients or glow. */

const Header = () => {
  const { user, logout } = useAuth();
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-(--color-border) bg-(--color-surface)/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-(--color-accent) text-(--color-accent-ink)">
            <SquareKanban className="size-[18px]" strokeWidth={2.25} />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-(--color-text)">Taskboard</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2.5 sm:flex">
            <div className="flex size-8 items-center justify-center rounded-full bg-(--color-accent-soft) text-xs font-semibold text-(--color-accent-strong)">
              {getInitials(user?.name)}
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[13px] font-medium text-(--color-text)">{user?.name}</span>
              <span className="mt-0.5 text-[11px] text-(--color-text-faint)">{user?.email}</span>
            </div>
          </div>

          <span className="hidden h-6 w-px bg-(--color-border) sm:block" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setIsLogoutConfirmOpen(true)}
            aria-label="Sign out"
            className="flex size-9 items-center justify-center rounded-lg text-(--color-text-faint) transition-colors hover:bg-(--color-danger-soft) hover:text-(--color-danger)"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>

      <ConfirmDialog
        isOpen={isLogoutConfirmOpen}
        onClose={() => setIsLogoutConfirmOpen(false)}
        onConfirm={() => {
          setIsLogoutConfirmOpen(false);
          logout();
        }}
        title="Sign out of Taskboard?"
        description="You'll need to sign in again to get back to your board."
        confirmLabel="Sign out"
        variant="danger"
      />
    </header>
  );
};

export default Header;
