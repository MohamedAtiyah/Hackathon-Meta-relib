// Daily AI call caps, so the public demo cannot drain the credit.
export const CAPS = { visitor: 30, global: 3000 };

// shortcut: counts per server instance, so caps are looser on a multi-instance host; use a shared store if abused
const memory = new Map<string, number>();

const today = () => new Date().toISOString().slice(0, 10);

// Adds to today's count for a key and returns the new total (by = 0 just reads it).
export function bump(key: string, day = today(), by = 1): number {
  const k = `${key}:${day}`;
  memory.set(k, (memory.get(k) ?? 0) + by);
  return memory.get(k)!;
}

// Counts one call and says which cap, if any, it went over.
export function spend(visitor: string): "visitor" | "global" | null {
  const day = today();
  if (bump(`visitor:${visitor}`, day) > CAPS.visitor) return "visitor";
  if (bump("global", day) > CAPS.global) return "global";
  return null;
}
