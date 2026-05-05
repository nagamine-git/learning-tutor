import type { AxisStats } from "../data/types";

const MIN_DEV = 0;
const MAX_DEV = 100;
const SHIFT_PER_ANSWER = 4; // 1問あたり最大4ポイント動く
const SMOOTHING = 6; // 試行回数が少ない時のブレ抑制

export function computeDeviation(stats: AxisStats): number {
  if (stats.answered === 0) return stats.deviation;
  const accuracy = stats.correct / stats.answered;
  // 正答率0.5を中立とし、上下にスケール
  const target = 30 + accuracy * 50; // 0%→30, 100%→80 へ寄せる目標値
  // 答えた数が少ないと初期値を尊重、増えるほどtargetへ寄せる
  const weight = stats.answered / (stats.answered + SMOOTHING);
  const blended = stats.deviation * (1 - weight) + target * weight;
  // 直近の動きを少し強調
  const delta = blended - stats.deviation;
  const next = stats.deviation + delta * Math.min(1, stats.answered / 3);
  return clamp(next, MIN_DEV, MAX_DEV);
}

export function applyAnswer(stats: AxisStats, correct: boolean): AxisStats {
  const next: AxisStats = {
    axisId: stats.axisId,
    answered: stats.answered + 1,
    correct: stats.correct + (correct ? 1 : 0),
    deviation: stats.deviation,
  };
  // 1問の即時反映: 正解で +SHIFT, 不正解で -SHIFT (smoothingあり)
  const directShift = correct ? SHIFT_PER_ANSWER : -SHIFT_PER_ANSWER;
  next.deviation = clamp(
    stats.deviation + directShift,
    MIN_DEV,
    MAX_DEV,
  );
  // 累積指標と整合させる
  const blended = (next.deviation + computeDeviation(next)) / 2;
  next.deviation = clamp(blended, MIN_DEV, MAX_DEV);
  return next;
}

export function xpForCorrect(streakBeforeAnswer: number): number {
  // 基礎10 + streak ボーナス指数
  // streak=0 → 10
  // streak=1 → 13, streak=2 → 16, streak=3 → 20, streak=5 → 30, streak=10 → 60
  const base = 10;
  const bonus = Math.floor(base * Math.pow(1 + streakBeforeAnswer * 0.3, 1));
  return Math.max(1, bonus);
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}
