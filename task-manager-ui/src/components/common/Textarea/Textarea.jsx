import { cx } from "@/utils/classNames";

/* ════ ▶ TEXTAREA ════ */

const Textarea = ({ label, error, className, id, rows = 3, ...rest }) => {
  const textareaId = id || rest.name;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={textareaId} className="font-mono-ui text-[11px] font-semibold uppercase tracking-wide text-(--color-text-muted)">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        className={cx(
          "w-full resize-none rounded-lg border bg-(--color-surface) px-3 py-2 text-sm text-(--color-text) transition-colors",
          "placeholder:text-(--color-text-faint) focus:border-(--color-accent) focus:outline-none focus:ring-2 focus:ring-(--color-accent-soft)",
          error ? "border-(--color-danger)" : "border-(--color-border-input)",
          className
        )}
        {...rest}
      />
      {error && <p className="text-xs text-(--color-danger)">{error}</p>}
    </div>
  );
};

export default Textarea;
