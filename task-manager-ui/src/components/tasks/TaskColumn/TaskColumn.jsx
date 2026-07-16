import { useDroppable } from "@dnd-kit/core";
import { Inbox } from "lucide-react";
import TaskCard from "@/components/tasks/TaskCard";
import EmptyState from "@/components/common/EmptyState";
import { cx } from "@/utils/classNames";

/* ════ ▶ TASK COLUMN ════ */
/* A plain white card (rounded-xl border shadow-sm), matching
   react_demo's section styling — no heavy shadows or exotic radii. */

const TaskColumn = ({ column, tasks, onEdit, onDelete }) => {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div className="flex min-w-[264px] flex-1 flex-col">
      <div className="flex flex-1 flex-col rounded-xl border border-(--color-border) bg-(--color-surface) shadow-sm">
        <div className="flex items-center justify-between px-4 pb-3 pt-4">
          <div className="flex items-center gap-2">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: column.color }}
              aria-hidden="true"
            />
            <div>
              <h2 className="text-[13px] font-semibold uppercase tracking-wide text-(--color-text)">
                {column.label}
              </h2>
              <p className="text-[11px] text-(--color-text-faint)">{column.description}</p>
            </div>
          </div>
          <span className="min-w-[22px] rounded-full bg-(--color-surface-3) px-2 py-0.5 text-center text-[11px] font-medium text-(--color-text-muted)">
            {tasks.length}
          </span>
        </div>

        <div className="h-px bg-(--color-border-soft)" />

        <div
          ref={setNodeRef}
          className={cx(
            "flex min-h-[220px] flex-1 flex-col gap-2.5 rounded-b-xl p-3 transition-colors duration-150",
            isOver && "bg-(--color-accent-soft)"
          )}
        >
          {tasks.length === 0 ? (
            <EmptyState icon={Inbox} title="No tasks here" description="Drag a card over, or add a new one." />
          ) : (
            tasks.map((task) => (
              <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskColumn;
