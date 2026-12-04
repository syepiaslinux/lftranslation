export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  if (!base) return path;
  return path ? `${base}${path.startsWith('/') ? path : `/${path}`}` : base;
}
