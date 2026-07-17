import { Loader2 } from "lucide-react";
import { cx } from "@/utils/classNames";

/* ════ ▶ BUTTON ════ */

const VARIANT_CLASSES = {
  primary: "bg-(--color-accent) text-(--color-accent-ink) hover:bg-(--color-accent-strong)",
  secondary:
    "bg-(--color-surface) text-(--color-text) border border-(--color-border-input) hover:bg-(--color-surface-3)",
  ghost: "bg-transparent text-(--color-text-muted) hover:text-(--color-text) hover:bg-(--color-surface-3)",
  danger: "bg-(--color-danger) text-white hover:brightness-110",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-11 px-5 text-sm gap-2",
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
        "font-display inline-flex items-center justify-center rounded-lg font-semibold transition-colors",
        "disabled:opacity-50 disabled:cursor-not-allowed",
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
