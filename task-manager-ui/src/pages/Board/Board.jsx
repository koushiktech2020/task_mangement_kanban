import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import TaskFilters from "@/components/tasks/TaskFilters";
import TaskBoard from "@/components/tasks/TaskBoard";
import TaskFormModal from "@/components/tasks/TaskFormModal";
import DeleteTaskDialog from "@/components/tasks/DeleteTaskDialog";
import DeleteColumnDialog from "@/components/tasks/DeleteColumnDialog";
import AddColumnModal from "@/components/tasks/AddColumnModal";
import Loader from "@/components/common/Loader";
import EmptyState from "@/components/common/EmptyState";
import { useTasksQuery } from "@/hooks/useTasks";
import { useColumnsQuery } from "@/hooks/useColumns";
import { useTaskUIStore } from "@/store/taskUIStore";
import { useColumnUIStore } from "@/store/columnUIStore";
import { useDebounce } from "@/hooks/useDebounce";

/* ════ ▶ BOARD PAGE ════ */

const Board = () => {
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("");
  const debouncedSearch = useDebounce(search);

  const {
    data: columnsData,
    isLoading: isLoadingColumns,
    isError: isColumnsError,
    error: columnsError,
  } = useColumnsQuery();
  const columns = columnsData?.columns ?? [];

  const { data: tasksData, isLoading: isLoadingTasks, isError: isTasksError, error: tasksError } =
    useTasksQuery({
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

  const columnPendingDelete = useColumnUIStore((state) => state.columnPendingDelete);
  const closeDeleteColumnDialog = useColumnUIStore((state) => state.closeDeleteColumnDialog);

  const isLoading = isLoadingColumns || isLoadingTasks;
  const isError = isColumnsError || isTasksError;
  const error = columnsError || tasksError;

  return (
    <div className="flex flex-1 flex-col">
      <TaskFilters
        search={search}
        onSearchChange={setSearch}
        priority={priority}
        onPriorityChange={setPriority}
        onAddClick={() => openCreateModal()}
        addDisabled={columns.length === 0}
      />

      {isLoading && <Loader label="Loading your board…" fullHeight />}

      {isError && (
        <div className="px-4 sm:px-8">
          <EmptyState
            icon={AlertTriangle}
            title="Couldn't load your board"
            description={error?.message || "Check that the API is running and try again."}
          />
        </div>
      )}

      {!isLoading && !isError && (
        <TaskBoard
          columns={columns}
          tasks={tasksData?.tasks ?? []}
          onEdit={openEditModal}
          onDelete={openDeleteDialog}
        />
      )}

      <TaskFormModal task={formModalTask} columns={columns} onClose={closeFormModal} />
      <DeleteTaskDialog task={taskPendingDelete} onClose={closeDeleteDialog} />
      <DeleteColumnDialog column={columnPendingDelete} onClose={closeDeleteColumnDialog} />
      <AddColumnModal />
    </div>
  );
};

export default Board;
