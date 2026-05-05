import { describe, expect, it } from "vitest";
import { computeLineDiff, runCode } from "../src/lib/run-code";
import type { CodeQuestion } from "../src/data/types";

const baseQ: Omit<CodeQuestion, "starter" | "tests" | "language"> = {
  id: "t",
  type: "code",
  axisId: "A",
  difficulty: 2,
  prompt: "p",
  explanation: "e",
};

describe("runCode (JavaScript)", () => {
  it("正解コードでテストが全部通る", () => {
    const q: CodeQuestion = {
      ...baseQ,
      language: "javascript",
      starter: "",
      tests: [
        { name: "1+1", call: "add(1,1)", expected: "2" },
        { name: "2+3", call: "add(2,3)", expected: "5" },
      ],
    };
    const out = runCode(q, "function add(a,b){return a+b}");
    expect(out.allPassed).toBe(true);
    expect(out.results.every((r) => r.passed)).toBe(true);
  });

  it("syntax error が compileError に出る", () => {
    const q: CodeQuestion = {
      ...baseQ,
      language: "javascript",
      starter: "",
      tests: [{ name: "x", call: "fn()", expected: "1" }],
    };
    const out = runCode(q, "function fn() { return ");
    expect(out.allPassed).toBe(false);
    // JavaScriptはsucraseを通さないのでcompileErrorは出ず、テスト実行時エラーになる
    expect(out.results[0]?.error).toBeTruthy();
  });

  it("forbid パターンが検出される", () => {
    const q: CodeQuestion = {
      ...baseQ,
      language: "javascript",
      starter: "",
      tests: [{ name: "ok", call: "f(1)", expected: "1" }],
      forbid: [{ pattern: "console\\.log", message: "no console" }],
    };
    const out = runCode(q, "function f(x){console.log(x);return x}");
    expect(out.forbidErrors).toContain("no console");
    expect(out.allPassed).toBe(false);
  });
});

describe("runCode (TypeScript)", () => {
  it("TS の interface / 型注釈が剥がされて実行される", () => {
    const q: CodeQuestion = {
      ...baseQ,
      language: "typescript",
      starter: "",
      tests: [{ name: "ok", call: "greet({ name: 'a' })", expected: '"hi a"' }],
    };
    const ts = `
      interface User { name: string }
      function greet(u: User): string { return "hi " + u.name }
    `;
    const out = runCode(q, ts);
    expect(out.allPassed).toBe(true);
  });

  it("TS の syntax error が compileError として返る", () => {
    const q: CodeQuestion = {
      ...baseQ,
      language: "typescript",
      starter: "",
      tests: [{ name: "x", call: "f()", expected: "1" }],
    };
    const out = runCode(q, "function f(: number { return 1 }");
    expect(out.compileError).toBeTruthy();
    expect(out.results).toHaveLength(0);
    expect(out.allPassed).toBe(false);
  });
});

describe("computeLineDiff", () => {
  it("一致するラインは matched=true", () => {
    const d = computeLineDiff("a\nb\n", "a\nb\n");
    expect(d.every((l) => l.matched)).toBe(true);
  });

  it("差分のラインは matched=false", () => {
    const d = computeLineDiff("a\nXX\nc", "a\nb\nc");
    expect(d[0]?.matched).toBe(true);
    expect(d[1]?.matched).toBe(false);
    expect(d[2]?.matched).toBe(true);
  });

  it("行数が違う場合も両方返す", () => {
    const d = computeLineDiff("a\nb", "a\nb\nc");
    expect(d).toHaveLength(3);
    expect(d[2]?.matched).toBe(false);
  });
});
