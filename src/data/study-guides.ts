import type { StudyGuide } from "./types";

/**
 * 「用語さえ難しい」時の安全網。
 * 各ガイドは:
 *  - 前提知識ゼロから読める
 *  - 数値・コード例で grounded
 *  - 末尾に信頼できる外部記事への導線
 *  - 読み終わると元の問題が解けるレベルまで持っていく
 */
export const STUDY_GUIDES: Record<string, StudyGuide> = {
  // ============================================================
  "big-o": {
    id: "big-o",
    title: "Big O 入門 — アルゴリズムの「速さ」を測る共通モノサシ",
    intro: "「このコード、Nが大きくなったらどれくらい遅くなる?」を簡潔に表す書き方を学ぶ。",
    estimatedMin: 8,
    sections: [
      {
        heading: "1. なぜ「秒」で測らない?",
        body: "「このループは 0.3秒で終わる」と言っても、CPU が違えば結果が変わる。同じコードでも MacBook で 0.3秒、古いサーバーで 2秒。\n\nそこで **「入力サイズ N が大きくなった時、処理回数がどう増えるか」** だけを見る。実機の速さは無視する。これが Big O の発想。",
      },
      {
        heading: "2. ループの中身を数えてみる",
        body: "次のコードを見てみよう。\n```js\nfor (let i = 0; i < N; i++) {\n  console.log(i);\n}\n```\nN=10 なら 10回、N=1,000 なら 1,000回 print する。**処理回数 = N 回**。これを `O(N)` と書く。\n\n```js\nfor (let i = 0; i < N; i++) {\n  for (let j = 0; j < N; j++) {\n    console.log(i, j);\n  }\n}\n```\nこちらは **N × N = N²回**。`O(N²)` と書く。N=10 なら 100、N=1,000 なら **100万回**。一気に重い。",
      },
      {
        heading: "3. 主要なオーダーを表で並べる",
        body: "覚えておきたいのは7つ。**遅い順**(= 速い順)に並べると:\n\n```\n表記         名前       N=10     N=1,000    例\n────────────────────────────────────────────────────────\nO(1)         定数       1        1          配列の arr[3]、map.get(k)\nO(log N)     対数       4        10         二分探索\nO(N)         線形       10       1,000      配列を1回なめる\nO(N log N)   線形対数   40       10,000     マージソート\nO(N²)        二次       100      1,000,000  二重ループ\nO(2^N)       指数       1,024    ~10^301    素朴フィボナッチ\nO(N!)        階乗       360万    (天文学的) 全順列を試す\n```\n\n**N=1000 で見ると違いが明白**: O(N) なら 1,000 回、O(N²) で 100万回、O(2^N) は 宇宙の原子数(10^80)を遥かに超える。",
      },
      {
        heading: "4. 「指数」と「階乗」のヤバさを実感する",
        body: "**O(2^N)** は **N が1増えるごとに処理が2倍** になる。\n- N=10: 1,024 回\n- N=20: 約100万 回\n- N=30: 約10億 回\n- N=64: 宇宙の原子数(10^80)を超える\n\n**O(N!)** は **N × (N-1) × ... × 1**。\n- N=5: 120\n- N=10: 約360万\n- N=20: 約2.4京 (24,000,000,000,000,000,000)\n\n対する **O(N²)** は最悪でも N² 回。N=1,000 でも 100万回(現代の PC で1秒以内)。 **多項式時間**(N², N³ など)に収まれば実用範囲、 **指数時間** に入ると即アウト。",
      },
      {
        heading: "5. 「定数倍は無視」のルール",
        body: "Big O は 大雑把な「形」だけ見る。\n```\n3N + 5         → O(N)\n100N - 7       → O(N)\nN² + 1000N + 5 → O(N²)\n```\nなぜ無視できる? Nが大きくなれば、最も成長の早い項に支配されるから。N=1,000 なら N²= 100万、1000N=100万、N と 5 はもうゴミ。\n\n注意: **実務では定数倍も大事** な場面もある(同じ O(N) でも 5N と 100N の差は 20倍)。Big O は「大局的な不可避コスト」を語る道具で、「定数倍を競う最適化」とは別レイヤー。",
      },
      {
        heading: "6. コードを見て O(?) を即答する練習",
        body: "コツは**ループの入れ子を数える**:\n\n- ループなし: O(1)\n- 1重ループ: O(N)\n- 2重ループ: O(N²) (ただし N と M が別なら O(N×M))\n- ループの中で `Array.includes`: includes は O(N) なので 全体 O(N²)\n- `arr.sort()`: ソートは O(N log N)\n- 二分探索: O(log N)\n- `Set.has` / `Map.get`: O(1)\n\n**AI コードのレビュー時にも必須**: AI は「動くコード」は書くが、計算量を最適化しないことが多い。`O(N!)` や `O(N²)` を `O(N log N)` や `O(N)` に書き直すレビュー眼が、エンジニアの基礎体力。",
      },
    ],
    furtherReading: [
      { title: "Big-O Cheat Sheet (主要データ構造とアルゴリズムの早見表)", url: "https://www.bigocheatsheet.com/" },
      { title: "計算量・オーダー記法を理解する (Qiita)", url: "https://qiita.com/cotton-gluon/items/2ac4751f7f2e0fa11b78" },
      { title: "Algorithms - Visualizing Time Complexity", url: "https://www.youtube.com/watch?v=BgLTDT03QtU" },
    ],
  },

  // ============================================================
  "dp": {
    id: "dp",
    title: "DP (動的計画法) 入門 — 同じ計算を二度しない技法",
    intro: "「素朴な再帰だと10億回呼ばれる」「DPなら40回で済む」のギャップを埋める発想を、フィボナッチを題材に手で追う。",
    estimatedMin: 10,
    sections: [
      {
        heading: "1. フィボナッチを素朴に書くと、なぜ重い?",
        body: "フィボナッチ数列: `1, 1, 2, 3, 5, 8, 13, 21, ...` 各項は前2項の和。\n\n```js\nfunction fib(n) {\n  if (n <= 1) return n;\n  return fib(n - 1) + fib(n - 2);\n}\nfib(40); // 約10億回の関数呼び出し!\n```\n\n何が起きてる? 呼び出し木を描くと:\n```\n             fib(5)\n           /        \\\n        fib(4)      fib(3)\n        /    \\      /    \\\n     fib(3) fib(2) fib(2) fib(1)\n     /  \\    / \\    / \\\n  fib(2) ... ... ... ... \n```\n**`fib(2)` だけで 3回呼ばれている**。`fib(40)` ともなると、同じ部分問題が天文学的回数 重複計算される。これが O(2^N) の正体。",
      },
      {
        heading: "2. 「一度計算した答えを覚える」だけで激変する",
        body: "**メモ化 (memoization)**: 計算済みの答えを辞書に保存しておく。\n\n```js\nconst memo = new Map();\nfunction fib(n) {\n  if (n <= 1) return n;\n  if (memo.has(n)) return memo.get(n);\n  const r = fib(n - 1) + fib(n - 2);\n  memo.set(n, r);\n  return r;\n}\nfib(40); // 79回程度で済む\n```\n\nなぜこれが効く? `fib(2)` を最初に計算した時点でメモに `2 → 1` を保存。次に `fib(2)` が必要になったらメモから即取り出せる(計算しない)。\n\n**結果: O(2^N) → O(N)**。指数時間 → 線形時間。これが DP の威力。",
      },
      {
        heading: "3. ボトムアップ版(テーブル方式)",
        body: "再帰を使わず、表(テーブル)を **小さい方から埋めていく** 書き方もある。\n\n```js\nfunction fib(n) {\n  const dp = [0, 1];\n  for (let i = 2; i <= n; i++) {\n    dp[i] = dp[i - 1] + dp[i - 2];\n  }\n  return dp[n];\n}\n```\n\n再帰版(トップダウン)とテーブル版(ボトムアップ)は **同じ DP**。書き味が違うだけ。テーブル版の方が関数呼び出しオーバーヘッドがなく、配列だけで完結するので速い。",
      },
      {
        heading: "4. 「DP に向く問題」の見分け方",
        body: "**2つの条件が両方揃った時** だけ DP が効く:\n\n**① 最適部分構造 (optimal substructure)**\n部分問題の最適解を組み合わせると全体の最適解になる性質。\n例: 東京→大阪の最短経路は、「東京→名古屋の最短」+ 「名古屋→大阪の最短」を貼り合わせれば作れる。\n\n**② 部分問題の重複 (overlapping subproblems)**\n同じ部分問題が何度も呼び出される。\n例: `fib(40)` を計算する過程で `fib(5)` は数百万回呼ばれる。\n\nどちらか一方しか満たさない問題には別の手法が向く。",
      },
      {
        heading: "5. 似た問題に向く別の手法",
        body: "**貪欲法 (Greedy)**: 最適部分構造はあるが重複部分問題がない時。「毎ステップで今いちばん得な選択を確定させる」。\n例: 釣り銭問題で「最大コインから順に使う」。\n\n**分割統治法 (Divide & Conquer)**: 問題を **独立な** 部分問題に分けて解く。重複しないので保存する必要がない。\n例: マージソート(配列を半分ずつに分けてマージ)、クイックソート、二分探索。\n\nDP / Greedy / D&C は「部分問題の使い回し方」で住み分けている。",
      },
      {
        heading: "6. DP 古典問題リスト (実装で慣れる)",
        body: "- フィボナッチ (O(2^N) → O(N))\n- 階段の登り方 (1段 or 2段ずつ進める時の総通り数)\n- 最長共通部分列 (LCS) — 2つの文字列の共通する最長並び\n- ナップサック問題 — 容量制限内で価値を最大化する組み合わせ\n- 編集距離 (Levenshtein) — 文字列を別の文字列に変える最小操作数\n- コイン問題 — 金額を作る最小コイン数 (Greedy が効かない貨幣体系で必要)\n\nこれらを自分の手で書いてみると、「最適部分構造」と「重複」を見つける筋肉がつく。",
      },
    ],
    furtherReading: [
      { title: "動的計画法 入門 (CP Algorithms)", url: "https://cp-algorithms.com/dynamic_programming/intro-to-dp.html" },
      { title: "DP - 競プロ典型 90問 (drken)", url: "https://qiita.com/e869120/items/f1c6f98364d1443148b3" },
      { title: "Visualizing Recursion vs DP (YouTube, William Fiset)", url: "https://www.youtube.com/watch?v=Hdr64lKQ3e4" },
    ],
  },

  // ============================================================
  "hash-map": {
    id: "hash-map",
    title: "HashMap 入門 — 「キーから値」を一瞬で引く仕組み",
    intro: "なぜ `map.get(key)` は配列より速いのか?衝突するとどうなるのか?を絵で理解する。",
    estimatedMin: 6,
    sections: [
      {
        heading: "1. 配列から始まる",
        body: "JS の配列 `arr[3]` は **添字を指定すれば一瞬で取り出せる**。N 要素あろうが時間は同じ(O(1))。\n\nでも「キーは文字列」だったら? 例えば「ユーザーID `'u_42'` から名前を引きたい」。配列に詰めて全件比較すると O(N) かかる。\n\nここで**「文字列から添字を計算できないか?」**というアイデアが生まれる。",
      },
      {
        heading: "2. ハッシュ関数: 文字列 → 添字",
        body: "**ハッシュ関数** = 「任意の入力を **固定長の数値** に変換する関数」。\n\n```\nhash(\"u_42\")  → 1532  → arr[1532 % 16] = arr[12]\nhash(\"u_99\")  → 9821  → arr[9821 % 16] = arr[13]\nhash(\"u_123\") → 4001  → arr[4001 % 16] = arr[1]\n```\n\n**同じキーからは必ず同じ数値** が出る。配列のサイズで割った余り(`% 16`)で添字に変換する。\n\nこれで `\"u_42\"` から **直接 arr[12] にアクセス** できる。配列の添字アクセスと同じく O(1)。",
      },
      {
        heading: "3. 衝突: 違うキーが同じ添字に来る",
        body: "ハッシュ関数の出力空間より配列が小さければ、**異なるキーが同じ添字に落ちる** ことが起きる。これを **ハッシュ衝突** という。\n\n```\nhash(\"u_42\") % 16 = 12\nhash(\"u_88\") % 16 = 12  ← 衝突!\n```\n\n対策: **同じバケット(添字)に複数の値を入れる**。最も単純なのは リンクドリスト方式:\n```\narr[12] = [(\"u_42\", \"Alice\"), (\"u_88\", \"Bob\")]\n```\n\n`get(\"u_88\")` する時は arr[12] のリストを線形に走査して `\"u_88\"` を探す。リストが短ければ実質 O(1) のまま。",
      },
      {
        heading: "4. 平均 O(1) と 最悪 O(N)",
        body: "良いハッシュ関数 + 適切なバケット数(typically 配列の 0.7倍以下しか埋めない)なら、**衝突は稀** で、各バケットの平均長は数個。\n→ **平均 O(1)**。\n\nでも、もし全 N 個のキーが偶然 **同じバケットに集中** したら? バケット内で N 個のリストを線形走査することになり、O(N) かかる。\n→ **最悪 O(N)**。\n\nこれが「平均 / 最悪」を分けて評価する理由。",
      },
      {
        heading: "5. Hash Collision DoS — 最悪ケースを攻撃に使う",
        body: "**「同じバケットに集中するキー」を攻撃者が意図的に送れたら**、サーバーは O(N²) のような病的挙動になる。これが Hash Collision DoS。\n\n2011年に PHP / Java / Python が一斉にやられた歴史的事件がある。Web フォームで `?key1=...&key2=...` を大量に送り、意図的に同一バケットに詰める攻撃で、リクエスト処理が秒単位かかるようになった。\n\n**対策**: ランダム化された seed を使う SipHash や、衝突時にバケット内を 木構造 (赤黒木) にして O(log N) に抑える(Java 8+ の `HashMap`)。\n\nRust の `HashMap` は最初からランダム化 SipHash で攻撃耐性。",
      },
      {
        heading: "6. 実務で気をつけること",
        body: "- **キーは hashable な型を使う**: JS の `Map` は object もキーにできるが、参照同一性で比較される。文字列キーなら値同一性。意図に合わせて選ぶ。\n- **ループの中でキー全部走査するなら、それは普通の配列の方が速い**: HashMap の旨味は「特定キー1つの取り出し」。\n- **メモリは多め**: 配列の 1.4倍くらい消費する(空きバケットを残しておくため)。\n- **順序は保証されない**(JS の `Map` は挿入順を保つが、Java の `HashMap` は保たない)。",
      },
    ],
    furtherReading: [
      { title: "Hash Table (Wikipedia 日本語)", url: "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%83%E3%82%B7%E3%83%A5%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB" },
      { title: "How HashMaps Work (Visual)", url: "https://www.freecodecamp.org/news/javascript-hash-table-associative-array-hashing-in-js/" },
    ],
  },

  // ============================================================
  "cohesion-coupling": {
    id: "cohesion-coupling",
    title: "凝集度・結合度 入門 — 「整理整頓された設計」って何?",
    intro: "良い設計の北極星: 高凝集 + 低結合。なぜそれが「修正で壊れにくい」コードに繋がるのかを実コード例で。",
    estimatedMin: 8,
    sections: [
      {
        heading: "1. なぜ「整理整頓」が大事?",
        body: "コードは **書く時間より、読む・直す時間の方が圧倒的に長い**。\n\n機能追加の度に「ここを直すとあそこが壊れる」「このクラスが何をやってるのか分からない」が起きると、開発速度がどんどん落ちる。\n\n**整理整頓の2大指標**:\n- **凝集度 (cohesion)** — 1つのモジュール内が「1つのこと」に集中しているか\n- **結合度 (coupling)** — モジュール同士の依存がどれだけ強いか\n\nゴールは **高凝集 + 低結合**。",
      },
      {
        heading: "2. 凝集度: 高い vs 低い",
        body: "**低凝集の例**:\n```ts\nclass OrderProcessor {\n  validate(order) { ... }       // 入力検証\n  checkInventory(order) { ... } // 在庫DB問い合わせ\n  sendEmail(order) { ... }      // メール送信\n  exportToCsv(order) { ... }    // CSVファイル出力\n}\n```\n4つの **異なる関心事** が同居している。経理がCSVフォーマットを変えたい、マーケがメール文面を変えたい、それぞれの変更要求が同じクラスに来る。 **片方を直すともう片方を壊しかねない**。\n\n**高凝集の例**:\n```ts\nclass OrderValidator { validate(order) { ... } }\nclass InventoryChecker { check(order) { ... } }\nclass OrderEmailer { send(order) { ... } }\nclass OrderCsvExporter { export(order) { ... } }\n```\n各クラスが **1つのこと** だけやっている。CSVを変える時はそのクラスだけを触る。",
      },
      {
        heading: "3. 結合度: 7階層",
        body: "結合度には強さの段階がある(弱い→強い):\n\n1. **Data Coupling** — 引数で素の値だけ渡す `add(a, b)` ◎\n2. **Stamp Coupling** — 構造体全体を渡す `process(user)` (受け側が中身全部見えてしまう) △\n3. **Control Coupling** — フラグで挙動切り替え `doX(true)` (相手の内部分岐に依存) △\n4. **External Coupling** — 共通の外部 (フォーマット/プロトコル) に依存\n5. **Common Coupling** — グローバル変数共有 ✗\n6. **Content Coupling** — 相手の private/内部実装に直接踏み込む 最悪\n\n**実務目標: Data Coupling だけにする**。これが「インターフェース分離」「DIP」が言ってる本質。",
      },
      {
        heading: "4. 結合度の悪化が招く悲劇",
        body: "Content Coupling の例:\n```ts\nclass A {\n  doSomething() {\n    const b = new B();\n    b._privateState = \"hacked\";  // B の内部に直接介入!\n    b.run();\n  }\n}\n```\n\nこれが入ると、**B の `_privateState` の名前を変えただけで A が壊れる**。リファクタが恐ろしくなる。\n\nもっと恐ろしいのは Common Coupling(グローバル変数):\n```ts\nlet currentUser; // どこからでも書き換えられる\n\nfunction loadDashboard() { /* currentUser を期待 */ }\nfunction processPayment() { /* currentUser を勝手に変えるかも */ }\n```\n\nどこで誰が書き換えたか追跡不能。バグの温床。",
      },
      {
        heading: "5. 高凝集 + 低結合 ≒ SOLID",
        body: "SOLID 原則は基本この2軸の言い換え。\n\n- **SRP (単一責任)** = 高凝集 (1モジュール = 1理由でしか変更されない)\n- **OCP (拡張に開く/修正に閉じる)** = 低結合 (新機能追加時に既存コードに依存させない)\n- **DIP (依存性逆転)** = 低結合 (具象でなく抽象に依存)\n\n言葉が違うだけで、目指してるゴールは「修正で壊れにくいコード」。",
      },
      {
        heading: "6. 自分のコードをセルフチェック",
        body: "クラス/モジュールを書き終わったら自問する:\n\n1. **このクラスは何をする?** ⭕ 1文で言える / ❌ 3つ以上の役割が混在\n2. **誰がこのクラスの変更を要求してくる?** ⭕ 1人/1チーム / ❌ 複数チーム\n3. **このクラスのテストを書くのに何が必要?** ⭕ 引数だけ / ❌ DBや外部APIのモックが10個必要\n4. **このクラスを別プロジェクトに持っていけるか?** ⭕ そのまま動く / ❌ プロジェクト固有の前提が深く絡む\n\n「❌」が並ぶようなら凝集度・結合度を見直すサイン。",
      },
    ],
    furtherReading: [
      { title: "Cohesion (Wikipedia)", url: "https://en.wikipedia.org/wiki/Cohesion_(computer_science)" },
      { title: "Coupling (Wikipedia)", url: "https://en.wikipedia.org/wiki/Coupling_(computer_programming)" },
      { title: "Clean Architecture (Robert C. Martin)", url: "https://www.amazon.co.jp/dp/4048930656" },
    ],
  },

  // ============================================================
  "solid": {
    id: "solid",
    title: "SOLID 原則 入門 — 5つの設計指針を1つの絵にする",
    intro: "S/O/L/I/D 各原則を「困りごと → 処方箋」の形で示す。それぞれを覚えるより、共通のゴール(変更耐性)を理解する。",
    estimatedMin: 12,
    sections: [
      {
        heading: "1. SOLID は5つの頭文字",
        body: "- **S**: SRP (Single Responsibility Principle) — 単一責任の原則\n- **O**: OCP (Open/Closed Principle) — 開放/閉鎖原則\n- **L**: LSP (Liskov Substitution Principle) — リスコフ置換原則\n- **I**: ISP (Interface Segregation Principle) — インターフェース分離\n- **D**: DIP (Dependency Inversion Principle) — 依存性逆転\n\n**全部に共通するゴール**: 「変更が来た時、できるだけ既存コードを壊さない」。",
      },
      {
        heading: "2. S — 単一責任",
        body: "**困りごと**: 1つのクラスが複数の役割を兼ねていると、ある役割の修正が無関係な役割を壊す。\n\n**例(悪)**:\n```ts\nclass Employee {\n  calculatePay() { ... }   // 経理が触る\n  saveToDatabase() { ... } // インフラが触る\n  generateReport() { ... } // HRが触る\n}\n```\n経理が calculatePay を変えた時、間違って saveToDatabase の呼び出し回数を変えてしまったら、HRのレポートが空っぽになる。\n\n**処方箋**: 「変更を要求してくる **アクター(役割)** ごとに分離する」。\n```ts\nclass PayCalculator { calculate(emp) { ... } }\nclass EmployeeRepo { save(emp) { ... } }\nclass HrReporter { generate(emp) { ... } }\n```",
      },
      {
        heading: "3. O — 拡張に開き、修正に閉じる",
        body: "**困りごと**: 新機能追加のたびに既存ファイルを切り刻む構造だと、テストが全部やり直しになる。\n\n**例(悪)**:\n```ts\nfunction processPayment(method: string, amount: number) {\n  if (method === 'paypal') { ... }\n  else if (method === 'stripe') { ... }\n  else if (method === 'gmo') { ... }\n  // 新決済を追加するたびにここを直す\n}\n```\n\n**処方箋**: Strategy パターン。新しい振る舞いを **追加** だけで完結させる。\n```ts\ninterface Payment { charge(amount: number): void }\nclass PaypalPayment implements Payment { ... }\nclass StripePayment implements Payment { ... }\n\nfunction processPayment(method: Payment, amount: number) {\n  method.charge(amount);  // 新決済 = クラス追加だけで済む\n}\n```",
      },
      {
        heading: "4. L — 子クラスは親と置換可能",
        body: "**困りごと**: 子クラスが親の振る舞いを密かに破壊すると、親を期待していた呼び出し側が壊れる。\n\n**古典例**: Square が Rectangle を継承する。\n```ts\nclass Rectangle {\n  setWidth(w) { this.w = w; }   // height は不変\n  setHeight(h) { this.h = h; }\n}\nclass Square extends Rectangle {\n  setWidth(w) { this.w = w; this.h = w; }  // 不変条件を破る!\n  setHeight(h) { this.w = h; this.h = h; }\n}\n\nfunction grow(r: Rectangle) {\n  r.setWidth(10); r.setHeight(5);\n  // r.area === 50 を期待。Square だと 25 になる!\n}\n```\n\n**処方箋**: 「is-a」を **形** ではなく **動作の互換性** で判定する。Square と Rectangle は形が似てるが置換できないので、継承させない。",
      },
      {
        heading: "5. I — インターフェース分離",
        body: "**困りごと**: 太いインターフェースを実装させられると、不要なメソッドのために使わない依存が増える。\n\n**例(悪)**:\n```ts\ninterface Worker {\n  work(): void;\n  eat(): void;\n  sleep(): void;\n}\nclass Robot implements Worker {\n  work() { ... }\n  eat() { throw new Error(\"robots don't eat\"); }    // 嘘の実装!\n  sleep() { throw new Error(\"robots don't sleep\"); }\n}\n```\n\n**処方箋**: インターフェースを **小さく分けて** 必要なものだけを依存させる。\n```ts\ninterface Workable { work(): void }\ninterface Eatable { eat(): void }\ninterface Sleepable { sleep(): void }\n\nclass Robot implements Workable { work() { ... } }\nclass Human implements Workable, Eatable, Sleepable { ... }\n```",
      },
      {
        heading: "6. D — 依存性逆転",
        body: "**困りごと**: 上位のビジネスロジックが下位の I/O 詳細(DB/HTTP)に直接依存すると、テストでDBが必要、本番でDB替え不可、と硬直する。\n\n**例(悪)**:\n```ts\nclass OrderService {\n  process(order) {\n    const db = new PostgresClient();  // ← 具象に依存\n    db.save(order);\n  }\n}\n```\n\n**処方箋**: 抽象(interface)を介して依存を **逆転** させる。\n```ts\ninterface OrderRepo { save(order): void }\nclass PostgresOrderRepo implements OrderRepo { ... }\nclass FakeOrderRepo implements OrderRepo { ... }  // テスト用\n\nclass OrderService {\n  constructor(private repo: OrderRepo) {}  // 抽象に依存\n  process(order) { this.repo.save(order); }\n}\n```\n\n**「依存性逆転」の「逆転」とは何か?**\n- 普通: 上位 → 下位 (具象に矢印が向く)\n- DIP: 上位 → 抽象 ← 下位 (両方が抽象に向かう)\n\n抽象 (`OrderRepo`) は「どう保存するか」の **契約** だけ持ち、具象 (`PostgresOrderRepo`) はそれを実装する側。これで上位は下位を直接知らずに済む。\n\nDI コンテナはこのパターンを機械化したもの。",
      },
    ],
    furtherReading: [
      { title: "SOLID Principles (Robert C. Martin)", url: "https://blog.cleancoder.com/uncle-bob/2020/10/18/Solid-Relevance.html" },
      { title: "SOLID 原則 (Wikipedia 日本語)", url: "https://ja.wikipedia.org/wiki/SOLID" },
      { title: "Clean Architecture", url: "https://www.amazon.co.jp/dp/4048930656" },
    ],
  },

  // ============================================================
  "ts-type-system": {
    id: "ts-type-system",
    title: "TypeScript 型システム 入門 — 「動かす前にバグを止める」仕組み",
    intro: "なぜ型がいると安心なのか、構造的型付け / Discriminated Union / narrowing の3本柱を実コードで掴む。",
    estimatedMin: 10,
    sections: [
      {
        heading: "1. なぜ型が必要?",
        body: "JS だけで書くと、こういうバグが **本番で初めて発覚** することがある:\n```js\nfunction greet(user) {\n  return \"Hello, \" + user.naem;  // typo: name → naem\n}\n```\n実行すると `\"Hello, undefined\"` が返る。エラーは出ない。ユーザー画面で初めて気づく。\n\nTS なら **コンパイル時に止まる**:\n```ts\nfunction greet(user: { name: string }) {\n  return \"Hello, \" + user.naem;\n  //                  ~~~~ Property 'naem' does not exist\n}\n```\n型 = 「**動かす前に**書き間違いを発見する仕組み」。",
      },
      {
        heading: "2. 構造的型付け vs 公称的型付け",
        body: "型システムは2系統:\n\n**構造的 (Structural)** — TS / Go interface\n```ts\ntype Named = { name: string };\nclass Cat { constructor(public name: string) {} }\n\nconst x: Named = new Cat('tama');  // ✅ 形が一致するからOK\n```\n\n**公称的 (Nominal)** — Java / Rust / C#\n```rust\nstruct Named { name: String }\nstruct Cat { name: String }\nlet x: Named = Cat { name: \"tama\".to_string() };  // ❌ 型名が違う\n```\n\nTS は「**形 (フィールドの一致)** で互換」。だから `T extends { id: string }` は「最低限 id を持っていれば、他のプロパティはあってもOK」という意味になる。",
      },
      {
        heading: "3. Union 型と Discriminated Union",
        body: "**Union 型** = 「A型 か B型 か C型」と書ける合成型。\n```ts\ntype Pet = Cat | Dog | Bird;\n```\n\n**Discriminated Union (タグ付き union)** = 各バリアントが共通の **判別タグ** を持つ union。\n```ts\ntype Shape =\n  | { kind: 'circle'; r: number }\n  | { kind: 'square'; size: number }\n  | { kind: 'rect'; w: number; h: number };\n\nfunction area(s: Shape): number {\n  if (s.kind === 'circle') return Math.PI * s.r * s.r;\n  if (s.kind === 'square') return s.size * s.size;\n  return s.w * s.h;\n}\n```\n\n`s.kind === 'circle'` の中では TS が **自動で型を絞り込む** ので、`s.r` が安全に使える。これが narrowing。\n\n**実務での使いどころ**: API レスポンス (`ok: true | false`)、フォーム状態 (`loading | error | success`)、Redux/Zustand のアクション、イベント分岐。",
      },
      {
        heading: "4. narrowing: 型を絞り込む",
        body: "narrowing は **TS が分岐内で型を絞り込む** こと。発動させる方法:\n\n```ts\n// 1. typeof guard\nif (typeof x === 'string') { x.toUpperCase(); }  // x: string\n\n// 2. instanceof guard\nif (e instanceof Error) { e.message; }\n\n// 3. in 演算子\nif ('email' in user) { user.email; }\n\n// 4. Discriminated Union のタグ比較\nif (s.kind === 'circle') { s.r; }\n\n// 5. ユーザー定義 type guard (返り値で narrow)\nfunction isCat(p: Pet): p is Cat { return p.kind === 'cat'; }\nif (isCat(p)) { p.purr(); }\n\n// 6. assertion function (失敗で例外、成功で narrow)\nfunction assertString(x: unknown): asserts x is string {\n  if (typeof x !== 'string') throw new Error(\"not string\");\n}\nassertString(input); input.toUpperCase();  // input: string\n```\n\n**注意**: `as` は narrowing **ではない**。「俺を信じろ」と型チェックを **飛ばす** だけ。本当にその型かのランタイム保証なし。最終手段。",
      },
      {
        heading: "5. ジェネリクスの基本",
        body: "**ジェネリクス** = 「型を引数として受け取る」。同じロジックを違う型に対して使い回す。\n\n```ts\nfunction first<T>(arr: T[]): T | undefined {\n  return arr[0];\n}\n\nfirst<number>([1, 2, 3]);     // T = number\nfirst<string>([\"a\", \"b\"]);    // T = string (普通は省略可、TSが推論)\n```\n\n**制約 (`extends`)** で T に最小要件を付けられる:\n```ts\nfunction getId<T extends { id: string }>(obj: T): string {\n  return obj.id;\n}\n```\nこれは「T は最低限 `id: string` を持つ」という意味(構造的型付け)。他のフィールドがあってもOK。",
      },
      {
        heading: "6. 厳しめの設定で安全網を強化",
        body: "tsconfig には **「より安全側に倒す」** スイッチが複数ある。新規プロジェクトでは全部 ON 推奨:\n\n- `strict: true` — 主要な strict オプションを一括ON (`strictNullChecks` / `noImplicitAny` など)\n- `noUncheckedIndexedAccess: true` — `arr[0]` の型を `T | undefined` にする (実行時の真実と一致)\n- `noImplicitOverride: true` — 親メソッドを override する時に明示要求\n- `exactOptionalPropertyTypes: true` — `{ a?: string }` で `a: undefined` を許さない\n\nAI が書くコードのバグも、これらが有効だと実行前に大量に弾ける。",
      },
    ],
    furtherReading: [
      { title: "TypeScript Handbook (公式)", url: "https://www.typescriptlang.org/docs/handbook/intro.html" },
      { title: "Total TypeScript - Matt Pocock", url: "https://www.totaltypescript.com/" },
      { title: "サバイバルTypeScript", url: "https://typescriptbook.jp/" },
    ],
  },
};

export const STUDY_GUIDE_LIST: StudyGuide[] = Object.values(STUDY_GUIDES);
