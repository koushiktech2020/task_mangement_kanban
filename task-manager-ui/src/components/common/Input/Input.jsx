import { cx } from "@/utils/classNames";

/* ════ ▶ INPUT ════ */

const Input = ({ label, error, icon: Icon, className, id, ...rest }) => {
  const inputId = id || rest.name;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="font-mono-ui text-[11px] font-semibold uppercase tracking-wide text-(--color-text-muted)">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-(--color-text-faint)" />
        )}
        <input
          id={inputId}
          className={cx(
            "h-10 w-full rounded-lg border bg-(--color-surface) px-3 text-sm text-(--color-text) transition-colors",
            "placeholder:text-(--color-text-faint) focus:border-(--color-accent) focus:outline-none focus:ring-2 focus:ring-(--color-accent-soft)",
            Icon && "pl-9",
            error ? "border-(--color-danger)" : "border-(--color-border-input)",
            className
          )}
          {...rest}
        />
      </div>
      {error && <p className="text-xs text-(--color-danger)">{error}</p>}
    </div>
  );
};

export default Input;
