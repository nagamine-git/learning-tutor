<script lang="ts">
  import { bonusTier, tierLabel } from "../lib/streak-tracker";

  interface Props {
    streak: number;
  }
  let { streak }: Props = $props();
  let tier = $derived(bonusTier(streak));
  let label = $derived(tierLabel(tier));

  let bg = $derived(
    tier === "legendary"
      ? "linear-gradient(135deg, #ffaa00 0%, #ff5470 50%, #6c5ce7 100%)"
      : tier === "on_fire"
      ? "linear-gradient(135deg, #ff5470, #ffaa00)"
      : tier === "hot"
      ? "linear-gradient(135deg, #6c5ce7, #a29bfe)"
      : "transparent",
  );
</script>

{#if streak >= 3}
  <div
    class="px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 text-white"
    style="background: {bg}; box-shadow: 0 0 16px rgba(255,170,0,0.4);"
  >
    <span class="tabular-nums">×{streak}</span>
    {#if label}
      <span>{label}</span>
    {/if}
  </div>
{:else if streak > 0}
  <div class="px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 text-[var(--color-text-dim)] border border-[var(--color-grid)]">
    <span class="tabular-nums">×{streak}</span>
  </div>
{/if}
