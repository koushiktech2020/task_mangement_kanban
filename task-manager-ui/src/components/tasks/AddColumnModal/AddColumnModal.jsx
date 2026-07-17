import { useState } from "react";
import Modal from "@/components/common/Modal";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";
import { useColumnUIStore } from "@/store/columnUIStore";
import { useCreateColumn } from "@/hooks/useColumns";

/* ════ ▶ ADD COLUMN MODAL ════ */
/* Reachable from a persistent button in the filter bar (always visible,
   no scrolling needed) as well as the "+" tile at the end of the board. */

const AddColumnModal = () => {
  const isOpen = useColumnUIStore((state) => state.isAddingColumn);
  const closeAddColumn = useColumnUIStore((state) => state.closeAddColumn);

  const [name, setName] = useState("");
  const createColumn = useCreateColumn();

  const handleClose = () => {
    setName("");
    closeAddColumn();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    createColumn.mutate({ name: trimmed }, { onSuccess: handleClose });
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="New column" description="Give it a short, clear name.">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Column name"
          name="columnName"
          placeholder="e.g. In Review"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoFocus
          maxLength={50}
        />
        <div className="mt-1 flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={handleClose} disabled={createColumn.isPending}>
            Cancel
          </Button>
          <Button type="submit" isLoading={createColumn.isPending} disabled={!name.trim()}>
            Add column
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddColumnModal;
