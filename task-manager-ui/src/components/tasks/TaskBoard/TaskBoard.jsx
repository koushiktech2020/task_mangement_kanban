import { useMemo, useState } from "react";
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { BOARD_COLUMNS } from "@/constants/taskConstants";
import TaskColumn from "@/components/tasks/TaskColumn";
import TaskCard from "@/components/tasks/TaskCard";
import { useUpdateTaskStatus } from "@/hooks/useTasks";

/* ════ ▶ TASK BOARD ════ */

const TaskBoard = ({ tasks, onEdit, onDelete }) => {
  const [activeTask, setActiveTask] = useState(null);
  const updateStatus = useUpdateTaskStatus();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const tasksByColumn = useMemo(() => {
    const grouped = Object.fromEntries(BOARD_COLUMNS.map((column) => [column.id, []]));
    for (const task of tasks) {
      (grouped[task.status] ??= []).push(task);
    }
    return grouped;
  }, [tasks]);

  const handleDragStart = (event) => {
    const task = tasks.find((item) => item.id === event.active.id);
    setActiveTask(task ?? null);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const newStatus = over.id;
    const currentStatus = active.data.current?.status;

    if (newStatus !== currentStatus) {
      updateStatus.mutate({ id: active.id, status: newStatus });
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveTask(null)}
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 items-start gap-6 overflow-x-auto px-4 pb-10 sm:px-8">
        {BOARD_COLUMNS.map((column) => (
          <TaskColumn
            key={column.id}
            column={column}
            tasks={tasksByColumn[column.id]}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      <DragOverlay dropAnimation={{ duration: 180, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }}>
        {activeTask ? (
          <div className="w-[280px] rotate-2">
            <TaskCard task={activeTask} onEdit={() => {}} onDelete={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default TaskBoard;
