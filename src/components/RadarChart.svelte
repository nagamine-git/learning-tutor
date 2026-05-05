<script lang="ts">
  import { onMount } from "svelte";
  import type { Axis, AxisStats } from "../data/types";

  interface Props {
    axes: Axis[];
    stats: Record<string, AxisStats>;
    size?: number;
  }
  let { axes, stats, size = 420 }: Props = $props();

  let canvas: HTMLCanvasElement | undefined = $state();
  let prevValues: number[] = [];

  function draw() {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2 - 50;
    const n = axes.length;

    // background grid (50, 40, 30, 20, 10)
    for (let level = 1; level <= 5; level++) {
      const r = (radius * level) / 5;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const a = angleFor(i, n);
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = level === 5 ? "#3a3a55" : "#22223a";
      ctx.lineWidth = level === 5 ? 1.5 : 1;
      ctx.stroke();
    }
    // axis lines
    for (let i = 0; i < n; i++) {
      const a = angleFor(i, n);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
      ctx.strokeStyle = "#1f1f35";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // animate values
    const targets = axes.map((ax) => stats[ax.id]?.deviation ?? 30);
    if (prevValues.length !== n) prevValues = targets.slice();
    const animDuration = 600;
    const start = performance.now();
    const initial = prevValues.slice();

    function frame(t: number) {
      const elapsed = t - start;
      const k = Math.min(1, elapsed / animDuration);
      const ease = 1 - Math.pow(1 - k, 3);
      const cur = initial.map((v, i) => v + (targets[i] - v) * ease);
      drawShape(ctx!, cur);
      if (k < 1) requestAnimationFrame(frame);
      else prevValues = targets.slice();
    }

    function drawShape(c: CanvasRenderingContext2D, values: number[]) {
      // re-clear (just the inner area)
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, canvas!.width, canvas!.height);
      c.scale(dpr, dpr);
      // redraw grid
      for (let level = 1; level <= 5; level++) {
        const r = (radius * level) / 5;
        c.beginPath();
        for (let i = 0; i < n; i++) {
          const a = angleFor(i, n);
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r;
          if (i === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
        c.closePath();
        c.strokeStyle = level === 5 ? "#3a3a55" : "#22223a";
        c.lineWidth = level === 5 ? 1.5 : 1;
        c.stroke();
      }
      for (let i = 0; i < n; i++) {
        const a = angleFor(i, n);
        c.beginPath();
        c.moveTo(cx, cy);
        c.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
        c.strokeStyle = "#1f1f35";
        c.stroke();
      }
      // shape
      const points = values.map((v, i) => {
        const a = angleFor(i, n);
        const r = (radius * Math.max(5, Math.min(100, v))) / 100;
        return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
      });
      const grad = c.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, "rgba(108, 92, 231, 0.5)");
      grad.addColorStop(1, "rgba(162, 155, 254, 0.18)");
      c.beginPath();
      points.forEach(([x, y], i) => {
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      });
      c.closePath();
      c.fillStyle = grad;
      c.fill();
      c.strokeStyle = "#a29bfe";
      c.lineWidth = 2;
      c.stroke();
      // dots
      for (const [x, y] of points) {
        c.beginPath();
        c.arc(x, y, 3.5, 0, Math.PI * 2);
        c.fillStyle = "#a29bfe";
        c.fill();
      }
      // labels
      c.font = "13px Inter, sans-serif";
      c.fillStyle = "#e8e8f5";
      c.textAlign = "center";
      c.textBaseline = "middle";
      axes.forEach((ax, i) => {
        const a = angleFor(i, n);
        const lx = cx + Math.cos(a) * (radius + 24);
        const ly = cy + Math.sin(a) * (radius + 24);
        c.fillText(`${ax.emoji} ${ax.id}`, lx, ly);
        c.font = "11px Inter, sans-serif";
        c.fillStyle = "#9090b0";
        const val = Math.round(values[i] ?? 0);
        c.fillText(`${val}`, lx, ly + 14);
        c.font = "13px Inter, sans-serif";
        c.fillStyle = "#e8e8f5";
      });
      // center value (avg)
      const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
      c.font = "bold 28px Inter, sans-serif";
      c.fillStyle = "#a29bfe";
      c.fillText(`${avg}`, cx, cy - 6);
      c.font = "10px Inter, sans-serif";
      c.fillStyle = "#9090b0";
      c.fillText("avg", cx, cy + 14);
    }

    requestAnimationFrame(frame);
  }

  function angleFor(i: number, n: number): number {
    return (i / n) * Math.PI * 2 - Math.PI / 2;
  }

  onMount(() => {
    draw();
  });

  $effect(() => {
    // re-render when stats change
    const _ = JSON.stringify(stats);
    if (canvas) draw();
  });
</script>

<canvas bind:this={canvas} class="block mx-auto"></canvas>
