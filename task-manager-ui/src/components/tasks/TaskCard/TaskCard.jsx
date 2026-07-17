import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CalendarClock, Pencil, Trash2 } from "lucide-react";
import { PRIORITY_META } from "@/constants/taskConstants";
import { formatShortDate, isOverdue } from "@/utils/formatDate";
import { cx } from "@/utils/classNames";
import Badge from "@/components/common/Badge";

/* ════ ▶ TASK CARD (index card) ════ */
/* Styled like an index card pinned to the board: a stamped priority
   dot in the corner, a dashed "tear line" separating the body from
   the meta row, and a monospaced due-date chip that reads like a
   date stamp. The whole card is both the drag handle and the click
   target for editing — dnd-kit's PointerSensor (activationConstraint:
   distance) tells a real drag apart from a plain click. Edit/delete
   buttons stop propagation so they don't also trigger "open edit". */

const TaskCard = ({ task, onEdit, onDelete }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: { type: "task", column: task.column },
  });

  const priority = PRIORITY_META[task.priority];
  const dueLabel = formatShortDate(task.dueDate);
  const overdue = isOverdue(task.dueDate);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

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
        "relative cursor-grab touch-none rounded-lg border bg-(--color-surface) p-3.5 text-left transition-all duration-150",
        isDragging
          ? "z-40 scale-[1.02] border-(--color-accent) opacity-50 shadow-lg"
          : "border-(--color-border) shadow-[0_1px_2px_rgba(15,23,42,0.05)] hover:-translate-y-0.5 hover:border-(--color-border-input) hover:shadow-[0_10px_22px_rgba(15,23,42,0.1)] active:cursor-grabbing"
      )}
    >
      <div className="flex min-w-0 items-start justify-between gap-2">
        <div className="flex min-w-0 items-start gap-2">
          <span
            className="mt-1 size-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: priority.color, boxShadow: "0 0 0 2px var(--color-surface)" }}
            aria-hidden="true"
          />
          <p className="text-[13.5px] font-semibold leading-snug text-(--color-text)">{task.title}</p>
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            onClick={stop(onEdit)}
            aria-label="Edit task"
            className="rounded-md p-1 text-(--color-text-faint) transition-colors hover:bg-(--color-surface-3) hover:text-(--color-text)"
          >
            <Pencil className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={stop(onDelete)}
            aria-label="Delete task"
            className="rounded-md p-1 text-(--color-text-faint) transition-colors hover:bg-(--color-danger-soft) hover:text-(--color-danger)"
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="mt-1.5 line-clamp-2 pl-4 text-xs leading-relaxed text-(--color-text-muted)">
          {task.description}
        </p>
      )}

      <div className="card-tear mt-3 flex min-w-0 items-center justify-between gap-2 pt-2.5">
        <Badge color={priority.color}>{priority.label}</Badge>
        {dueLabel && (
          <span
            className={cx(
              "font-mono-ui inline-flex items-center gap-1 whitespace-nowrap rounded px-1.5 py-0.5 text-[11px]",
              overdue
                ? "bg-(--color-danger-soft) font-medium text-(--color-danger)"
                : "text-(--color-text-faint)"
            )}
          >
            <CalendarClock className="size-3" />
            {dueLabel}
          </span>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
