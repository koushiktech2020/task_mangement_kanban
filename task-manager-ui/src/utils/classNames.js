/* ════ ▶ CLASSNAMES ════ */
/* Joins truthy class fragments; skips falsy ones (false, null, undefined, "") */

export const cx = (...fragments) => fragments.filter(Boolean).join(" ");
