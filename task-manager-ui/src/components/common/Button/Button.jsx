import { Loader2 } from "lucide-react";
import { cx } from "@/utils/classNames";

/* ════ ▶ BUTTON ════ */

const VARIANT_CLASSES = {
  primary:
    "bg-(--color-accent) text-(--color-accent-ink) shadow-[0_1px_2px_rgba(37,99,235,0.15),0_8px_16px_-6px_rgba(37,99,235,0.4)] hover:bg-(--color-accent-strong) hover:shadow-[0_1px_2px_rgba(37,99,235,0.2),0_10px_20px_-6px_rgba(37,99,235,0.45)]",
  secondary:
    "bg-(--color-surface) text-(--color-text) border border-(--color-border) shadow-card hover:bg-(--color-surface-3)",
  ghost: "bg-transparent text-(--color-text-muted) hover:text-(--color-text) hover:bg-(--color-surface-2)",
  danger: "bg-(--color-danger) text-white shadow-[0_8px_16px_-6px_rgba(220,38,38,0.4)] hover:brightness-110",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-sm gap-2",
};

const Button = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  icon: Icon,
  className,
  children,
  type = "button",
  ...rest
}) => {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={cx(
        "inline-flex items-center justify-center rounded-xl font-semibold tracking-tight transition-all duration-150",
        "disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...rest}
    >
      {isLoading ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        Icon && <Icon className="size-4" strokeWidth={2} />
      )}
      {children}
    </button>
  );
};

export default Button;
