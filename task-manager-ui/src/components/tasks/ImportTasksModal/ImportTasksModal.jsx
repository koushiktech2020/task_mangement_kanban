import { useRef, useState } from "react";
import { CheckCircle2, FileSpreadsheet, TriangleAlert, Upload, X } from "lucide-react";
import Modal from "@/components/common/Modal";
import Button from "@/components/common/Button";
import { useImportTasks } from "@/hooks/useTasks";
import { cx } from "@/utils/classNames";

/* ════ ▶ IMPORT TASKS MODAL ════ */
/* Upload a .csv/.xls/.xlsx — rows are grouped by their "column" value,
   any column name not seen before is created, and tasks are added one
   row at a time. After a successful upload the picker is replaced by a
   summary (created counts + any skipped rows) instead of just closing,
   since a partial import is common and worth seeing before dismissing. */

const ACCEPTED_EXTENSIONS = [".csv", ".xls", ".xlsx"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB, matches the backend limit

const ImportTasksModal = ({ isOpen, onClose }) => {
  const [file, setFile] = useState(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [pickError, setPickError] = useState("");
  const [summary, setSummary] = useState(null);
  const inputRef = useRef(null);

  const importTasks = useImportTasks();

  const resetState = () => {
    setFile(null);
    setIsDraggingOver(false);
    setPickError("");
    setSummary(null);
    importTasks.reset();
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const isValidFile = (candidate) => {
    const hasValidExtension = ACCEPTED_EXTENSIONS.some((ext) =>
      candidate.name.toLowerCase().endsWith(ext)
    );
    if (!hasValidExtension) {
      setPickError("Only .csv, .xls, or .xlsx files are supported.");
      return false;
    }
    if (candidate.size > MAX_FILE_SIZE) {
      setPickError("File is too large — the limit is 5MB.");
      return false;
    }
    return true;
  };

  const handlePickedFile = (candidate) => {
    if (!candidate) return;
    setPickError("");
    if (isValidFile(candidate)) setFile(candidate);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDraggingOver(false);
    handlePickedFile(event.dataTransfer.files?.[0]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!file) return;

    importTasks.mutate(file, {
      onSuccess: (result) => setSummary(result),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Import tasks"
      description={
        summary
          ? undefined
          : "Upload a .csv or .xlsx file — columns named title, description, priority, dueDate, and column."
      }
    >
      {summary ? (
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-3 rounded-xl border border-(--color-border) bg-(--color-surface-3) p-4">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-(--color-status-completed)" />
            <div className="text-sm text-(--color-text)">
              <p className="font-semibold">
                <span className="font-mono-ui">{summary.tasksCreated}</span> task
                {summary.tasksCreated === 1 ? "" : "s"} imported
              </p>
              <p className="mt-0.5 text-(--color-text-muted)">
                {summary.columnsCreated > 0
                  ? `${summary.columnsCreated} new column${summary.columnsCreated === 1 ? "" : "s"} created · `
                  : ""}
                {summary.totalRows} row{summary.totalRows === 1 ? "" : "s"} read from the file
              </p>
              {summary.existingTaskCount > 0 && (
                <p className="mt-0.5 text-(--color-text-muted)">
                  <span className="font-mono-ui">{summary.existingTaskCount}</span> already existed and
                  {summary.existingTaskCount === 1 ? " was" : " were"} skipped, not duplicated
                </p>
              )}
            </div>
          </div>

          {summary.skipped.length > 0 && (
            <div className="rounded-xl border border-(--color-border) p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-(--color-text-muted)">
                <TriangleAlert className="size-3.5 text-amber-500" />
                {summary.skipped.length} row{summary.skipped.length === 1 ? "" : "s"} skipped
              </div>
              <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto text-xs text-(--color-text-muted)">
                {summary.skipped.map((issue) => (
                  <li key={issue.row}>
                    Row {issue.row}: {issue.message}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-1 flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={resetState}>
              Import another file
            </Button>
            <Button type="button" onClick={handleClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            ref={inputRef}
            type="file"
            accept=".csv,.xls,.xlsx"
            className="hidden"
            onChange={(event) => handlePickedFile(event.target.files?.[0])}
          />

          {file ? (
            <div className="flex items-center gap-3 rounded-xl border border-(--color-border) bg-(--color-surface-3) p-3.5">
              <FileSpreadsheet className="size-8 shrink-0 text-(--color-accent)" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-(--color-text)">{file.name}</p>
                <p className="font-mono-ui text-xs text-(--color-text-faint)">{(file.size / 1024).toFixed(0)} KB</p>
              </div>
              <button
                type="button"
                onClick={() => setFile(null)}
                aria-label="Remove file"
                className="shrink-0 rounded-md p-1.5 text-(--color-text-faint) transition-colors hover:bg-(--color-surface) hover:text-(--color-danger)"
              >
                <X className="size-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDraggingOver(true);
              }}
              onDragLeave={() => setIsDraggingOver(false)}
              onDrop={handleDrop}
              className={cx(
                "flex flex-col items-center gap-2 rounded-xl border-2 border-dashed p-8 text-center transition-colors",
                isDraggingOver
                  ? "border-(--color-accent) bg-(--color-accent-soft)"
                  : "border-(--color-border-input) hover:bg-(--color-surface-3)"
              )}
            >
              <Upload className="size-6 text-(--color-text-faint)" />
              <p className="text-sm font-medium text-(--color-text)">
                Click to browse, or drag a file here
              </p>
              <p className="text-xs text-(--color-text-faint)">CSV, XLS, or XLSX — up to 5MB</p>
            </button>
          )}

          {pickError && <p className="text-xs text-(--color-danger)">{pickError}</p>}
          {importTasks.isError && (
            <p className="text-xs text-(--color-danger)">{importTasks.error.message}</p>
          )}

          <div className="mt-1 flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={handleClose} disabled={importTasks.isPending}>
              Cancel
            </Button>
            <Button type="submit" isLoading={importTasks.isPending} disabled={!file}>
              Import tasks
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default ImportTasksModal;
