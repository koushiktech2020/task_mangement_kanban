import Modal from "@/components/common/Modal";
import Button from "@/components/common/Button";

/* ════ ▶ CONFIRM DIALOG ════ */

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading,
  title,
  description,
  confirmLabel = "Confirm",
  variant = "danger",
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} description={description} size="sm">
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="ghost" onClick={onClose} disabled={isLoading}>
          Cancel
        </Button>
        <Button variant={variant} onClick={onConfirm} isLoading={isLoading}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
