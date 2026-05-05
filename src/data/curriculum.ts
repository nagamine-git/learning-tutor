import type { Axis, Block } from "./types";

export const AXES: Axis[] = [
  {
    id: "A",
    name: "計算と効率性",
    emoji: "⚡",
    description: "Big O / データ構造 / アルゴリズム / AI出力の計算量レビュー",
    subtopics: [
      { id: "A1", name: "計算量モデル", children: ["Big O / Θ / Ω", "平均 vs 最悪", "償却計算量"] },
      { id: "A2", name: "データ構造の計算量", children: ["配列/連結リスト", "ハッシュ表", "平衡木", "ヒープ・グラフ"] },
      { id: "A3", name: "主要アルゴリズム", children: ["線形/二分探索", "ソート", "BFS/DFS/Dijkstra", "動的計画法"] },
      { id: "A4", name: "AI出力の計算量レビュー", children: ["入れ子ループ", "N+1検出", "不要なソート"] },
    ],
  },
  {
    id: "B",
    name: "型システム",
    emoji: "🔷",
    description: "構造的 vs 公称 / 推論 / variance / ADT / 型レベル計算",
    subtopics: [
      { id: "B1", name: "型付けスタイル", children: ["静的vs動的", "強いvs弱い", "構造的vs公称的"] },
      { id: "B2", name: "型の構築", children: ["直積型", "直和型 (DU)", "ジェネリクス"] },
      { id: "B3", name: "推論と精緻化", children: ["型推論", "narrowing", "パターンマッチ"] },
      { id: "B4", name: "variance", children: ["共変/反変/不変", "関数の引数=反変・戻り値=共変"] },
      { id: "B5", name: "型レベル計算", children: ["Conditional + infer", "Mapped Types"] },
    ],
  },
  {
    id: "C",
    name: "メモリと所有権",
    emoji: "🧬",
    description: "stack/heap / GC / Ownership / RAII / lifetime",
    subtopics: [
      { id: "C1", name: "メモリレイアウト", children: ["stack vs heap", "アラインメント"] },
      { id: "C2", name: "所有権モデル", children: ["GC", "参照計数", "Rust ownership", "RAII"] },
      { id: "C3", name: "ムーブとコピー", children: ["move semantics", "clone vs move", "valid but unspecified"] },
      { id: "C4", name: "ライフタイム", children: ["スコープと寿命", "dangling reference", "'a annotation"] },
    ],
  },
  {
    id: "D",
    name: "並行性と分散性",
    emoji: "🧵",
    description: "thread/async/actor / mutex/atomic / race/deadlock / CAP",
    subtopics: [
      { id: "D1", name: "並行モデル", children: ["プリエンプティブ", "協調的(async)", "メッセージパッシング"] },
      { id: "D2", name: "同期プリミティブ", children: ["mutex/RwLock", "atomic + ordering", "condition variable"] },
      { id: "D3", name: "並行ハザード", children: ["race condition (3条件)", "deadlock (Coffman 4条件)", "livelock"] },
      { id: "D4", name: "分散システム", children: ["CAP/PACELC", "consensus (Raft)", "結果整合性"] },
    ],
  },
  {
    id: "E",
    name: "データ永続化",
    emoji: "🗄",
    description: "RDB / NoSQL / cache / sharding",
    subtopics: [
      { id: "E1", name: "リレーショナル", children: ["正規化", "Index (B-tree)", "EXPLAIN", "分離レベル", "MVCC"] },
      { id: "E2", name: "NoSQL", children: ["KV/Doc/Column/Graph", "一貫性モデル"] },
      { id: "E3", name: "キャッシュ戦略", children: ["write-through/back/around", "TTL/event-driven", "階層 (browser→CDN→server→DB)"] },
      { id: "E4", name: "データ分散", children: ["sharding", "replication"] },
    ],
  },
  {
    id: "F",
    name: "ネットワークと境界",
    emoji: "🌐",
    description: "TCP/HTTP / 認証認可 / セキュリティ",
    subtopics: [
      { id: "F1", name: "プロトコル階層", children: ["TCP/UDP", "HTTP1/2/3", "WebSocket"] },
      { id: "F2", name: "HTTP semantics", children: ["メソッドと冪等性", "ステータスコード", "キャッシュヘッダ"] },
      { id: "F3", name: "認証認可", children: ["session vs JWT", "OAuth2/OIDC", "mTLS"] },
      { id: "F4", name: "セキュリティ", children: ["XSS/SQLi/Command", "CSRF", "CORS/SOP", "SSRF"] },
    ],
  },
  {
    id: "G",
    name: "ソフトウェア設計",
    emoji: "🏛",
    description: "凝集結合 / 依存方向 / SOLID / パターン / DDD",
    subtopics: [
      { id: "G1", name: "モジュール性", children: ["凝集度", "結合度", "Information Hiding"] },
      { id: "G2", name: "依存方向", children: ["DIP: 抽象に依存", "DIコンテナの理論的根拠"] },
      { id: "G3", name: "SOLID", children: ["S 単一責任", "O 開閉", "L Liskov", "I Interface Segregation", "D Dependency Inversion"] },
      { id: "G4", name: "設計パターン", children: ["生成 (Factory)", "構造 (Adapter/Decorator)", "行動 (Strategy/Observer)"] },
      { id: "G5", name: "アーキテクチャ", children: ["レイヤード/Hexagonal/Clean", "イベント駆動/CQRS"] },
      { id: "G6", name: "ドメインモデリング (DDD)", children: ["エンティティvs値オブジェクト", "集約", "境界づけられたコンテキスト"] },
    ],
  },
  {
    id: "H",
    name: "開発プロセス",
    emoji: "🔁",
    description: "TDD / debugging / git / CI",
    subtopics: [
      { id: "H1", name: "テスト戦略", children: ["ピラミッド/Test Trophy", "プロパティベース/fuzz", "Red-Green-Refactor"] },
      { id: "H2", name: "デバッグ手法", children: ["git bisect", "hypothesis-driven", "Heisenbug"] },
      { id: "H3", name: "バージョン管理戦略", children: ["rebase vs merge", "trunk-based vs git-flow", "reflog"] },
      { id: "H4", name: "CI/CD", children: ["パイプライン設計", "feature flag", "canary/blue-green"] },
    ],
  },
  {
    id: "I",
    name: "環境とツール",
    emoji: "🛠",
    description: "OS / shell / editor / observability",
    subtopics: [
      { id: "I1", name: "OS抽象", children: ["process/thread/fd", "signal/exec", "cgroup/namespace"] },
      { id: "I2", name: "シェルパイプライン", children: ["find/xargs/grep/awk/sed/jq", "プロセス制御"] },
      { id: "I3", name: "エディタ操作", children: ["text object + operator", "register/macro/ex", "Colemak最適化"] },
      { id: "I4", name: "観測", children: ["structured logging", "metrics", "tracing"] },
    ],
  },
];

export const BLOCKS: Block[] = [
  {
    id: "day1-G",
    dayId: 1,
    axisId: "G",
    title: "ソフトウェア設計の3つの軸",
    intro:
      "AI が書いたコードの「設計の良し悪し」を評価できるようになる回。凝集と結合 → 依存方向 (DIP) → SOLID 5原則 → Strategy パターンで実例まで。",
    durationMin: 30,
    questionIds: ["g-1", "g-2", "g-3", "g-4", "g-5", "g-6", "g-7"],
  },
  {
    id: "day1-A",
    dayId: 1,
    axisId: "A",
    title: "計算量を「見ただけで」掴む",
    intro:
      "コードを見た瞬間に O(?) が頭に浮かぶ感覚を作る回。Big O の grow rate → データ構造別 O 表 → 二分探索 → DPの2条件 → AI出力の罠検出。",
    durationMin: 30,
    questionIds: ["a-1", "a-2", "a-3", "a-4", "a-5", "a-6", "a-7"],
  },
  {
    id: "day1-B",
    dayId: 1,
    axisId: "B",
    title: "型の役割を構造で理解する",
    intro:
      "TypeScript / Rust / Java の差を構造で説明できる短縮回。構造的 vs 公称的 → 直和型 (Discriminated Union) → narrowing → 実コーディング (b-6)。",
    durationMin: 28,
    questionIds: ["b-1", "b-2", "b-3", "b-4", "b-5", "b-6"],
  },
  {
    id: "day1-Vim",
    dayId: 1,
    axisId: "I",
    title: "Vim 実技 (実コーディング)",
    intro:
      "Vim normal/ex モードで実際にテキストを編集する実技回。`:%s/A/B/`、`:g/PAT/d`、矩形選択、リネームを体に入れる。",
    durationMin: 20,
    questionIds: ["vim-1", "vim-2", "vim-3", "vim-4"],
  },
];
