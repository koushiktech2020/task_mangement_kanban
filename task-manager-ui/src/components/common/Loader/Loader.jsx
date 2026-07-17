import { Loader2 } from "lucide-react";
import { cx } from "@/utils/classNames";

/* ════ ▶ LOADER ════ */

const Loader = ({ label = "Loading…", fullHeight = false, className }) => {
  return (
    <div
      className={cx(
        "flex flex-col items-center justify-center gap-3 text-(--color-text-muted)",
        fullHeight && "min-h-[50vh]",
        className
      )}
    >
      <Loader2 className="size-6 animate-spin text-(--color-accent)" />
      {label && <p className="text-sm">{label}</p>}
    </div>
  );
};

export default Loader;
