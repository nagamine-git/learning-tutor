<script lang="ts">
  import type { ChoiceQuestion } from "../data/types";
  import { formatInline } from "../lib/fmt";

  interface Props {
    question: ChoiceQuestion;
    questionNumber: number;
    totalInBlock: number;
    streak: number;
    onAnswered: (correct: boolean, chosenIdx?: 0 | 1 | 2) => void;
  }
  let {
    question,
    questionNumber,
    totalInBlock,
    streak,
    onAnswered,
  }: Props = $props();

  let chosen: number | null = $state(null);
  let revealing = $state(false);
  let cardEl: HTMLDivElement | undefined = $state();
  let xpFloat = $state<{ id: number; x: number; y: number; xp: number } | null>(null);

  let isCorrect = $derived(chosen !== null && chosen === question.correctIdx);

  function handleChoose(i: 0 | 1 | 2, ev: MouseEvent) {
    if (chosen !== null) return;
    chosen = i;
    revealing = true;
    const correct = i === question.correctIdx;
    if (cardEl) {
      cardEl.classList.remove("fx-correct", "fx-wrong");
      void cardEl.offsetWidth;
      cardEl.classList.add(correct ? "fx-correct" : "fx-wrong");
    }
    if (correct) {
      const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
      const xp = Math.floor(10 * Math.pow(1 + streak * 0.3, 1));
      xpFloat = { id: Date.now(), x: rect.left + rect.width / 2, y: rect.top, xp };
      setTimeout(() => (xpFloat = null), 1200);
    }
  }

  function handleNext() {
    if (chosen === null) return;
    const correct = chosen === question.correctIdx;
    const idx = chosen;
    chosen = null;
    revealing = false;
    onAnswered(correct, idx as 0 | 1 | 2);
  }

  function letterFor(i: number): string {
    return String.fromCharCode(65 + i);
  }
</script>

<article
  bind:this={cardEl}
  class="rounded-2xl p-7 max-w-3xl mx-auto"
  style="background: var(--color-bg-card); border: 1px solid var(--color-grid);"
>
  <header class="flex items-center justify-between mb-3 text-xs">
    <span
      class="px-2.5 py-1 rounded-full font-mono font-semibold tracking-wide"
      style="background: var(--color-bg-elevated); color: var(--color-accent-bright);"
    >
      Q{questionNumber}/{totalInBlock} · 難度Lv{question.difficulty} · 3択
    </span>
    <span class="text-[var(--color-text-dim)] uppercase tracking-wider">
      {question.axisId}-{question.subtopicId ?? ""}
    </span>
  </header>

  <h2 class="text-xl leading-relaxed font-medium mb-5" style="color: var(--color-text);">
    {@html formatInline(question.prompt)}
  </h2>

  <div class="space-y-2.5">
    {#each question.options as opt, i}
      {@const isChosen = chosen === i}
      {@const isAnswer = i === question.correctIdx}
      {@const showAsCorrect = revealing && isAnswer}
      {@const showAsWrong = revealing && isChosen && !isAnswer}
      <button
        class="w-full text-left p-4 rounded-xl flex gap-3 items-start transition-all duration-200 cursor-pointer"
        class:opacity-60={revealing && !isChosen && !isAnswer}
        style="
          background: {showAsCorrect ? 'rgba(0, 214, 143, 0.15)' : showAsWrong ? 'rgba(255, 84, 112, 0.15)' : 'var(--color-bg-elevated)'};
          border: 1.5px solid {showAsCorrect ? 'var(--color-success)' : showAsWrong ? 'var(--color-error)' : isChosen ? 'var(--color-accent-bright)' : 'var(--color-grid)'};
        "
        onclick={(ev) => handleChoose(i as 0 | 1 | 2, ev)}
        disabled={revealing}
      >
        <span
          class="font-mono font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-sm"
          style="background: {showAsCorrect ? 'var(--color-success)' : showAsWrong ? 'var(--color-error)' : 'var(--color-bg-card)'}; color: {showAsCorrect || showAsWrong ? '#0a0a14' : 'var(--color-text)'};"
        >
          {letterFor(i)}
        </span>
        <div class="flex-1">
          <div class="leading-relaxed" style="color: var(--color-text);">
            {@html formatInline(opt.label)}
          </div>
          {#if revealing && opt.detail}
            <div class="mt-1 text-xs" style="color: var(--color-text-dim);">
              {@html formatInline(opt.detail)}
            </div>
          {/if}
        </div>
        {#if showAsCorrect}<span class="text-2xl shrink-0">✓</span>{/if}
        {#if showAsWrong}<span class="text-2xl shrink-0">✗</span>{/if}
      </button>
    {/each}
  </div>

  {#if revealing}
    <section
      class="mt-6 p-5 rounded-xl"
      style="background: var(--color-bg-elevated); border-left: 3px solid {isCorrect ? 'var(--color-success)' : 'var(--color-warn)'};"
    >
      <div class="flex items-center gap-2 mb-3 text-sm font-semibold">
        {#if isCorrect}
          <span style="color: var(--color-success);">◉ 正解</span>
        {:else}
          <span style="color: var(--color-warn);">◉ 解説 (正解: {letterFor(question.correctIdx)})</span>
        {/if}
      </div>
      <div class="text-sm leading-relaxed" style="color: var(--color-text);">
        {@html formatInline(question.explanation)}
      </div>
      {#if question.references && question.references.length > 0}
        <div class="mt-4 pt-3 border-t" style="border-color: var(--color-grid);">
          <div class="text-xs font-semibold mb-2" style="color: var(--color-text-dim);">▸ 参考資料</div>
          <ul class="text-xs space-y-1">
            {#each question.references as ref}
              <li>
                <a href={ref.url} target="_blank" rel="noopener noreferrer" class="hover:underline" style="color: var(--color-accent-bright);">
                  {ref.title} ↗
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/if}
      <button
        class="mt-5 w-full py-3 rounded-xl font-semibold transition-all hover:opacity-90 cursor-pointer"
        style="background: linear-gradient(135deg, var(--color-accent), var(--color-accent-bright)); color: white;"
        onclick={handleNext}
      >
        {isCorrect ? "次へ →" : "再挑戦 →"}
      </button>
    </section>
  {/if}
</article>

{#if xpFloat}
  <div
    class="fixed pointer-events-none font-bold text-2xl"
    style="left: {xpFloat.x}px; top: {xpFloat.y}px; transform: translate(-50%, -50%); color: var(--color-success); animation: float-up 1.2s ease-out forwards; text-shadow: 0 0 12px rgba(0, 214, 143, 0.7); z-index: 1000;"
  >
    +{xpFloat.xp} XP
  </div>
{/if}
