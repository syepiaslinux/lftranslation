export function withBase(path: string): string {
  // In build-time (SSR/static generation), BASE_URL is not available
  // Use static base from astro config
  const base = '/lftranslation';
  return base + path;
}
