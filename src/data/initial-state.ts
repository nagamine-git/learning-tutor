import type { AxisId, AxisStats, Progress } from "./types";

// 2026-05-05: 55問の事前アセスメント結果から計算した初期偏差値。
// 段階1〜7をそれぞれ平均8問の合計で各軸を集約。
export const INITIAL_AXIS_STATS: Record<AxisId, AxisStats> = {
  A: { axisId: "A", deviation: 27, answered: 7, correct: 0 },
  B: { axisId: "B", deviation: 38, answered: 9, correct: 2 },
  C: { axisId: "C", deviation: 24, answered: 5, correct: 0 },
  D: { axisId: "D", deviation: 35, answered: 5, correct: 1 },
  E: { axisId: "E", deviation: 30, answered: 4, correct: 1 },
  F: { axisId: "F", deviation: 43, answered: 4, correct: 2 },
  G: { axisId: "G", deviation: 28, answered: 6, correct: 0 },
  H: { axisId: "H", deviation: 50, answered: 4, correct: 3 },
  I: { axisId: "I", deviation: 33, answered: 8, correct: 3 },
};

export function buildInitialProgress(): Progress {
  const now = Date.now();
  return {
    answers: [],
    axisStats: INITIAL_AXIS_STATS,
    streak: 0,
    bestStreak: 0,
    totalXp: 0,
    startedAt: now,
    lastUpdatedAt: now,
  };
}
