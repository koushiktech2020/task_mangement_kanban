import { useState } from "react";
import Modal from "@/components/common/Modal";
import Input from "@/components/common/Input";
import Textarea from "@/components/common/Textarea";
import Select from "@/components/common/Select";
import Button from "@/components/common/Button";
import {
  TASK_STATUS,
  TASK_STATUS_OPTIONS,
  TASK_PRIORITY,
  TASK_PRIORITY_OPTIONS,
} from "@/constants/taskConstants";
import { toDateInputValue } from "@/utils/formatDate";
import { useCreateTask, useUpdateTask } from "@/hooks/useTasks";

/* ════ ▶ BUILD INITIAL FORM STATE ════ */

const buildInitialForm = (task) => ({
  title: task?.title ?? "",
  description: task?.description ?? "",
  status: task?.status ?? TASK_STATUS.PENDING,
  priority: task?.priority ?? TASK_PRIORITY.MEDIUM,
  dueDate: toDateInputValue(task?.dueDate),
});

/* ════ ▶ FORM FIELDS (mounted fresh per task via `key`, so switching
   between "create" and "edit an existing task" never needs an effect
   to resync state — React just gives us a clean instance) ════ */

const TaskFormFields = ({ task, onClose }) => {
  const isEditMode = Boolean(task?.id);
  const [form, setForm] = useState(() => buildInitialForm(task));
  const [errors, setErrors] = useState({});

  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const isSaving = createTask.isPending || updateTask.isPending;

  const updateField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const nextErrors = {};
    const title = form.title.trim();

    if (!title) nextErrors.title = "Title is required";
    else if (title.length > 150) nextErrors.title = "Title cannot exceed 150 characters";

    if (form.description.length > 1000) {
      nextErrors.description = "Description cannot exceed 1000 characters";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      status: form.status,
      priority: form.priority,
      dueDate: form.dueDate || undefined,
    };

    const mutation = isEditMode
      ? updateTask.mutateAsync({ id: task.id, payload })
      : createTask.mutateAsync(payload);

    mutation.then(onClose).catch(() => {
      // error toast is already shown by the mutation's onError in useTasks —
      // keep the modal open so the person can fix and retry
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Title"
        name="title"
        placeholder="e.g. Ship the revenue chart"
        value={form.title}
        onChange={updateField("title")}
        error={errors.title}
        autoFocus
        maxLength={150}
      />

      <Textarea
        label="Description"
        name="description"
        placeholder="Add more context (optional)"
        value={form.description}
        onChange={updateField("description")}
        error={errors.description}
        maxLength={1000}
      />

      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Status"
          name="status"
          options={TASK_STATUS_OPTIONS}
          value={form.status}
          onChange={updateField("status")}
        />
        <Select
          label="Priority"
          name="priority"
          options={TASK_PRIORITY_OPTIONS}
          value={form.priority}
          onChange={updateField("priority")}
        />
      </div>

      <Input
        label="Due date"
        name="dueDate"
        type="date"
        value={form.dueDate}
        onChange={updateField("dueDate")}
      />

      <div className="mt-2 flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onClose} disabled={isSaving}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSaving}>
          {isEditMode ? "Save changes" : "Create task"}
        </Button>
      </div>
    </form>
  );
};

/* ════ ▶ TASK FORM MODAL ════ */
/* `task` is null (closed), {} (create mode), or a full task (edit mode) — the parent decides via useTaskUIStore. */

const TaskFormModal = ({ task, onClose }) => {
  const isOpen = Boolean(task);
  const isEditMode = Boolean(task?.id);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? "Edit task" : "New task"}
      description={isEditMode ? "Update the details below." : "What needs to get done?"}
    >
      {isOpen && <TaskFormFields key={task.id ?? "create"} task={task} onClose={onClose} />}
    </Modal>
  );
};

export default TaskFormModal;
