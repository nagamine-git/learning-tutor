<script lang="ts">
  interface Props {
    xp: number;
    level?: number;
  }
  let { xp, level }: Props = $props();
  let computedLevel = $derived(level ?? Math.floor(xp / 100) + 1);
  let progress = $derived(xp % 100);
</script>

<div class="w-full">
  <div class="flex items-center justify-between mb-1.5 text-xs font-medium">
    <span class="text-[var(--color-text-dim)]">Lv.<span class="text-[var(--color-accent-bright)] text-base font-bold">{computedLevel}</span></span>
    <span class="tabular-nums text-[var(--color-text)]">{xp} XP</span>
  </div>
  <div class="h-2.5 rounded-full bg-[var(--color-bg-elevated)] overflow-hidden">
    <div
      class="h-full rounded-full transition-[width] duration-500 ease-out"
      style="width: {progress}%; background: linear-gradient(90deg, #6c5ce7, #a29bfe, #00d68f); box-shadow: 0 0 12px rgba(162,155,254,0.5);"
    ></div>
  </div>
</div>
