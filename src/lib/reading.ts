export function readingTime(text: string): number {
  const words = text
    .replace(/<[^>]*>/g, " ")
    .replace(/[`*_>#()[\]{}-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 220));
}
