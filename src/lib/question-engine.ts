import { QUESTION_BY_ID } from "../data/questions";
import type { AnswerRecord, Block, Question } from "../data/types";

/** 問題ごとの最後の回答状態を返す */
function lastAnswerByQuestion(
  answers: AnswerRecord[],
): Record<string, AnswerRecord | undefined> {
  const map: Record<string, AnswerRecord | undefined> = {};
  for (const a of answers) {
    map[a.questionId] = a;
  }
  return map;
}

/** ブロック内で次に出題すべき問題を返す。完了なら null */
export function getNextQuestion(
  block: Block,
  answers: AnswerRecord[],
): Question | null {
  const last = lastAnswerByQuestion(answers);
  for (const qid of block.questionIds) {
    const a = last[qid];
    if (!a) {
      return QUESTION_BY_ID[qid] || null;
    }
    if (!a.correct) {
      return QUESTION_BY_ID[qid] || null;
    }
  }
  return null;
}

export function isBlockComplete(
  block: Block,
  answers: AnswerRecord[],
): boolean {
  return getNextQuestion(block, answers) === null;
}

export function getBlockProgress(
  block: Block,
  answers: AnswerRecord[],
): number {
  const last = lastAnswerByQuestion(answers);
  let solved = 0;
  for (const qid of block.questionIds) {
    if (last[qid]?.correct) solved++;
  }
  return solved / block.questionIds.length;
}

export function answersForBlock(
  block: Block,
  answers: AnswerRecord[],
): AnswerRecord[] {
  const ids = new Set(block.questionIds);
  return answers.filter((a) => ids.has(a.questionId));
}
