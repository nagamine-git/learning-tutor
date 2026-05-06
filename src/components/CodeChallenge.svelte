<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { EditorState, Compartment } from "@codemirror/state";
  import { EditorView, keymap, lineNumbers, highlightActiveLineGutter, highlightActiveLine } from "@codemirror/view";
  import { defaultKeymap, indentWithTab, history, historyKeymap } from "@codemirror/commands";
  import { javascript } from "@codemirror/lang-javascript";
  import { oneDark } from "@codemirror/theme-one-dark";
  import { syntaxHighlighting, defaultHighlightStyle, indentOnInput, bracketMatching } from "@codemirror/language";
  import type { CodeQuestion, StudyGuide } from "../data/types";
  import { formatInline } from "../lib/fmt";
  import { runCode, type RunOutcome } from "../lib/run-code";
  import { STUDY_GUIDES } from "../data/study-guides";
  import StudyGuideModal from "./StudyGuideModal.svelte";

  interface Props {
    question: CodeQuestion;
    questionNumber: number;
    totalInBlock: number;
    streak: number;
    onAnswered: (correct: boolean) => void;
  }
  let { question, questionNumber, totalInBlock, streak, onAnswered }: Props = $props();

  let revealing = $state(false);
  let cardEl: HTMLDivElement | undefined = $state();
  let editorEl: HTMLDivElement | undefined = $state();
  let view: EditorView | undefined;
  let xpFloat = $state<{ id: number; x: number; y: number; xp: number } | null>(null);
  let userCode = $state(question.starter);
  let outcome = $state<RunOutcome | null>(null);
  let hintLevel = $state(0);
  let autoRun = $state(true);
  let testsExpanded = $state(false);
  let openedGuide: StudyGuide | null = $state(null);
  let debounceTimer: ReturnType<typeof setTimeout> | undefined;
  let lastRunCode = "";

  let availableGuides = $derived(
    (question.studyGuideIds ?? [])
      .map((id) => STUDY_GUIDES[id])
      .filter((g): g is StudyGuide => g !== undefined),
  );

  onMount(() => {
    if (!editorEl) return;
    const state = EditorState.create({
      doc: question.starter,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightActiveLine(),
        history(),
        indentOnInput(),
        bracketMatching(),
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
        keymap.of([
          {
            key: "Mod-Enter",
            run: () => {
              runNow(null);
              return true;
            },
            preventDefault: true,
          },
          indentWithTab,
          ...defaultKeymap,
          ...historyKeymap,
        ]),
        javascript({ typescript: question.language === "typescript" }),
        oneDark,
        EditorView.updateListener.of((u) => {
          if (u.docChanged) {
            userCode = u.state.doc.toString();
            scheduleAutoRun();
          }
        }),
        EditorView.theme({
          "&": { height: "340px", fontSize: "13px", borderRadius: "8px", overflow: "hidden" },
          ".cm-scroller": { fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace" },
        }),
      ],
    });
    view = new EditorView({ state, parent: editorEl });
  });

  onDestroy(() => {
    view?.destroy();
    if (debounceTimer) clearTimeout(debounceTimer);
  });

  function scheduleAutoRun() {
    if (!autoRun) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => runTests(), 700);
  }

  function runTests() {
    if (userCode === lastRunCode && outcome) return;
    lastRunCode = userCode;
    outcome = runCode(question, userCode);
    if (outcome.allPassed && !revealing) {
      revealing = true;
      flashCard("correct");
      floatXp();
    } else if (!outcome.allPassed && revealing) {
      revealing = false;
    }
  }

  function runNow(ev: MouseEvent | null) {
    lastRunCode = ""; // force run
    runTests();
    if (outcome && !outcome.allPassed) {
      flashCard("wrong");
    }
    if (ev && outcome?.allPassed) {
      const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
      const xp = Math.floor(15 * Math.pow(1 + streak * 0.3, 1));
      xpFloat = { id: Date.now(), x: rect.left + rect.width / 2, y: rect.top, xp };
      setTimeout(() => (xpFloat = null), 1200);
    }
  }

  function flashCard(kind: "correct" | "wrong") {
    if (!cardEl) return;
    cardEl.classList.remove("fx-correct", "fx-wrong");
    void cardEl.offsetWidth;
    cardEl.classList.add(kind === "correct" ? "fx-correct" : "fx-wrong");
  }

  function floatXp() {
    if (!editorEl) return;
    const rect = editorEl.getBoundingClientRect();
    const xp = Math.floor(15 * Math.pow(1 + streak * 0.3, 1));
    xpFloat = { id: Date.now(), x: rect.left + rect.width / 2, y: rect.top, xp };
    setTimeout(() => (xpFloat = null), 1200);
  }

  function handleNext() {
    onAnswered(outcome?.allPassed ?? false);
    outcome = null;
    revealing = false;
    hintLevel = 0;
    lastRunCode = "";
    view?.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: question.starter } });
  }

  function handleReset() {
    view?.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: question.starter } });
  }

  let passedCount = $derived(outcome?.results.filter((r) => r.passed).length ?? 0);
  let totalCount = $derived(outcome?.results.length ?? question.tests.length);
</script>

<article
  bind:this={cardEl}
  class="rounded-2xl p-7 max-w-3xl mx-auto"
  style="background: var(--color-bg-card); border: 1px solid var(--color-grid);"
>
  <header class="flex items-center justify-between mb-3 text-xs">
    <span class="px-2.5 py-1 rounded-full font-mono font-semibold tracking-wide" style="background: var(--color-bg-elevated); color: var(--color-success);">
      Q{questionNumber}/{totalInBlock} · 難度Lv{question.difficulty} · ⌨ Coding
    </span>
    <span class="text-[var(--color-text-dim)] uppercase tracking-wider">
      {question.axisId}-{question.subtopicId ?? ""} · {question.language}
    </span>
  </header>

  <h2 class="text-xl leading-relaxed font-medium mb-4" style="color: var(--color-text);">
    {@html formatInline(question.prompt)}
  </h2>

  {#if availableGuides.length > 0}
    <div class="mb-4 flex flex-wrap items-center gap-2">
      {#each availableGuides as guide}
        <button
          class="text-xs px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 transition-all hover:opacity-90 cursor-pointer"
          style="background: var(--color-bg-elevated); color: var(--color-accent-bright); border: 1px solid var(--color-accent);"
          onclick={() => (openedGuide = guide)}
          title="基礎から座学で学ぶ"
        >
          <span>📚 {guide.title.split(" — ")[0]}</span>
          <span class="font-mono text-[10px] opacity-60">{guide.estimatedMin}分</span>
        </button>
      {/each}
    </div>
  {/if}

  <!-- TDD: 達成すべきテスト一覧を最初から見せる -->
  <details class="mb-3 rounded-lg overflow-hidden" style="background: var(--color-bg-elevated); border: 1px solid var(--color-grid);" bind:open={testsExpanded}>
    <summary class="px-4 py-2 text-xs font-bold tracking-wider uppercase cursor-pointer flex items-center gap-2" style="color: var(--color-text-dim);">
      <span>📋 達成条件 ({question.tests.length} tests)</span>
      <span class="ml-auto" style="color: var(--color-accent-bright);">{testsExpanded ? "▾" : "▸"}</span>
    </summary>
    <ul class="px-4 pb-3 text-xs font-mono space-y-1.5">
      {#each question.tests as t}
        <li class="flex items-baseline gap-2">
          <span style="color: var(--color-text-dim);">▸</span>
          <span class="flex-1">
            <span style="color: var(--color-accent-bright);">{t.call}</span>
            <span style="color: var(--color-text-dim);"> === </span>
            <span style="color: var(--color-success);">{t.expected}</span>
          </span>
        </li>
      {/each}
    </ul>
  </details>

  <div bind:this={editorEl} class="rounded-lg mb-3" style="border: 1px solid var(--color-grid);"></div>

  <div class="flex items-center gap-2 mb-3 flex-wrap">
    <button
      class="px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer hover:opacity-90"
      style="background: var(--color-success); color: #0a0a14;"
      onclick={runNow}
      title="Cmd/Ctrl + Enter"
    >
      ▶ Run <span class="text-xs opacity-70 font-mono">⌘↵</span>
    </button>
    <label class="flex items-center gap-1.5 text-xs cursor-pointer" style="color: var(--color-text-dim);">
      <input type="checkbox" bind:checked={autoRun} class="cursor-pointer" />
      auto-run
    </label>
    <button
      class="px-3 py-2 rounded-lg text-xs font-medium cursor-pointer hover:opacity-80"
      style="background: var(--color-bg-elevated); color: var(--color-text-dim);"
      onclick={handleReset}
    >
      ↺ Reset
    </button>
    {#if outcome}
      <span class="text-xs font-mono tabular-nums px-2 py-1 rounded" style="background: var(--color-bg-elevated); color: {outcome.allPassed ? 'var(--color-success)' : 'var(--color-warn)'};">
        {passedCount}/{totalCount}
      </span>
    {/if}
    {#if question.hints && question.hints.length > 0 && hintLevel < question.hints.length}
      <button
        class="px-3 py-2 rounded-lg text-xs font-medium cursor-pointer hover:opacity-80 ml-auto"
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

  {#if outcome}
    {#if outcome.compileError}
      <div class="rounded-lg p-4 mb-3 font-mono text-xs leading-relaxed" style="background: rgba(255, 84, 112, 0.08); border: 1px solid var(--color-error); color: var(--color-error);">
        <div class="text-[10px] font-bold tracking-wider uppercase mb-1">⚠ Compile Error</div>
        <pre class="whitespace-pre-wrap">{outcome.compileError}</pre>
      </div>
    {:else}
      <div class="rounded-lg p-4 mb-3" style="background: var(--color-bg-elevated);">
        <ul class="space-y-1.5 text-sm font-mono">
          {#each outcome.results as r}
            <li class="flex items-start gap-2">
              <span class="shrink-0 w-5" style="color: {r.passed ? 'var(--color-success)' : 'var(--color-error)'};">
                {r.passed ? "✓" : "✗"}
              </span>
              <div class="flex-1 min-w-0">
                <div class="text-xs">{r.name}</div>
                {#if !r.passed}
                  <div class="text-[11px] mt-1" style="color: var(--color-text-dim);">
                    {#if r.error}
                      <span style="color: var(--color-error);">{r.error}</span>
                    {:else}
                      expected <code style="color: var(--color-success);">{r.expected}</code>,
                      got <code style="color: var(--color-error);">{r.got}</code>
                    {/if}
                  </div>
                {/if}
              </div>
            </li>
          {/each}
        </ul>
        {#if outcome.forbidErrors.length > 0}
          <ul class="mt-3 pt-3 border-t space-y-1 text-xs" style="border-color: var(--color-grid);">
            {#each outcome.forbidErrors as msg}
              <li style="color: var(--color-warn);">⚠ {msg}</li>
            {/each}
          </ul>
        {/if}
      </div>
    {/if}
  {/if}

  {#if revealing && outcome?.allPassed}
    <section class="mt-2 p-5 rounded-xl" style="background: var(--color-bg-elevated); border-left: 3px solid var(--color-success);">
      <div class="flex items-center gap-2 mb-3 text-sm font-semibold" style="color: var(--color-success);">
        ◉ All Tests Passed — 解説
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

{#if openedGuide}
  <StudyGuideModal guide={openedGuide} onClose={() => (openedGuide = null)} />
{/if}
