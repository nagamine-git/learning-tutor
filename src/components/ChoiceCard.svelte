<script lang="ts">
  import type { ChoiceQuestion, StudyGuide } from "../data/types";
  import { formatInline } from "../lib/fmt";
  import { STUDY_GUIDES } from "../data/study-guides";
  import StudyGuideModal from "./StudyGuideModal.svelte";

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
  let gaveUp = $state(false);
  let glossaryOpen = $state(false);
  let openedGuide: StudyGuide | null = $state(null);
  let cardEl: HTMLDivElement | undefined = $state();
  let xpFloat = $state<{ id: number; x: number; y: number; xp: number } | null>(null);

  let isCorrect = $derived(chosen !== null && chosen === question.correctIdx);
  let availableGuides = $derived(
    (question.studyGuideIds ?? [])
      .map((id) => STUDY_GUIDES[id])
      .filter((g): g is StudyGuide => g !== undefined),
  );

  function handleChoose(i: 0 | 1 | 2, ev: MouseEvent) {
    if (chosen !== null || gaveUp) return;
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

  function handleGiveUp() {
    if (revealing || gaveUp) return;
    gaveUp = true;
    revealing = true;
    if (cardEl) {
      cardEl.classList.remove("fx-correct", "fx-wrong");
      void cardEl.offsetWidth;
      cardEl.classList.add("fx-wrong");
    }
  }

  function handleNext() {
    if (!revealing) return;
    const correct = !gaveUp && chosen !== null && chosen === question.correctIdx;
    const idx = chosen;
    chosen = null;
    revealing = false;
    gaveUp = false;
    glossaryOpen = false;
    onAnswered(correct, idx === null ? undefined : (idx as 0 | 1 | 2));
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

  <h2 class="text-xl leading-relaxed font-medium mb-4" style="color: var(--color-text);">
    {@html formatInline(question.prompt)}
  </h2>

  {#if (question.glossary && question.glossary.length > 0) || availableGuides.length > 0}
    <div class="mb-5 flex flex-wrap items-center gap-2">
      {#if question.glossary && question.glossary.length > 0}
        <button
          class="text-xs px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 transition-all hover:opacity-90 cursor-pointer"
          style="background: var(--color-bg-elevated); color: var(--color-text-dim); border: 1px solid var(--color-grid);"
          onclick={() => (glossaryOpen = !glossaryOpen)}
          aria-expanded={glossaryOpen}
        >
          <span>📖 用語 ({question.glossary.length})</span>
          <span class="font-mono text-[10px]">{glossaryOpen ? "▲" : "▼"}</span>
        </button>
      {/if}
      {#each availableGuides as guide}
        <button
          class="text-xs px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 transition-all hover:opacity-90 cursor-pointer"
          style="background: var(--color-bg-elevated); color: var(--color-accent-bright); border: 1px solid var(--color-accent);"
          onclick={() => (openedGuide = guide)}
          title="基礎から座学で学ぶ ({guide.estimatedMin}分)"
        >
          <span>📚 {guide.title.split(" — ")[0]}</span>
          <span class="font-mono text-[10px] opacity-60">{guide.estimatedMin}分</span>
        </button>
      {/each}
    </div>
    {#if glossaryOpen && question.glossary && question.glossary.length > 0}
      <dl
        class="mb-5 p-4 rounded-xl text-sm space-y-2.5"
        style="background: var(--color-bg-elevated); border: 1px dashed var(--color-grid);"
      >
        {#each question.glossary as g}
          <div class="flex flex-col sm:flex-row sm:gap-4">
            <dt
              class="font-mono font-semibold shrink-0"
              style="color: var(--color-accent-bright); min-width: 10rem;"
            >
              {g.term}
            </dt>
            <dd class="leading-relaxed" style="color: var(--color-text);">
              {@html formatInline(g.def)}
            </dd>
          </div>
        {/each}
        {#if availableGuides.length > 0}
          <div class="pt-3 mt-3 text-xs" style="border-top: 1px dashed var(--color-grid); color: var(--color-text-dim);">
            🤔 用語さえ難しい時は、上の <strong style="color: var(--color-accent-bright);">📚 基礎学習</strong> ボタンから読み物を開いてみてください。
          </div>
        {/if}
      </dl>
    {/if}
  {/if}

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

  {#if !revealing}
    <div class="mt-4 flex justify-center">
      <button
        class="text-xs px-3 py-2 rounded-lg transition-all hover:opacity-80 cursor-pointer"
        style="background: transparent; color: var(--color-text-dim); text-decoration: underline; text-underline-offset: 3px;"
        onclick={handleGiveUp}
      >
        ❓ 答えがわからない (解説を見て再挑戦)
      </button>
    </div>
  {/if}

  {#if revealing}
    <section
      class="mt-6 p-5 rounded-xl"
      style="background: var(--color-bg-elevated); border-left: 3px solid {isCorrect ? 'var(--color-success)' : 'var(--color-warn)'};"
    >
      <div class="flex items-center gap-2 mb-3 text-sm font-semibold">
        {#if isCorrect}
          <span style="color: var(--color-success);">◉ 正解</span>
        {:else if gaveUp}
          <span style="color: var(--color-warn);">◉ 解説 (パス・正解: {letterFor(question.correctIdx)})</span>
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

{#if openedGuide}
  <StudyGuideModal guide={openedGuide} onClose={() => (openedGuide = null)} />
{/if}
