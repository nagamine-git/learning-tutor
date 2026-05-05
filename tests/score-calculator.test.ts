import { describe, expect, it } from "vitest";
import {
  applyAnswer,
  computeDeviation,
  xpForCorrect,
} from "../src/lib/score-calculator";
import type { AxisStats } from "../src/data/types";

describe("computeDeviation", () => {
  it("answered=0 のときは初期偏差値をそのまま返す", () => {
    const stats: AxisStats = { axisId: "A", deviation: 30, answered: 0, correct: 0 };
    expect(computeDeviation(stats)).toBe(30);
  });

  it("正答率100% は偏差値を上昇させる", () => {
    const stats: AxisStats = { axisId: "A", deviation: 30, answered: 5, correct: 5 };
    expect(computeDeviation(stats)).toBeGreaterThan(30);
  });

  it("正答率0% は偏差値を低下させる", () => {
    const stats: AxisStats = { axisId: "A", deviation: 50, answered: 5, correct: 0 };
    expect(computeDeviation(stats)).toBeLessThan(50);
  });

  it("偏差値は 0〜100 の範囲にクランプされる", () => {
    const high: AxisStats = { axisId: "A", deviation: 99, answered: 30, correct: 30 };
    const low: AxisStats = { axisId: "A", deviation: 1, answered: 30, correct: 0 };
    expect(computeDeviation(high)).toBeLessThanOrEqual(100);
    expect(computeDeviation(low)).toBeGreaterThanOrEqual(0);
  });
});

describe("applyAnswer", () => {
  const base: AxisStats = { axisId: "G", deviation: 28, answered: 0, correct: 0 };

  it("正解時に answered と correct を1増やす", () => {
    const next = applyAnswer(base, true);
    expect(next.answered).toBe(1);
    expect(next.correct).toBe(1);
    expect(next.deviation).toBeGreaterThan(28);
  });

  it("不正解時に answered だけ増やす", () => {
    const next = applyAnswer(base, false);
    expect(next.answered).toBe(1);
    expect(next.correct).toBe(0);
    expect(next.deviation).toBeLessThan(28);
  });

  it("axisId は不変", () => {
    expect(applyAnswer(base, true).axisId).toBe("G");
  });
});

describe("xpForCorrect", () => {
  it("基礎XPは10", () => {
    expect(xpForCorrect(0)).toBe(10);
  });

  it("連続正解でボーナスがつく (streakが進むほど多い)", () => {
    expect(xpForCorrect(1)).toBeGreaterThan(xpForCorrect(0));
    expect(xpForCorrect(5)).toBeGreaterThan(xpForCorrect(1));
  });

  it("XPは正の整数を返す", () => {
    for (let s = 0; s < 20; s++) {
      const xp = xpForCorrect(s);
      expect(Number.isInteger(xp)).toBe(true);
      expect(xp).toBeGreaterThan(0);
    }
  });
});
