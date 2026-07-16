import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { taskService } from "@/services/taskService";
import { QUERY_KEYS } from "@/config/queryClient";

/* ════ ▶ FETCH — all tasks matching the current filters ════ */
/* The board is a fixed 3-column layout (Queued / In progress / Done),
   so we always fetch every status and group client-side — a `status`
   filter would just hide whole columns, which isn't how a kanban
   board should behave. `limit` is set high because the board wants
   every matching task at once, not one paginated page of it. */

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

/* ════ ▶ UPDATE STATUS (drag-and-drop) ════ */
/* Optimistic: the card should snap into the new column immediately,
   then reconcile with the server. Rolls back on failure. */

export const useUpdateTaskStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }) => taskService.updateTask(id, { status }),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] });
      const previous = queryClient.getQueriesData({ queryKey: ["tasks"] });

      queryClient.setQueriesData({ queryKey: ["tasks"] }, (old) => {
        if (!old) return old;
        return {
          ...old,
          tasks: old.tasks.map((task) => (task.id === id ? { ...task, status } : task)),
        };
      });

      return { previous };
    },
    onError: (error, variables, context) => {
      context?.previous?.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
      toast.error(error.message || "Couldn't move the task");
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
