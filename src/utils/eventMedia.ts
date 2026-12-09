export function getEventPhotoFile(value: string) {
  return /^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(?:avif|jpe?g|png|webp)$/.test(value) ? value : undefined;
}
