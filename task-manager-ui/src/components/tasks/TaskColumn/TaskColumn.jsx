import { useSortable, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Plus, Trash2 } from "lucide-react";
import TaskCard from "@/components/tasks/TaskCard";
import { cx } from "@/utils/classNames";
import { useTaskUIStore } from "@/store/taskUIStore";
import { useColumnUIStore } from "@/store/columnUIStore";

/* ════ ▶ TASK COLUMN (folder-tab list) ════ */
/* A small die-cut tab in the column's own color pokes up above the
   body, like a manila folder pinned to the drafting-table canvas —
   the board's signature detail. The tab + header together are the
   drag handle for reordering columns; the "+" and trash icons stop
   pointer propagation so a click never gets mistaken for a drag. */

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

  const stopDrag = (event) => event.stopPropagation();

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cx("flex w-[272px] shrink-0 flex-col self-start", isDragging && "z-30 opacity-60")}
    >
      <div
        {...attributes}
        {...listeners}
        className="column-tab ml-3 h-3 w-20 cursor-grab touch-none active:cursor-grabbing"
        style={{ backgroundColor: column.color }}
        aria-hidden="true"
      />

      <div className="flex flex-col rounded-b-xl rounded-tr-xl border border-(--color-border) bg-(--color-list-bg) p-2 shadow-[0_10px_25px_-10px_rgba(0,0,0,0.4)]">
        <div
          {...attributes}
          {...listeners}
          className="flex cursor-grab touch-none items-center justify-between gap-2 rounded-lg px-1.5 py-1.5 active:cursor-grabbing"
        >
          <div className="flex min-w-0 items-center gap-1.5">
            <GripVertical className="size-3.5 shrink-0 text-(--color-text-faint)" />
            <h2 className="font-display truncate text-[13px] font-semibold text-(--color-text)">
              {column.name}
            </h2>
            <span className="font-mono-ui shrink-0 text-[11px] font-medium text-(--color-text-faint)">
              {tasks.length}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-0.5">
            <button
              type="button"
              onClick={() => openCreateModal(column.id)}
              onPointerDown={stopDrag}
              aria-label={`Add task to ${column.name}`}
              className="rounded-md p-1 text-(--color-text-faint) transition-colors hover:bg-(--color-list-bg-hover) hover:text-(--color-accent)"
            >
              <Plus className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => openDeleteColumnDialog(column)}
              onPointerDown={stopDrag}
              aria-label={`Delete ${column.name} column`}
              className="rounded-md p-1 text-(--color-text-faint) transition-colors hover:bg-(--color-danger-soft) hover:text-(--color-danger)"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        </div>

        <div
          className={cx(
            "flex min-h-[8px] flex-col gap-2 rounded-lg px-0.5 py-1 transition-colors duration-150",
            isOver && "bg-(--color-accent-soft)"
          )}
        >
          <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
            ))}
          </SortableContext>
        </div>

        <button
          type="button"
          onClick={() => openCreateModal(column.id)}
          className="mt-1 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-[13px] font-medium text-(--color-text-faint) transition-colors hover:bg-(--color-list-bg-hover) hover:text-(--color-text-muted)"
        >
          <Plus className="size-4" />
          Add a card
        </button>
      </div>
    </div>
  );
};

export default TaskColumn;
