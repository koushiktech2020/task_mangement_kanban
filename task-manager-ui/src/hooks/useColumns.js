import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { columnService } from "@/services/columnService";

/* ════ ▶ FETCH — the logged-in user's columns, in display order ════ */

export const useColumnsQuery = () => {
  return useQuery({
    queryKey: ["columns"],
    queryFn: columnService.getColumns,
  });
};

/* ════ ▶ CREATE ════ */

export const useCreateColumn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: columnService.createColumn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["columns"] });
      toast.success("Column created");
    },
  });
};

/* ════ ▶ UPDATE (rename, recolor, reorder) ════ */

export const useUpdateColumn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => columnService.updateColumn(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["columns"] });
    },
  });
};

/* ════ ▶ DELETE ════ */
/* Cascades on the backend: every task still in this column is soft-deleted too. */

export const useDeleteColumn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: columnService.deleteColumn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["columns"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Column deleted");
    },
  });
};

/* ════ ▶ REORDER (drag a column to a new position) ════ */
/* The board already moved the column locally for a smooth drag, so this
   just persists the new order — one PATCH per column whose position
   changed — without needing to show a loading state or toast. */

export const useReorderColumns = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderedColumnIds) =>
      Promise.all(
        orderedColumnIds.map((id, index) => columnService.updateColumn(id, { order: index }))
      ),
    onError: () => {
      toast.error("Couldn't save the new column order");
      queryClient.invalidateQueries({ queryKey: ["columns"] });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["columns"] });
    },
  });
};
