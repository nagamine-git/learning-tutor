<script lang="ts">
  import { onMount } from "svelte";
  import { AXES, BLOCKS } from "../data/curriculum";
  import { QUESTION_BY_ID } from "../data/questions";
  import {
    loadProgress,
    resetProgress,
    saveProgress,
  } from "../lib/progress-store";
  import {
    answersForBlock,
    getBlockProgress,
    getNextQuestion,
    isBlockComplete,
  } from "../lib/question-engine";
  import { applyAnswer, xpForCorrect } from "../lib/score-calculator";
  import { updateStreak } from "../lib/streak-tracker";
  import type { Block, Progress } from "../data/types";
  import QuestionCard from "./QuestionCard.svelte";
  import RadarChart from "./RadarChart.svelte";
  import XPBar from "./XPBar.svelte";
  import StreakBadge from "./StreakBadge.svelte";

  let progress: Progress = $state(loadProgress());
  let mounted = $state(false);

  const day1Blocks = BLOCKS.filter((b) => b.dayId === 1);

  let curBlock: Block | null = $derived.by(() => {
    for (const b of day1Blocks) {
      if (!isBlockComplete(b, answersForBlock(b, progress.answers))) {
        return b;
      }
    }
    return null;
  });

  let curQ = $derived.by(() => {
    if (!curBlock) return null;
    return getNextQuestion(curBlock, answersForBlock(curBlock, progress.answers));
  });

  let curBlockProgress = $derived(
    curBlock ? getBlockProgress(curBlock, answersForBlock(curBlock, progress.answers)) : 1,
  );
  let curBlockNumber = $derived(
    curBlock ? day1Blocks.findIndex((b) => b.id === curBlock!.id) + 1 : day1Blocks.length,
  );
  let curBlockAxis = $derived(
    curBlock ? AXES.find((a) => a.id === curBlock!.axisId) : null,
  );
  let questionNumber = $derived.by(() => {
    if (!curBlock || !curQ) return 0;
    return curBlock.questionIds.indexOf(curQ.id) + 1;
  });

  function handleAnswered(correct: boolean, chosenIdx?: 0 | 1 | 2) {
    if (!curQ) return;
    const q = curQ;
    const newAnswers = [
      ...progress.answers,
      { questionId: q.id, chosenIdx, correct, ts: Date.now() },
    ];
    const newAxisStats = {
      ...progress.axisStats,
      [q.axisId]: applyAnswer(progress.axisStats[q.axisId], correct),
    };
    const sk = updateStreak(
      { streak: progress.streak, bestStreak: progress.bestStreak },
      correct,
    );
    const xpGained = correct ? xpForCorrect(progress.streak) : 0;
    progress = {
      ...progress,
      answers: newAnswers,
      axisStats: newAxisStats,
      streak: sk.streak,
      bestStreak: sk.bestStreak,
      totalXp: progress.totalXp + xpGained,
      lastUpdatedAt: Date.now(),
    };
    saveProgress(progress);
  }

  function handleReset() {
    if (!confirm("進捗をリセットしますか?")) return;
    resetProgress();
    progress = loadProgress();
  }

  onMount(() => {
    mounted = true;
  });
</script>

<div class="min-h-screen px-4 py-6 max-w-6xl mx-auto">
  <header class="mb-8 flex items-center justify-between flex-wrap gap-4">
    <div>
      <h1 class="text-2xl font-bold tracking-tight">
        <span style="color: var(--color-accent-bright);">●</span> Learning Tutor
      </h1>
      <p class="text-sm" style="color: var(--color-text-dim);">
        Day 1 — 型と境界の3本柱 · 90min
      </p>
    </div>
    <div class="flex items-center gap-3">
      <StreakBadge streak={progress.streak} />
      <button
        onclick={handleReset}
        class="px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer hover:opacity-80"
        style="border-color: var(--color-grid); color: var(--color-text-dim);"
      >
        Reset
      </button>
    </div>
  </header>

  <div class="grid lg:grid-cols-[1fr_1.5fr] gap-6 mb-6">
    <aside
      class="rounded-2xl p-4"
      style="background: var(--color-bg-card); border: 1px solid var(--color-grid);"
    >
      <h3 class="text-xs font-semibold mb-3 tracking-wider uppercase" style="color: var(--color-text-dim);">
        ◯ 9軸 偏差値レーダー
      </h3>
      {#if mounted}
        <RadarChart axes={AXES} stats={progress.axisStats} size={360} />
      {/if}
      <div class="mt-3 space-y-1">
        <XPBar xp={progress.totalXp} />
        <div class="flex justify-between text-[10px] mt-1.5" style="color: var(--color-text-dim);">
          <span>Best Streak: ×{progress.bestStreak}</span>
          <span>{progress.answers.length} answered</span>
        </div>
      </div>
    </aside>

    <main>
      {#if !curBlock}
        <section
          class="rounded-2xl p-8 text-center"
          style="background: var(--color-bg-card); border: 1px solid var(--color-grid);"
        >
          <div class="text-6xl mb-4">🏆</div>
          <h2 class="text-2xl font-bold mb-2">Day 1 完了!</h2>
          <p class="text-sm mb-6" style="color: var(--color-text-dim);">
            G ソフトウェア設計 / A 計算と効率性 / B 型システム の 3 ブロック達成。<br />
            獲得 XP: <strong style="color: var(--color-accent-bright);">{progress.totalXp}</strong>
            · ベスト連続正解: <strong style="color: var(--color-warn);">×{progress.bestStreak}</strong>
          </p>
          <div
            class="text-left p-4 rounded-xl text-sm"
            style="background: var(--color-bg-elevated);"
          >
            <strong>明日の予定 (Day 2):</strong> C メモリと所有権 90min<br />
            <span style="color: var(--color-text-dim);">
              Rust 所有権の腹落ち + C++ RAII の腹落ち。土台が固まれば Rust/C++ の "なぜ動かない?" が消える。
            </span>
          </div>
        </section>
      {:else}
        <section
          class="rounded-2xl p-5 mb-4"
          style="background: var(--color-bg-card); border: 1px solid var(--color-grid);"
        >
          <div class="flex items-baseline justify-between mb-2">
            <div class="text-xs font-semibold tracking-wider uppercase" style="color: var(--color-text-dim);">
              Block {curBlockNumber}/{day1Blocks.length} · {curBlock.durationMin}min
            </div>
            <div class="text-xs tabular-nums" style="color: var(--color-text-dim);">
              {Math.round(curBlockProgress * 100)}%
            </div>
          </div>
          <h2 class="text-lg font-bold mb-1.5">
            {curBlockAxis?.emoji}
            {curBlockAxis?.id}. {curBlock.title}
          </h2>
          <p class="text-xs leading-relaxed" style="color: var(--color-text-dim);">
            {curBlock.intro}
          </p>
          <div
            class="mt-3 h-1.5 rounded-full overflow-hidden"
            style="background: var(--color-bg-elevated);"
          >
            <div
              class="h-full transition-[width] duration-500 ease-out"
              style="width: {curBlockProgress * 100}%; background: linear-gradient(90deg, var(--color-accent), var(--color-accent-bright));"
            ></div>
          </div>
        </section>

        {#if curQ}
          {#key curQ.id + progress.answers.length}
            <QuestionCard
              question={curQ}
              questionNumber={questionNumber}
              totalInBlock={curBlock.questionIds.length}
              streak={progress.streak}
              onAnswered={handleAnswered}
            />
          {/key}
        {/if}
      {/if}
    </main>
  </div>
</div>
