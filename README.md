# Learning Tutor

AI時代に必要な理論基礎を、9軸 MECE × 偏差値レーダー × ドーパミン演出で身につけるローカル学習アプリ。

## Stack

- **Astro 5** + **Svelte 5** (runes API) + **Tailwind 4**
- **Vitest** (TDD)
- **LocalStorage** で進捗保存(ブラウザ外には何も出ない)

## Setup

```bash
npm install
npm test          # Vitest 全グリーン確認
npm run dev       # http://localhost:4321
```

## Curriculum (9軸 MECE)

| 軸 | 内容 |
|---|---|
| A | 計算と効率性 |
| B | 型システム |
| C | メモリと所有権 |
| D | 並行性と分散性 |
| E | データ永続化 |
| F | ネットワークと境界 |
| G | ソフトウェア設計 |
| H | 開発プロセス |
| I | 環境とツール |

Day 1 = G (30min) + A (30min) + B (21min) + Boss Battle (3min)。

## Architecture

- `src/data/` — カリキュラム定義 / 問題集 / 初期偏差値
- `src/lib/` — score-calculator / progress-store / question-engine / streak-tracker (TDDで書いたロジック)
- `src/components/` — RadarChart / QuestionCard / XPBar / StreakBadge / FocusSession (Svelte 5)
- `src/pages/` — index (ホーム) / focus (セッション) / tree (全ツリー)
- `tests/` — Vitest specs

## Design notes

- **問題は「不正解→即解説→再挑戦」モデル**。次へ進むには正解必須(リトライで深く定着)。
- **ドーパミン演出**: 正解で緑フラッシュ+XP浮遊、不正解で赤フラッシュ+震え、5連で🔥/10連で🌌バッジ。
- **偏差値計算**: 即時シフト + 累積平均ブレンド。問題数が増えるほど真の値に収束。
- **Local-first**: 全データは `localStorage` のみ。サーバ送信なし、トラッキングなし。
