import ConfirmDialog from "@/components/common/ConfirmDialog";
import { useDeleteTask } from "@/hooks/useTasks";

/* ════ ▶ DELETE TASK DIALOG ════ */

const DeleteTaskDialog = ({ task, onClose }) => {
  const deleteTask = useDeleteTask();

  const handleConfirm = () => {
    deleteTask.mutate(task.id, { onSuccess: onClose });
  };

  return (
    <ConfirmDialog
      isOpen={Boolean(task)}
      onClose={onClose}
      onConfirm={handleConfirm}
      isLoading={deleteTask.isPending}
      title="Delete this task?"
      description={task ? `"${task.title}" will be removed from your board.` : ""}
      confirmLabel="Delete"
    />
  );
};

export default DeleteTaskDialog;
