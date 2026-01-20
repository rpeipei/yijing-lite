const KEY = "yijing_favorites_v1";

export function getFavorites(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(x => Number.isFinite(x)).map(x => Number(x));
  } catch {
    return [];
  }
}

export function isFavorite(id: number): boolean {
  return getFavorites().includes(id);
}

export function toggleFavorite(id: number): number[] {
  if (typeof window === "undefined") return [];
  const current = new Set(getFavorites());
  if (current.has(id)) current.delete(id);
  else current.add(id);
  const next = Array.from(current);
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
