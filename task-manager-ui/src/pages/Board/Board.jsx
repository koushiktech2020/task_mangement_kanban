import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import TaskFilters from "@/components/tasks/TaskFilters";
import TaskBoard from "@/components/tasks/TaskBoard";
import TaskFormModal from "@/components/tasks/TaskFormModal";
import DeleteTaskDialog from "@/components/tasks/DeleteTaskDialog";
import Loader from "@/components/common/Loader";
import EmptyState from "@/components/common/EmptyState";
import { useTasksQuery } from "@/hooks/useTasks";
import { useTaskUIStore } from "@/store/taskUIStore";
import { useDebounce } from "@/hooks/useDebounce";

/* ════ ▶ BOARD PAGE ════ */

const Board = () => {
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("");
  const debouncedSearch = useDebounce(search);

  const { data, isLoading, isError, error } = useTasksQuery({
    search: debouncedSearch || undefined,
    priority: priority || undefined,
  });

  const formModalTask = useTaskUIStore((state) => state.formModalTask);
  const openCreateModal = useTaskUIStore((state) => state.openCreateModal);
  const openEditModal = useTaskUIStore((state) => state.openEditModal);
  const closeFormModal = useTaskUIStore((state) => state.closeFormModal);

  const taskPendingDelete = useTaskUIStore((state) => state.taskPendingDelete);
  const openDeleteDialog = useTaskUIStore((state) => state.openDeleteDialog);
  const closeDeleteDialog = useTaskUIStore((state) => state.closeDeleteDialog);

  return (
    <div className="flex flex-1 flex-col">
      <TaskFilters
        search={search}
        onSearchChange={setSearch}
        priority={priority}
        onPriorityChange={setPriority}
        onAddClick={openCreateModal}
      />

      {isLoading && <Loader label="Loading your board…" fullHeight />}

      {isError && (
        <div className="px-4 sm:px-6">
          <EmptyState
            icon={AlertTriangle}
            title="Couldn't load your tasks"
            description={error?.message || "Check that the API is running and try again."}
          />
        </div>
      )}

      {data && <TaskBoard tasks={data.tasks} onEdit={openEditModal} onDelete={openDeleteDialog} />}

      <TaskFormModal task={formModalTask} onClose={closeFormModal} />
      <DeleteTaskDialog task={taskPendingDelete} onClose={closeDeleteDialog} />
    </div>
  );
};

export default Board;
