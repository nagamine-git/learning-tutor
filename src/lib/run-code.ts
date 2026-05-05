import { transform } from "sucrase";
import type { CodeQuestion } from "../data/types";

export type TestResult = {
  name: string;
  passed: boolean;
  got?: string;
  expected?: string;
  error?: string;
};

export type RunOutcome = {
  compileError?: string;
  results: TestResult[];
  forbidErrors: string[];
  allPassed: boolean;
};

function compile(code: string, language: "typescript" | "javascript"): { code?: string; error?: string } {
  if (language === "javascript") return { code };
  try {
    const result = transform(code, {
      transforms: ["typescript"],
      disableESTransforms: true,
      production: true,
    });
    return { code: result.code };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { error: msg };
  }
}

function checkForbid(code: string, forbid?: { pattern: string; message: string }[]): string[] {
  if (!forbid) return [];
  const errs: string[] = [];
  for (const f of forbid) {
    try {
      const re = new RegExp(f.pattern);
      if (re.test(code)) errs.push(f.message);
    } catch {
      // ignore bad pattern
    }
  }
  return errs;
}

function safeStringify(v: unknown): string {
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

export function runCode(question: CodeQuestion, userCode: string): RunOutcome {
  // forbid は元のソースを見る (transpile後だと別物になる)
  const forbidErrors = checkForbid(userCode, question.forbid);
  const compiled = compile(userCode, question.language);
  if (compiled.error || compiled.code === undefined) {
    return {
      compileError: compiled.error ?? "compile error",
      results: [],
      forbidErrors,
      allPassed: false,
    };
  }
  const jsCode = compiled.code;
  const results: TestResult[] = [];
  let everyPassed = true;
  for (const t of question.tests) {
    try {
      const fnSrc = `${jsCode}\n;return (${t.call});`;
      const fn = new Function(fnSrc);
      const got = fn();
      const gotStr = safeStringify(got);
      const passed = gotStr === t.expected;
      if (!passed) everyPassed = false;
      results.push({ name: t.name, passed, got: gotStr, expected: t.expected });
    } catch (err: unknown) {
      everyPassed = false;
      const message = err instanceof Error ? err.message : String(err);
      results.push({ name: t.name, passed: false, error: message });
    }
  }
  const allPassed = everyPassed && forbidErrors.length === 0;
  return { results, forbidErrors, allPassed };
}

export type LineDiff = {
  index: number;
  current: string;
  goal: string;
  matched: boolean;
};

export function computeLineDiff(currentText: string, goalText: string): LineDiff[] {
  const cur = currentText.split("\n");
  const goal = goalText.split("\n");
  const max = Math.max(cur.length, goal.length);
  const out: LineDiff[] = [];
  for (let i = 0; i < max; i++) {
    const c = cur[i] ?? "";
    const g = goal[i] ?? "";
    out.push({ index: i, current: c, goal: g, matched: c === g });
  }
  return out;
}

export function _testHooks() {
  return { compile, checkForbid };
}
