/** /grammar, /grammar/<set-id>, /vocabulary… → { kind, setId }, or null. */
export function practiceRouteFromPath(pathname) {
  const m = pathname.match(/^\/(grammar|vocabulary)(?:\/([a-z0-9-]+))?\/?$/);
  if (!m) return null;
  return { kind: m[1], setId: m[2] || null };
}
