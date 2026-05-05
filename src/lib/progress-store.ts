import { buildInitialProgress } from "../data/initial-state";
import type { Progress } from "../data/types";

export const STORAGE_KEY = "learning-tutor:progress:v1";

export function loadProgress(): Progress {
  if (typeof localStorage === "undefined") return buildInitialProgress();
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return buildInitialProgress();
  try {
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return mergeWithInitial(parsed);
  } catch {
    return buildInitialProgress();
  }
}

export function saveProgress(p: Progress): void {
  if (typeof localStorage === "undefined") return;
  const next: Progress = { ...p, lastUpdatedAt: Date.now() };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // quota etc. silently ignore
  }
}

export function resetProgress(): void {
  if (typeof localStorage === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

function mergeWithInitial(loaded: Partial<Progress>): Progress {
  const initial = buildInitialProgress();
  return {
    answers: Array.isArray(loaded.answers) ? loaded.answers : initial.answers,
    axisStats: { ...initial.axisStats, ...(loaded.axisStats || {}) },
    streak: typeof loaded.streak === "number" ? loaded.streak : initial.streak,
    bestStreak:
      typeof loaded.bestStreak === "number" ? loaded.bestStreak : initial.bestStreak,
    totalXp: typeof loaded.totalXp === "number" ? loaded.totalXp : initial.totalXp,
    startedAt:
      typeof loaded.startedAt === "number" ? loaded.startedAt : initial.startedAt,
    lastUpdatedAt:
      typeof loaded.lastUpdatedAt === "number"
        ? loaded.lastUpdatedAt
        : initial.lastUpdatedAt,
  };
}
