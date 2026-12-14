import { LEVELS } from "./constants";

export interface Activity {
  go: string[];
  drops: number;
  snaps: number;
}

export const NO_ACTIVITY: Activity = { go: [], drops: 0, snaps: 0 };

export function level(a: Activity) {
  const points = a.go.length + a.snaps * 3 + a.drops * 5;
  const index = LEVELS.filter(([needed]) => points >= needed).length - 1;
  const [from, name] = LEVELS[index];
  const next = LEVELS[index + 1];
  return {
    name,
    progress: next ? points - from : 1,
    size: next ? next[0] - from : 1,
    hint: next ? `${next[0] - points} ${next[0] - points === 1 ? "point" : "points"} to ${next[1]}` : "Top level. You too much.",
  };
}
