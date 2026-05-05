<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { EditorState } from "@codemirror/state";
  import { EditorView, keymap, lineNumbers, highlightActiveLineGutter } from "@codemirror/view";
  import { defaultKeymap, history } from "@codemirror/commands";
  import { oneDark } from "@codemirror/theme-one-dark";
  import { vim, getCM } from "@replit/codemirror-vim";
  import type { VimQuestion } from "../data/types";
  import { formatInline } from "../lib/fmt";
  import { computeLineDiff } from "../lib/run-code";

  interface Props {
    question: VimQuestion;
    questionNumber: number;
    totalInBlock: number;
    streak: number;
    onAnswered: (correct: boolean) => void;
  }
  let { question, questionNumber, totalInBlock, streak, onAnswered }: Props = $props();

  let editorEl: HTMLDivElement | undefined = $state();
  let view: EditorView | undefined;
  let cardEl: HTMLDivElement | undefined = $state();
  let currentText = $state(question.initialText);
  let keystrokes = $state(0);
  let mode = $state("NORMAL");
  let achieved = $state(false);
  let revealing = $state(false);
  let xpFloat = $state<{ id: number; x: number; y: number; xp: number } | null>(null);
  let hintLevel = $state(0);

  let diff = $derived(computeLineDiff(currentText, question.goalText));
  let matchCount = $derived(diff.filter((d) => d.matched).length);
  let totalLines = $derived(diff.length);

  onMount(() => {
    if (!editorEl) return;
    const state = EditorState.create({
      doc: question.initialText,
      extensions: [
        vim(),
        lineNumbers(),
        highlightActiveLineGutter(),
        history(),
        keymap.of(defaultKeymap),
        oneDark,
        EditorView.updateListener.of((u) => {
          if (u.docChanged) {
            currentText = u.state.doc.toString();
            if (currentText === question.goalText && !achieved) {
              achieved = true;
              celebrate();
            }
          }
        }),
        EditorView.domEventHandlers({
          keydown(_e, _view) {
            keystrokes += 1;
            return false;
          },
        }),
        EditorView.theme({
          "&": { height: "260px", fontSize: "14px", borderRadius: "8px", overflow: "hidden" },
          ".cm-scroller": { fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace" },
        }),
      ],
    });
    view = new EditorView({ state, parent: editorEl });
    setTimeout(() => {
      const cm = view ? getCM(view) : null;
      if (cm) {
        cm.on("vim-mode-change", (e: { mode: string }) => {
          mode = (e.mode || "normal").toUpperCase();
        });
      }
    }, 50);
  });

  onDestroy(() => {
    view?.destroy();
  });

  function celebrate() {
    revealing = true;
    if (cardEl) {
      cardEl.classList.remove("fx-correct", "fx-wrong");
      void cardEl.offsetWidth;
      cardEl.classList.add("fx-correct");
    }
    const rect = editorEl?.getBoundingClientRect();
    if (rect) {
      const xp = Math.floor(20 * Math.pow(1 + streak * 0.3, 1));
      xpFloat = { id: Date.now(), x: rect.left + rect.width / 2, y: rect.top, xp };
      setTimeout(() => (xpFloat = null), 1200);
    }
  }

  function handleNext() {
    onAnswered(achieved);
    achieved = false;
    revealing = false;
    keystrokes = 0;
    hintLevel = 0;
    view?.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: question.initialText } });
  }

  function handleReset() {
    view?.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: question.initialText } });
    keystrokes = 0;
  }
</script>

<article
  bind:this={cardEl}
  class="rounded-2xl p-7 max-w-3xl mx-auto"
  style="background: var(--color-bg-card); border: 1px solid var(--color-grid);"
>
  <header class="flex items-center justify-between mb-3 text-xs flex-wrap gap-2">
    <span class="px-2.5 py-1 rounded-full font-mono font-semibold tracking-wide" style="background: var(--color-bg-elevated); color: var(--color-warn);">
      Q{questionNumber}/{totalInBlock} · 難度Lv{question.difficulty} · ⌨ Vim
    </span>
    <span class="text-[var(--color-text-dim)] uppercase tracking-wider">
      {question.axisId}-{question.subtopicId ?? ""}
    </span>
  </header>

  <h2 class="text-xl leading-relaxed font-medium mb-4" style="color: var(--color-text);">
    {@html formatInline(question.prompt)}
  </h2>

  <!-- Live diff: 各行 current vs goal をライン単位で比較表示 -->
  <div class="rounded-lg mb-3" style="background: var(--color-bg-elevated);">
    <div class="px-3 py-2 flex items-center justify-between text-xs" style="border-bottom: 1px solid var(--color-grid);">
      <div class="font-bold tracking-wider uppercase" style="color: var(--color-text-dim);">
        ▷ Live Diff (current ↔ goal)
      </div>
      <div class="flex items-center gap-3 text-[11px]">
        <span style="color: var(--color-text-dim);">Mode: <span class="font-mono font-bold" style="color: var(--color-accent-bright);">{mode}</span></span>
        <span style="color: var(--color-text-dim);">Keys: <span class="font-mono tabular-nums">{keystrokes}{question.parKeystrokes ? `/${question.parKeystrokes}` : ""}</span></span>
        <span class="font-mono tabular-nums" style="color: {matchCount === totalLines ? 'var(--color-success)' : 'var(--color-warn)'};">
          {matchCount}/{totalLines}
        </span>
      </div>
    </div>
    <ul class="font-mono text-xs divide-y" style="color: var(--color-text);">
      {#each diff as d}
        <li class="flex" style="border-color: var(--color-grid);">
          <span class="px-2 py-1 w-7 text-right tabular-nums shrink-0 select-none" style="color: var(--color-text-dim); background: rgba(0,0,0,0.15);">{d.index + 1}</span>
          <span class="px-2 py-1 w-6 shrink-0" style="color: {d.matched ? 'var(--color-success)' : 'var(--color-error)'};">
            {d.matched ? "✓" : "✗"}
          </span>
          <span class="flex-1 min-w-0 px-2 py-1 whitespace-pre overflow-x-auto" style="background: {d.matched ? 'transparent' : 'rgba(255, 84, 112, 0.08)'}; color: {d.matched ? 'var(--color-text)' : 'var(--color-text)'};">{d.current || " "}</span>
          {#if !d.matched}
            <span class="px-2 py-1 whitespace-pre overflow-x-auto" style="background: rgba(0, 214, 143, 0.08); color: var(--color-success); border-left: 1px solid var(--color-grid); flex: 1; min-width: 0;">{d.goal || " "}</span>
          {/if}
        </li>
      {/each}
    </ul>
  </div>

  <div bind:this={editorEl} class="rounded-lg mb-3" style="border: 1px solid var(--color-grid);"></div>

  <div class="flex items-center gap-2 mb-3 flex-wrap">
    <button
      class="px-3 py-2 rounded-lg text-xs font-medium cursor-pointer hover:opacity-80"
      style="background: var(--color-bg-elevated); color: var(--color-text-dim);"
      onclick={handleReset}
    >
      ↺ Reset
    </button>
    {#if question.hints && question.hints.length > 0 && hintLevel < question.hints.length}
      <button
        class="px-3 py-2 rounded-lg text-xs font-medium cursor-pointer hover:opacity-80"
        style="background: var(--color-bg-elevated); color: var(--color-warn);"
        onclick={() => (hintLevel = Math.min(hintLevel + 1, question.hints?.length ?? 0))}
      >
        💡 ヒント {hintLevel + 1}/{question.hints.length} を見る
      </button>
    {/if}
  </div>

  {#if question.hints && hintLevel > 0}
    <div class="mb-3 space-y-2">
      {#each question.hints.slice(0, hintLevel) as h, i}
        <div
          class="p-3 rounded-lg text-xs leading-relaxed"
          style="background: rgba(255, 170, 0, {0.05 + i * 0.04}); border-left: 3px solid var(--color-warn); color: var(--color-text);"
        >
          <div class="text-[10px] font-bold tracking-wider uppercase mb-1.5" style="color: var(--color-warn); opacity: 0.8;">
            💡 ヒント {i + 1}/{question.hints?.length}
          </div>
          {@html formatInline(h)}
        </div>
      {/each}
    </div>
  {/if}

  {#if revealing && achieved}
    <section class="mt-2 p-5 rounded-xl" style="background: var(--color-bg-elevated); border-left: 3px solid var(--color-success);">
      <div class="flex items-center gap-2 mb-3 text-sm font-semibold" style="color: var(--color-success);">
        ◉ Goal Reached — 解説
      </div>
      <div class="text-sm leading-relaxed" style="color: var(--color-text);">
        {@html formatInline(question.explanation)}
      </div>
      {#if question.parKeystrokes && keystrokes <= question.parKeystrokes}
        <div class="mt-3 text-xs font-bold" style="color: var(--color-warn);">
          ⭐ Par 達成 ({keystrokes} keys ≤ ~{question.parKeystrokes})
        </div>
      {/if}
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
        次へ →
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
