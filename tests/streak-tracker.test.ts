import { describe, expect, it } from "vitest";
import {
  bonusTier,
  updateStreak,
} from "../src/lib/streak-tracker";

describe("updateStreak", () => {
  it("正解で streak を +1", () => {
    const r = updateStreak({ streak: 2, bestStreak: 5 }, true);
    expect(r.streak).toBe(3);
    expect(r.bestStreak).toBe(5);
  });

  it("不正解で streak を 0 にリセット", () => {
    const r = updateStreak({ streak: 4, bestStreak: 5 }, false);
    expect(r.streak).toBe(0);
    expect(r.bestStreak).toBe(5);
  });

  it("streak が bestStreak を超えたら bestStreak を更新", () => {
    const r = updateStreak({ streak: 5, bestStreak: 5 }, true);
    expect(r.streak).toBe(6);
    expect(r.bestStreak).toBe(6);
  });
});

describe("bonusTier", () => {
  it("5連続未満は 'normal'", () => {
    expect(bonusTier(0)).toBe("normal");
    expect(bonusTier(2)).toBe("normal");
    expect(bonusTier(4)).toBe("normal");
  });

  it("5以上で 'hot'", () => {
    expect(bonusTier(5)).toBe("hot");
    expect(bonusTier(7)).toBe("hot");
  });

  it("10以上で 'on_fire'", () => {
    expect(bonusTier(10)).toBe("on_fire");
  });

  it("15以上で 'legendary'", () => {
    expect(bonusTier(15)).toBe("legendary");
    expect(bonusTier(99)).toBe("legendary");
  });
});
