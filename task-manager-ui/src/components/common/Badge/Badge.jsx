/* ════ ▶ BADGE ════ */
/* A small stamped label: tinted background, solid-colored monospace
   text — reads like a category stamp on an index card.
   `color` is a CSS color value (usually a --color-status-* token). */

const Badge = ({ color, children }) => {
  return (
    <span
      className="font-mono-ui inline-block whitespace-nowrap rounded px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide"
      style={{
        color,
        backgroundColor: `color-mix(in srgb, ${color} 14%, transparent)`,
      }}
    >
      {children}
    </span>
  );
};

export default Badge;
