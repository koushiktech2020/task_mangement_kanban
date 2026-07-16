/* ════ ▶ BADGE ════ */
/* Small categorical label, matching react_demo's PaymentBadge:
   a tinted background with solid-colored text, no extra ornament.
   `color` is a CSS color value (usually a --color-status-* token). */

const Badge = ({ color, children }) => {
  return (
    <span
      className="inline-block whitespace-nowrap rounded px-2 py-0.5 text-xs font-medium"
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
