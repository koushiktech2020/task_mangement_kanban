import ConfirmDialog from "@/components/common/ConfirmDialog";
import { useDeleteColumn } from "@/hooks/useColumns";

/* ════ ▶ DELETE COLUMN DIALOG ════ */

const DeleteColumnDialog = ({ column, onClose }) => {
  const deleteColumn = useDeleteColumn();

  const handleConfirm = () => {
    deleteColumn.mutate(column.id, { onSuccess: onClose });
  };

  return (
    <ConfirmDialog
      isOpen={Boolean(column)}
      onClose={onClose}
      onConfirm={handleConfirm}
      isLoading={deleteColumn.isPending}
      title="Delete this column?"
      description={
        column
          ? `"${column.name}" and every task in it will be removed from your board.`
          : ""
      }
      confirmLabel="Delete"
    />
  );
};

export default DeleteColumnDialog;
