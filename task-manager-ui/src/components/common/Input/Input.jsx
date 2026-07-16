import { cx } from "@/utils/classNames";

/* ════ ▶ INPUT ════ */

const Input = ({ label, error, icon: Icon, className, id, ...rest }) => {
  const inputId = id || rest.name;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-xs font-medium text-(--color-text-muted)">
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
            "h-10 w-full rounded-lg border bg-(--color-surface) px-3 text-sm text-(--color-text) shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-shadow",
            "placeholder:text-(--color-text-faint) focus:shadow-[0_0_0_3px_var(--color-accent-soft)] focus:outline-none",
            Icon && "pl-9",
            error ? "border-(--color-danger)" : "border-(--color-border)",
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
