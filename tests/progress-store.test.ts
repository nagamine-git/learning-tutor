import { beforeEach, describe, expect, it } from "vitest";
import {
  loadProgress,
  resetProgress,
  saveProgress,
  STORAGE_KEY,
} from "../src/lib/progress-store";
import { buildInitialProgress } from "../src/data/initial-state";
import type { Progress } from "../src/data/types";

describe("progress-store", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("初回ロードで初期値を返す", () => {
    const p = loadProgress();
    expect(p.answers).toEqual([]);
    expect(p.axisStats.A.deviation).toBe(27);
  });

  it("save → load でラウンドトリップする", () => {
    const initial = buildInitialProgress();
    initial.totalXp = 42;
    saveProgress(initial);
    const loaded = loadProgress();
    expect(loaded.totalXp).toBe(42);
  });

  it("reset で初期状態に戻る", () => {
    const initial = buildInitialProgress();
    initial.totalXp = 999;
    saveProgress(initial);
    resetProgress();
    expect(loadProgress().totalXp).toBe(0);
  });

  it("壊れたJSONは安全に初期値で復帰する", () => {
    localStorage.setItem(STORAGE_KEY, "not-a-json{{{");
    const p = loadProgress();
    expect(p.totalXp).toBe(0);
  });

  it("Progress型として答えとxpを保持できる", () => {
    const p: Progress = buildInitialProgress();
    p.answers.push({ questionId: "g-1", chosenIdx: 1, correct: true, ts: 1000 });
    p.totalXp = 10;
    saveProgress(p);
    const loaded = loadProgress();
    expect(loaded.answers).toHaveLength(1);
    expect(loaded.answers[0]?.questionId).toBe("g-1");
  });
});
