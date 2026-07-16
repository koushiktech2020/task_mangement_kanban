/* ════ ▶ BADGE ════ */
/* A small signal-light pill. `color` is a CSS color value (usually one
   of the --color-status-* / --color-accent tokens). */

const Badge = ({ color, children }) => {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium font-mono"
      style={{
        color,
        backgroundColor: `color-mix(in srgb, ${color} 16%, transparent)`,
      }}
    >
      <span className="size-1.5 rounded-full" style={{ backgroundColor: color }} />
      {children}
    </span>
  );
};

export default Badge;
