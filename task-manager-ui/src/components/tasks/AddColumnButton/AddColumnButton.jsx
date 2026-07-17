import { Plus } from "lucide-react";
import { useColumnUIStore } from "@/store/columnUIStore";

/* ════ ▶ ADD COLUMN BUTTON ════ */
/* A translucent, column-shaped affordance that floats on the board's
   colored canvas, matching Trello's "+ Add another list" tile.
   Convenient once someone has scrolled there, but not the only way
   in: the filter bar has a persistent "Add column" button too, so new
   users don't have to discover this one by scrolling first. Both
   open the same modal. */

const AddColumnButton = () => {
  const openAddColumn = useColumnUIStore((state) => state.openAddColumn);

  return (
    <div className="w-[272px] shrink-0">
      <button
        type="button"
        onClick={openAddColumn}
        className="flex h-11 w-full items-center gap-1.5 rounded-xl border border-white/10 bg-white/10 px-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-(--color-accent)/40 hover:bg-white/15"
      >
        <Plus className="size-4" />
        Add another list
      </button>
    </div>
  );
};

export default AddColumnButton;
