import { Columns3, Plus, Search } from "lucide-react";
import Input from "@/components/common/Input";
import Select from "@/components/common/Select";
import Button from "@/components/common/Button";
import { TASK_PRIORITY_OPTIONS } from "@/constants/taskConstants";
import { useColumnUIStore } from "@/store/columnUIStore";

/* ════ ▶ TASK FILTERS ════ */

const TaskFilters = ({
  search,
  onSearchChange,
  priority,
  onPriorityChange,
  onAddClick,
  addDisabled,
}) => {
  const openAddColumn = useColumnUIStore((state) => state.openAddColumn);

  return (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-4 px-4 pb-6 pt-8 sm:flex-row sm:items-end sm:justify-between sm:px-8">
      <div>
        <span className="inline-block rounded-full bg-(--color-accent-soft) px-3 py-1 text-xs font-semibold uppercase tracking-wide text-(--color-accent-strong)">
          Board
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-(--color-text)">
          Your tasks
        </h1>
        <p className="mt-1 text-sm text-(--color-text-muted)">Drag a card to move it between columns.</p>
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="w-full sm:w-56">
          <Input
            icon={Search}
            placeholder="Search tasks…"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search tasks"
          />
        </div>
        <div className="w-full sm:w-40">
          <Select
            options={TASK_PRIORITY_OPTIONS}
            placeholder="All priorities"
            value={priority}
            onChange={(event) => onPriorityChange(event.target.value)}
            aria-label="Filter by priority"
          />
        </div>
        <Button icon={Columns3} variant="secondary" onClick={openAddColumn} className="shrink-0">
          Add column
        </Button>
        <Button
          icon={Plus}
          onClick={onAddClick}
          disabled={addDisabled}
          title={addDisabled ? "Add a column first" : undefined}
          className="shrink-0"
        >
          Add task
        </Button>
      </div>
    </div>
  );
};

export default TaskFilters;
