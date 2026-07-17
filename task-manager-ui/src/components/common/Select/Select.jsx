import { ChevronDown } from "lucide-react";
import { cx } from "@/utils/classNames";

/* ════ ▶ SELECT ════ */

const Select = ({ label, error, options, placeholder, className, id, ...rest }) => {
  const selectId = id || rest.name;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={selectId} className="font-mono-ui text-[11px] font-semibold uppercase tracking-wide text-(--color-text-muted)">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          className={cx(
            "h-10 w-full appearance-none rounded-lg border bg-(--color-surface) px-3 pr-9 text-sm text-(--color-text) transition-colors",
            "focus:border-(--color-accent) focus:outline-none focus:ring-2 focus:ring-(--color-accent-soft)",
            error ? "border-(--color-danger)" : "border-(--color-border-input)",
            className
          )}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-(--color-text-faint)" />
      </div>
      {error && <p className="text-xs text-(--color-danger)">{error}</p>}
    </div>
  );
};

export default Select;
