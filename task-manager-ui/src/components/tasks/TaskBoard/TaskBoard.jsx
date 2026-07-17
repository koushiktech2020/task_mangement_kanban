import { useMemo, useState } from "react";
import { DndContext, DragOverlay, PointerSensor, closestCorners, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, arrayMove, horizontalListSortingStrategy } from "@dnd-kit/sortable";
import TaskColumn from "@/components/tasks/TaskColumn";
import TaskCard from "@/components/tasks/TaskCard";
import AddColumnButton from "@/components/tasks/AddColumnButton";
import { useUpdateTaskColumn, useReorderTasks } from "@/hooks/useTasks";
import { useReorderColumns } from "@/hooks/useColumns";

/* ════ ▶ HELPERS ════ */

const buildTasksByColumn = (columns, tasks) => {
  const grouped = Object.fromEntries(columns.map((column) => [column.id, []]));
  const sorted = [...tasks].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  for (const task of sorted) {
    (grouped[task.column] ??= []).push(task.id);
  }
  return grouped;
};

const columnsSignature = (columns) => columns.map((column) => column.id).join(",");
const tasksSignature = (tasks) =>
  tasks
    .map((task) => `${task.id}:${task.column}:${task.order}`)
    .sort()
    .join(",");

/* ════ ▶ TASK BOARD ════ */
/* Columns and the cards inside them are both drag-reorderable, and a
   card can be dragged from one column into another. dnd-kit only knows
   about ids, not "where things go visually" — so the board keeps its
   own local copy of the column order and each column's card order,
   updates that copy live as the drag moves, and persists the final
   result to the server once the drag ends.

   That local copy is resynced whenever the server data meaningfully
   changes (new/removed task, a different order) — done during render
   by comparing against a signature of the last data we saw, which is
   React's recommended way to "adjust state when props change" without
   the extra render + effect round-trip a useEffect would cost here. */

const TaskBoard = ({ columns, tasks, onEdit, onDelete }) => {
  const [lastColumnsSig, setLastColumnsSig] = useState(() => columnsSignature(columns));
  const [columnOrder, setColumnOrder] = useState(() => columns.map((column) => column.id));

  const [lastTasksSig, setLastTasksSig] = useState(() => tasksSignature(tasks));
  const [tasksByColumn, setTasksByColumn] = useState(() => buildTasksByColumn(columns, tasks));

  const [activeItem, setActiveItem] = useState(null); // { type: "column" | "task", id }

  const currentColumnsSig = columnsSignature(columns);
  if (currentColumnsSig !== lastColumnsSig) {
    setLastColumnsSig(currentColumnsSig);
    setColumnOrder(columns.map((column) => column.id));
  }

  const currentTasksSig = tasksSignature(tasks);
  if (currentTasksSig !== lastTasksSig) {
    setLastTasksSig(currentTasksSig);
    setTasksByColumn(buildTasksByColumn(columns, tasks));
  }

  const updateTaskColumn = useUpdateTaskColumn();
  const reorderTasks = useReorderTasks();
  const reorderColumns = useReorderColumns();

  const columnsById = useMemo(
    () => Object.fromEntries(columns.map((column) => [column.id, column])),
    [columns]
  );
  const tasksById = useMemo(() => Object.fromEntries(tasks.map((task) => [task.id, task])), [tasks]);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const findColumnOfTask = (taskId) =>
    Object.keys(tasksByColumn).find((columnId) => tasksByColumn[columnId].includes(taskId));

  const handleDragStart = (event) => {
    const { id, data } = event.active;
    setActiveItem({ type: data.current?.type === "column" ? "column" : "task", id });
  };

  /* Live-move a card into another column while still dragging, so it
     visually appears there before the drop — this is what makes
     cross-column dragging feel responsive instead of snapping only
     on release. */
  const handleDragOver = (event) => {
    const { active, over } = event;
    if (!over || active.data.current?.type !== "task") return;

    const activeId = active.id;
    const overId = over.id;
    if (activeId === overId) return;

    const activeColumn = findColumnOfTask(activeId);
    const overColumn = tasksByColumn[overId] ? overId : findColumnOfTask(overId);
    if (!activeColumn || !overColumn || activeColumn === overColumn) return;

    setTasksByColumn((prev) => {
      const sourceItems = prev[activeColumn].filter((id) => id !== activeId);
      const overIndex = prev[overColumn].indexOf(overId);
      const destItems = [...prev[overColumn]];
      destItems.splice(overIndex >= 0 ? overIndex : destItems.length, 0, activeId);
      return { ...prev, [activeColumn]: sourceItems, [overColumn]: destItems };
    });
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveItem(null);
    if (!over) return;

    if (active.data.current?.type === "column") {
      if (active.id === over.id) return;
      const oldIndex = columnOrder.indexOf(active.id);
      const newIndex = columnOrder.indexOf(over.id);
      const next = arrayMove(columnOrder, oldIndex, newIndex);
      setColumnOrder(next);
      reorderColumns.mutate(next);
      return;
    }

    const activeId = active.id;
    const overId = over.id;
    const activeColumn = findColumnOfTask(activeId);
    const overColumn = tasksByColumn[overId] ? overId : findColumnOfTask(overId);
    if (!activeColumn || !overColumn) return;

    let finalOrderedIds = tasksByColumn[overColumn];

    if (activeColumn === overColumn) {
      const oldIndex = finalOrderedIds.indexOf(activeId);
      const newIndex = finalOrderedIds.indexOf(overId);
      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        finalOrderedIds = arrayMove(finalOrderedIds, oldIndex, newIndex);
        setTasksByColumn((prev) => ({ ...prev, [overColumn]: finalOrderedIds }));
      }
    }

    reorderTasks.mutate(finalOrderedIds);

    const originalTask = tasksById[activeId];
    if (originalTask && originalTask.column !== overColumn) {
      updateTaskColumn.mutate({ id: activeId, column: overColumn });
    }
  };

  const orderedColumns = columnOrder.map((id) => columnsById[id]).filter(Boolean);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveItem(null)}
    >
      <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
        <div className="flex w-full flex-1 items-start gap-3 overflow-x-auto px-4 pb-6 pt-4 sm:px-8">
          {orderedColumns.map((column) => (
            <TaskColumn
              key={column.id}
              column={column}
              tasks={(tasksByColumn[column.id] || []).map((id) => tasksById[id]).filter(Boolean)}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
          {orderedColumns.length === 0 && <AddColumnButton />}
        </div>
      </SortableContext>

      <DragOverlay dropAnimation={{ duration: 180, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }}>
        {activeItem?.type === "task" && tasksById[activeItem.id] ? (
          <div className="w-72">
            <TaskCard task={tasksById[activeItem.id]} onEdit={() => {}} onDelete={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default TaskBoard;
