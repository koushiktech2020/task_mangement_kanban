/* ════ ▶ EMPTY STATE ════ */

const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-(--color-border) px-4 py-10 text-center">
      {Icon && (
        <div className="flex size-10 items-center justify-center rounded-full bg-(--color-surface-3)">
          <Icon className="size-4.5 text-(--color-text-faint)" strokeWidth={1.75} />
        </div>
      )}
      <div>
        <p className="text-sm font-medium text-(--color-text-muted)">{title}</p>
        {description && <p className="mt-0.5 text-xs text-(--color-text-faint)">{description}</p>}
      </div>
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
};

export default EmptyState;
