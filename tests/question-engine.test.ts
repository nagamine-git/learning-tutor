import { describe, expect, it } from "vitest";
import {
  getBlockProgress,
  getNextQuestion,
  isBlockComplete,
} from "../src/lib/question-engine";
import { BLOCKS } from "../src/data/curriculum";
import type { AnswerRecord } from "../src/data/types";

const blockG = BLOCKS.find((b) => b.id === "day1-G")!;

describe("getNextQuestion", () => {
  it("回答ゼロなら最初の問題を返す", () => {
    const next = getNextQuestion(blockG, []);
    expect(next?.id).toBe("g-1");
  });

  it("正解した問題はスキップして次へ", () => {
    const ans: AnswerRecord[] = [
      { questionId: "g-1", chosenIdx: 1, correct: true, ts: 1 },
    ];
    const next = getNextQuestion(blockG, ans);
    expect(next?.id).toBe("g-2");
  });

  it("不正解の問題はリトライ対象として再出題", () => {
    const ans: AnswerRecord[] = [
      { questionId: "g-1", chosenIdx: 0, correct: false, ts: 1 },
    ];
    const next = getNextQuestion(blockG, ans);
    expect(next?.id).toBe("g-1"); // 同じ問題を再出題
  });

  it("リトライで正解したら次へ進む", () => {
    const ans: AnswerRecord[] = [
      { questionId: "g-1", chosenIdx: 0, correct: false, ts: 1 },
      { questionId: "g-1", chosenIdx: 1, correct: true, ts: 2 },
    ];
    const next = getNextQuestion(blockG, ans);
    expect(next?.id).toBe("g-2");
  });

  it("全問正解したら null を返す (ブロック完了)", () => {
    const ans: AnswerRecord[] = blockG.questionIds.map((qid, i) => ({
      questionId: qid,
      chosenIdx: 1 as const,
      correct: true,
      ts: i + 1,
    }));
    const next = getNextQuestion(blockG, ans);
    expect(next).toBeNull();
  });
});

describe("isBlockComplete", () => {
  it("全問正解で true", () => {
    const ans: AnswerRecord[] = blockG.questionIds.map((qid, i) => ({
      questionId: qid,
      chosenIdx: 1 as const,
      correct: true,
      ts: i,
    }));
    expect(isBlockComplete(blockG, ans)).toBe(true);
  });

  it("1つでも未正解なら false", () => {
    const ans: AnswerRecord[] = [
      { questionId: "g-1", chosenIdx: 1, correct: true, ts: 1 },
    ];
    expect(isBlockComplete(blockG, ans)).toBe(false);
  });
});

describe("getBlockProgress", () => {
  it("0%〜100%の比率を返す", () => {
    expect(getBlockProgress(blockG, [])).toBe(0);
    const ans: AnswerRecord[] = [
      { questionId: "g-1", chosenIdx: 1, correct: true, ts: 1 },
      { questionId: "g-2", chosenIdx: 2, correct: true, ts: 2 },
    ];
    const p = getBlockProgress(blockG, ans);
    expect(p).toBeCloseTo(2 / 7, 5);
  });
});
