import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

/* ════ ▶ MODAL ════ */

const Modal = ({ isOpen, onClose, title, description, children, size = "md" }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClass = size === "sm" ? "max-w-sm" : size === "lg" ? "max-w-2xl" : "max-w-md";

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-[fadeIn_150ms_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`relative w-full ${sizeClass} rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 shadow-2xl animate-[modalIn_180ms_cubic-bezier(0.16,1,0.3,1)]`}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="modal-title" className="font-display text-lg font-semibold text-(--color-text)">
              {title}
            </h2>
            {description && (
              <p className="mt-1 text-sm text-(--color-text-muted)">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1.5 text-(--color-text-faint) transition-colors hover:bg-(--color-surface-2) hover:text-(--color-text)"
          >
            <X className="size-4" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
};

export default Modal;
