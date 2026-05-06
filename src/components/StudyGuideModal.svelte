<script lang="ts">
  import type { StudyGuide } from "../data/types";
  import { formatInline } from "../lib/fmt";

  interface Props {
    guide: StudyGuide;
    onClose: () => void;
  }
  let { guide, onClose }: Props = $props();

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "Escape") onClose();
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div
  class="fixed inset-0 z-50 flex items-stretch justify-end"
  style="background: rgba(0, 0, 0, 0.7); backdrop-filter: blur(4px);"
  onclick={onClose}
  role="dialog"
  aria-modal="true"
  aria-labelledby="study-guide-title"
>
  <article
    class="w-full max-w-3xl h-full overflow-y-auto p-8 sm:p-10"
    style="background: var(--color-bg-base); border-left: 1px solid var(--color-grid); animation: slide-in 0.25s ease-out;"
    onclick={(e) => e.stopPropagation()}
    role="document"
  >
    <header class="flex items-start justify-between gap-4 mb-6">
      <div class="flex-1">
        <div
          class="inline-flex items-center gap-2 text-xs font-mono px-2.5 py-1 rounded-full mb-3"
          style="background: var(--color-bg-elevated); color: var(--color-accent-bright); border: 1px solid var(--color-grid);"
        >
          📚 基礎学習 · 約{guide.estimatedMin}分
        </div>
        <h1
          id="study-guide-title"
          class="text-2xl sm:text-3xl font-bold leading-tight"
          style="color: var(--color-text);"
        >
          {guide.title}
        </h1>
        <p class="mt-3 text-sm leading-relaxed" style="color: var(--color-text-dim);">
          {guide.intro}
        </p>
      </div>
      <button
        class="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer transition-all hover:opacity-80"
        style="background: var(--color-bg-elevated); border: 1px solid var(--color-grid); color: var(--color-text-dim);"
        onclick={onClose}
        aria-label="閉じる"
        title="Esc で閉じる"
      >
        ✕
      </button>
    </header>

    <div class="space-y-7">
      {#each guide.sections as section, i}
        <section>
          <h2
            class="text-lg font-semibold mb-3 flex items-baseline gap-2"
            style="color: var(--color-accent-bright);"
          >
            <span class="font-mono text-xs opacity-60">§{i + 1}</span>
            <span>{section.heading}</span>
          </h2>
          <div
            class="text-sm leading-relaxed prose-content"
            style="color: var(--color-text);"
          >
            {@html formatInline(section.body)}
          </div>
        </section>
      {/each}
    </div>

    {#if guide.furtherReading && guide.furtherReading.length > 0}
      <section
        class="mt-10 pt-6 border-t"
        style="border-color: var(--color-grid);"
      >
        <h3
          class="text-sm font-semibold mb-3 flex items-center gap-2"
          style="color: var(--color-text-dim);"
        >
          <span>▸ さらに深く読みたい人へ</span>
        </h3>
        <ul class="space-y-2 text-sm">
          {#each guide.furtherReading as ref}
            <li>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                class="hover:underline"
                style="color: var(--color-accent-bright);"
              >
                {ref.title} ↗
              </a>
            </li>
          {/each}
        </ul>
      </section>
    {/if}

    <div class="mt-10 pt-6 flex justify-center" style="border-top: 1px solid var(--color-grid);">
      <button
        class="px-6 py-3 rounded-xl font-semibold transition-all hover:opacity-90 cursor-pointer"
        style="background: linear-gradient(135deg, var(--color-accent), var(--color-accent-bright)); color: white;"
        onclick={onClose}
      >
        ← 問題に戻る
      </button>
    </div>
  </article>
</div>

<style>
  :global(.prose-content) {
    white-space: pre-wrap;
  }
  :global(.prose-content code) {
    background: var(--color-bg-elevated);
    padding: 0.1em 0.35em;
    border-radius: 4px;
    font-size: 0.9em;
    border: 1px solid var(--color-grid);
  }
  :global(.prose-content pre) {
    background: var(--color-bg-elevated);
    padding: 0.9em 1.1em;
    border-radius: 8px;
    border: 1px solid var(--color-grid);
    overflow-x: auto;
    margin: 0.6em 0;
    white-space: pre;
  }
  :global(.prose-content pre code) {
    background: none;
    border: none;
    padding: 0;
  }
  :global(.prose-content strong) {
    color: var(--color-accent-bright);
  }
  :global(.prose-content table) {
    border-collapse: collapse;
    margin: 0.7em 0;
    font-size: 0.9em;
  }
  :global(.prose-content th),
  :global(.prose-content td) {
    border: 1px solid var(--color-grid);
    padding: 0.4em 0.7em;
    text-align: left;
  }
  :global(.prose-content th) {
    background: var(--color-bg-elevated);
  }
  @keyframes slide-in {
    from { transform: translateX(8%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
</style>
