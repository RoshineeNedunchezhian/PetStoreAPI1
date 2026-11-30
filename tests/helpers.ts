export function uniqueId(): number {
  return Date.now() + Math.floor(Math.random() * 100_000);
}