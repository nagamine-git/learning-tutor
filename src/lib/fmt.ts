/**
 * 簡易インライン Markdown → HTML 変換。
 * - `code` → <code>
 * - **bold** → <strong>
 * - 改行 → <br>
 * - ```lang\n...\n``` → <pre><code>
 *
 * セキュリティ:
 * - 入力はカリキュラム内コンテンツのみ。ユーザー入力ではない。
 * - 簡易のため & < > エスケープは省略 (内容を信用するシナリオ)。
 */
export function formatInline(text: string): string {
  return (
    text
      // fenced code (multiline) -- 先に処理
      .replace(/```([a-z]*)\n([\s\S]*?)```/g, (_m, _lang, code: string) => {
        return `<pre class="rounded p-3 my-2 overflow-x-auto" style="background:#0a0a14; border:1px solid var(--color-grid); color:#c8c8e0; font-size: 0.85em;"><code>${code.replace(/</g, "&lt;")}</code></pre>`;
      })
      // bold
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong style="color:var(--color-accent-bright)">$1</strong>')
      // inline code
      .replace(/`([^`\n]+)`/g, '<code class="px-1 py-0.5 rounded text-[0.9em]" style="background:var(--color-bg-elevated); color:var(--color-accent-bright)">$1</code>')
      // newlines
      .replace(/\n/g, "<br>")
  );
}
