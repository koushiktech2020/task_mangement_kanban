import { Plus } from "lucide-react";
import { useColumnUIStore } from "@/store/columnUIStore";

/* ════ ▶ ADD COLUMN BUTTON ════ */
/* A column-shaped affordance at the end of the board — convenient once
   someone has scrolled there, but not the only way in: the filter bar
   has a persistent "Add column" button too, so new users don't have to
   discover this one by scrolling first. Both open the same modal. */

const AddColumnButton = () => {
  const openAddColumn = useColumnUIStore((state) => state.openAddColumn);

  return (
    <div className="min-w-[264px]">
      <button
        type="button"
        onClick={openAddColumn}
        className="flex h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-(--color-border-input) text-sm font-medium text-(--color-text-faint) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
      >
        <Plus className="size-4" />
        Add column
      </button>
    </div>
  );
};

export default AddColumnButton;
