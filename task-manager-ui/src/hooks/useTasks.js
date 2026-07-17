import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { taskService } from "@/services/taskService";
import { QUERY_KEYS } from "@/config/queryClient";

/* ════ ▶ FETCH — all tasks matching the current filters ════ */
/* The board renders one column per user-defined column, so we always
   fetch every column and group client-side — a `column` filter would
   just hide whole columns, which isn't how a kanban board should
   behave. `limit` is set high because the board wants every matching
   task at once, not one paginated page of it. */

export const useTasksQuery = (filters) => {
  const { priority, search } = filters;

  return useQuery({
    queryKey: QUERY_KEYS.tasks({ priority, search }),
    queryFn: () => taskService.getTasks({ priority, search, limit: 100 }),
  });
};

/* ════ ▶ CREATE ════ */

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskService.createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Task created");
    },
  });
};

/* ════ ▶ UPDATE (edit form) ════ */

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => taskService.updateTask(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Task updated");
    },
  });
};

/* ════ ▶ MOVE TO ANOTHER COLUMN (drag-and-drop) ════ */
/* The board (TaskBoard.jsx) already moves the card locally for a smooth
   drag, so this just persists the new column in the background —
   invalidating on settle reconciles with the server (and rolls back
   visually if the request actually failed). */

export const useUpdateTaskColumn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, column }) => taskService.updateTask(id, { column }),
    onError: (error) => {
      toast.error(error.message || "Couldn't move the task");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};

/* ════ ▶ REORDER WITHIN A COLUMN (drag-and-drop) ════ */
/* Persists the new card order for every task in one column — one PATCH
   per task whose position changed. Also used right after a cross-column
   move to set the dropped task's position in its new column. */

export const useReorderTasks = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderedTaskIds) =>
      Promise.all(
        orderedTaskIds.map((id, index) => taskService.updateTask(id, { order: index }))
      ),
    onError: (error) => {
      toast.error(error.message || "Couldn't save the new order");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};

/* ════ ▶ DELETE (soft delete) ════ */

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskService.deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Task deleted");
    },
  });
};

/* ════ ▶ IMPORT FROM CSV/XLSX ════ */
/* May create new columns as a side effect (the backend creates any
   column name it hasn't seen before), so both caches need invalidating.
   No toast here — the modal shows the full summary (created/skipped
   counts) inline, which carries more useful detail than a one-liner. */

export const useImportTasks = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskService.importTasks,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["columns"] });
    },
  });
};
