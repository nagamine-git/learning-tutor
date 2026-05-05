export type StreakState = {
  streak: number;
  bestStreak: number;
};

export type BonusTier = "normal" | "hot" | "on_fire" | "legendary";

export function updateStreak(s: StreakState, correct: boolean): StreakState {
  if (!correct) return { streak: 0, bestStreak: s.bestStreak };
  const streak = s.streak + 1;
  return {
    streak,
    bestStreak: Math.max(s.bestStreak, streak),
  };
}

export function bonusTier(streak: number): BonusTier {
  if (streak >= 15) return "legendary";
  if (streak >= 10) return "on_fire";
  if (streak >= 5) return "hot";
  return "normal";
}

export function tierLabel(tier: BonusTier): string {
  switch (tier) {
    case "legendary":
      return "🌌 LEGENDARY";
    case "on_fire":
      return "🔥 ON FIRE";
    case "hot":
      return "✨ HOT STREAK";
    default:
      return "";
  }
}
