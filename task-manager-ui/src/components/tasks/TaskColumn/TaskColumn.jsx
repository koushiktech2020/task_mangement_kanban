import { useSortable, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Inbox, Plus, Trash2 } from "lucide-react";
import TaskCard from "@/components/tasks/TaskCard";
import EmptyState from "@/components/common/EmptyState";
import { cx } from "@/utils/classNames";
import { useTaskUIStore } from "@/store/taskUIStore";
import { useColumnUIStore } from "@/store/columnUIStore";

/* ════ ▶ TASK COLUMN ════ */
/* A plain white card (rounded-xl border shadow-sm), matching
   react_demo's section styling. The grip icon in the header is this
   column's own drag handle (so columns can be reordered on the board);
   the "+" adds a task directly into this column; the trash icon
   (hover-only) deletes the whole column, cascading on the backend. */

const TaskColumn = ({ column, tasks, onEdit, onDelete }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
    isOver,
  } = useSortable({ id: column.id, data: { type: "column" } });

  const openCreateModal = useTaskUIStore((state) => state.openCreateModal);
  const openDeleteColumnDialog = useColumnUIStore((state) => state.openDeleteColumnDialog);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const taskIds = tasks.map((task) => task.id);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cx("flex min-w-[264px] flex-1 flex-col", isDragging && "z-30 opacity-60")}
    >
      <div className="flex flex-1 flex-col rounded-xl border border-(--color-border) bg-(--color-surface) shadow-sm">
        <div className="group/header flex items-center justify-between px-3 pb-3 pt-3">
          <div className="flex min-w-0 items-center gap-1.5">
            <button
              type="button"
              {...attributes}
              {...listeners}
              aria-label={`Drag ${column.name} column`}
              className="cursor-grab touch-none rounded-md p-0.5 text-(--color-text-faint) opacity-0 transition-opacity hover:bg-(--color-surface-3) active:cursor-grabbing group-hover/header:opacity-100"
            >
              <GripVertical className="size-4" />
            </button>
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: column.color }}
              aria-hidden="true"
            />
            <h2 className="truncate text-[13px] font-semibold uppercase tracking-wide text-(--color-text)">
              {column.name}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <span className="min-w-[22px] rounded-full bg-(--color-surface-3) px-2 py-0.5 text-center text-[11px] font-medium text-(--color-text-muted)">
              {tasks.length}
            </span>
            <button
              type="button"
              onClick={() => openCreateModal(column.id)}
              aria-label={`Add task to ${column.name}`}
              className="rounded-md p-1 text-(--color-text-faint) transition-colors hover:bg-(--color-accent-soft) hover:text-(--color-accent)"
            >
              <Plus className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => openDeleteColumnDialog(column)}
              aria-label={`Delete ${column.name} column`}
              className="rounded-md p-1 text-(--color-text-faint) opacity-0 transition-opacity hover:bg-(--color-danger-soft) hover:text-(--color-danger) group-hover/header:opacity-100"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        </div>

        <div className="h-px bg-(--color-border-soft)" />

        <div
          className={cx(
            "flex min-h-[220px] flex-1 flex-col gap-2.5 rounded-b-xl p-3 transition-colors duration-150",
            isOver && "bg-(--color-accent-soft)"
          )}
        >
          <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
            {tasks.length === 0 ? (
              <EmptyState icon={Inbox} title="No tasks here" description="Drag a card over, or add a new one." />
            ) : (
              tasks.map((task) => (
                <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
              ))
            )}
          </SortableContext>
        </div>
      </div>
    </div>
  );
};

export default TaskColumn;
