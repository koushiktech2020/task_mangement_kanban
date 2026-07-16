import { useDraggable } from "@dnd-kit/core";
import { CalendarClock, Pencil, Trash2 } from "lucide-react";
import { PRIORITY_META } from "@/constants/taskConstants";
import { formatShortDate, isOverdue } from "@/utils/formatDate";
import { cx } from "@/utils/classNames";
import Badge from "@/components/common/Badge";

/* ════ ▶ TASK CARD ════ */
/* The whole card is both the drag handle and the click target for
   editing. dnd-kit's PointerSensor (activationConstraint: distance)
   tells a real drag apart from a plain click, so both can share the
   same surface — no separate grip icon needed. Edit/delete buttons
   stop propagation so they don't also trigger "open edit". */

const TaskCard = ({ task, onEdit, onDelete }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
    data: { status: task.status },
  });

  const priority = PRIORITY_META[task.priority];
  const dueLabel = formatShortDate(task.dueDate);
  const overdue = isOverdue(task.dueDate, task.status);

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  const stop = (fn) => (event) => {
    event.stopPropagation();
    fn(task);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => onEdit(task)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter") onEdit(task);
      }}
      className={cx(
        "group relative cursor-grab touch-none rounded-2xl border border-(--color-border) bg-(--color-surface) p-4 text-left transition-all duration-200 active:cursor-grabbing",
        isDragging
          ? "z-40 rotate-1 opacity-95 shadow-elevated"
          : "shadow-card hover:-translate-y-0.5 hover:border-(--color-border) hover:shadow-card-hover"
      )}
    >
      {/* Priority signal bar */}
      <span
        className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full opacity-90"
        style={{ backgroundColor: priority.color }}
        aria-hidden="true"
      />

      <div className="min-w-0 pl-3">
        <p className="text-[13.5px] font-semibold leading-snug tracking-tight text-(--color-text)">
          {task.title}
        </p>

        {task.description && (
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-(--color-text-muted)">
            {task.description}
          </p>
        )}

        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-(--color-border-soft) pt-3">
          <div className="flex min-w-0 items-center gap-2">
            <Badge color={priority.color}>{priority.label}</Badge>
            {dueLabel && (
              <span
                className={cx(
                  "inline-flex items-center gap-1 whitespace-nowrap font-mono text-[11px]",
                  overdue ? "font-medium text-(--color-danger)" : "text-(--color-text-faint)"
                )}
              >
                <CalendarClock className="size-3" />
                {dueLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-0.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
            <button
              type="button"
              onClick={stop(onEdit)}
              aria-label="Edit task"
              className="rounded-lg p-1.5 text-(--color-text-faint) transition-colors hover:bg-(--color-surface-3) hover:text-(--color-text)"
            >
              <Pencil className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={stop(onDelete)}
              aria-label="Delete task"
              className="rounded-lg p-1.5 text-(--color-text-faint) transition-colors hover:bg-(--color-danger-soft) hover:text-(--color-danger)"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
