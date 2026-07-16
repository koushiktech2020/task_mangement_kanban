import { useState } from "react";
import { LogOut, SquareKanban } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { getInitials } from "@/utils/getInitials";
import ConfirmDialog from "@/components/common/ConfirmDialog";

/* ════ ▶ HEADER ════ */

const Header = () => {
  const { user, logout } = useAuth();
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-(--color-border)/70 bg-(--color-surface)/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] w-full max-w-[1600px] items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="relative flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-(--color-accent) to-(--color-accent-strong) text-(--color-accent-ink) shadow-[0_4px_14px_rgba(37,99,235,0.28)] ring-1 ring-white/15">
            <SquareKanban className="size-[18px]" strokeWidth={2.25} />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/20 to-transparent" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-semibold tracking-tight text-(--color-text)">
              Taskboard
            </span>
            <span className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-(--color-text-faint)">
              plan · drag · ship
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2.5 rounded-full py-1 pl-1 pr-3.5 transition-colors hover:bg-(--color-surface-3) sm:flex">
            <div className="flex size-8 items-center justify-center rounded-full bg-(--color-accent-soft) font-mono text-xs font-semibold text-(--color-accent-strong) ring-2 ring-(--color-surface)">
              {getInitials(user?.name)}
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[13px] font-medium text-(--color-text)">{user?.name}</span>
              <span className="mt-0.5 text-[11px] text-(--color-text-faint)">{user?.email}</span>
            </div>
          </div>

          <span className="hidden h-7 w-px bg-(--color-border) sm:block" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setIsLogoutConfirmOpen(true)}
            aria-label="Sign out"
            className="flex size-9 items-center justify-center rounded-xl text-(--color-text-faint) transition-colors hover:bg-(--color-danger-soft) hover:text-(--color-danger)"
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
