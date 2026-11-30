const localMedia = new Set(
  Object.keys(import.meta.glob("/public/projects/**/*.{png,jpg,jpeg,webp,avif}"))
    .map(path => path.replace("/public/", import.meta.env.BASE_URL))
);

export function isProjectImageAvailable(url?: string): url is string {
  return Boolean(url && (localMedia.has(url) || /^https?:\/\//.test(url)));
}
