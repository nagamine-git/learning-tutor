import type { Question } from "./types";

export const QUESTIONS: Question[] = [
  // ============================================================
  // Block G: ソフトウェア設計 (7問)
  // ============================================================
  {
    id: "g-1",
    type: "choice",
    axisId: "G",
    subtopicId: "G1",
    difficulty: 2,
    prompt:
      "あるクラス `OrderProcessor` が「①注文の検証」「②在庫チェック」「③メール送信」「④CSV出力」を全部やっている。このクラスの **凝集度** (cohesion) はどう評価される?",
    options: [
      { label: "高い (関連の強い責務をまとめている)" },
      { label: "低い (異なる関心事が混在している)", detail: "理想は1つのアクター/1つの理由でしか変更されないこと" },
      { label: "凝集度とは関係ない (結合度の問題)" },
    ],
    correctIdx: 1,
    explanation:
      "**凝集度 (cohesion)** は「**1つのモジュール内の要素が、どれくらい同じ目的に向かっているか**」の指標。OrderProcessor は『検証/在庫/メール/CSV』 と4つの異なる関心事を抱えているので **低凝集**。低凝集のクラスは、片方の変更が無関係な機能を壊すリスクが高い。\n\n対義語の **結合度 (coupling)** は「**モジュール同士の依存の強さ**」。\n- 高凝集 + 低結合 = 良い設計の北極星\n- 低凝集 + 高結合 = 触ると壊れる地獄",
    references: [
      { title: "Clean Architecture (Robert C. Martin)", url: "https://www.amazon.co.jp/dp/4048930656" },
      { title: "Cohesion (Wikipedia)", url: "https://en.wikipedia.org/wiki/Cohesion_(computer_science)" },
    ],
  },
  {
    id: "g-2",
    type: "choice",
    axisId: "G",
    subtopicId: "G1",
    difficulty: 3,
    prompt:
      "モジュール A がモジュール B の **具象クラス名と内部実装の詳細** に依存している。これは何結合?",
    options: [
      { label: "Data Coupling (引数で値を渡すだけ)" },
      { label: "Stamp / Control Coupling (構造体やフラグを渡す)" },
      { label: "Content Coupling (内部に踏み込む / 最悪)", detail: "推奨は Data Coupling のみ" },
    ],
    correctIdx: 2,
    explanation:
      "結合度には階層がある(弱い→強い):\n1. **Data Coupling** — 引数で値を渡すだけ (◎)\n2. **Stamp Coupling** — 構造体全体を渡す (△)\n3. **Control Coupling** — フラグで挙動を切り替える (△)\n4. **Common Coupling** — グローバル変数共有 (✗)\n5. **Content Coupling** — 内部実装に踏み込む (最悪)\n\nクラスの private に手を出したり、相手の internal state を直接いじるのが Content Coupling。これがあると相手の変更に常に巻き込まれる。\n\n**実務的な目標: Data Coupling だけにする**。それが DIP / インターフェース分離の動機。",
    references: [
      { title: "Coupling levels", url: "https://en.wikipedia.org/wiki/Coupling_(computer_programming)#Types_of_coupling" },
    ],
  },
  {
    id: "g-3",
    type: "choice",
    axisId: "G",
    subtopicId: "G2",
    difficulty: 3,
    prompt:
      "DIP (Dependency Inversion Principle) が言っていることとして **最も正確** なのは?",
    options: [
      { label: "高レベル/低レベルモジュール 両方が抽象に依存し、抽象は詳細に依存しない", detail: "依存方向を「上位→下位の具象」から「上位/下位 →抽象」に逆転させる" },
      { label: "依存ライブラリの数を最小化する" },
      { label: "クラスは1つの責務しか持たない" },
    ],
    correctIdx: 0,
    explanation:
      "**DIP の本質**:\n- 上位モジュール(ビジネスルール) は **下位モジュール(DB/HTTP/ファイル)** に直接依存しない\n- 両者とも **抽象 (インターフェース)** に依存する\n- そして抽象は詳細(具象)に依存してはいけない\n\nこれが「依存性逆転」の **逆転** が指すもの。図にすると:\n```\n[Business] ─→ [DB]     ←── 普通の依存\n[Business] ─→ [IRepo] ←─ [DB]  ←── DIP適用後\n```\nテストでDBをモックに差し替えられるのも、本番でDBを切り替えられるのも、すべてこの逆転のおかげ。**DIコンテナはこのパターンを機械化した道具**。",
    references: [
      { title: "DIP - Robert C. Martin (PDF)", url: "https://drive.google.com/file/d/0BwhCYaYDn8EgMjdlMWIzNGUtZTQ0NC00ZjQ5LTkwYzQtZjRhMDRlNTQ3ZGMz/view" },
      { title: "Hexagonal Architecture", url: "https://alistair.cockburn.us/hexagonal-architecture/" },
    ],
  },
  {
    id: "g-4",
    type: "choice",
    axisId: "G",
    subtopicId: "G3",
    difficulty: 3,
    prompt:
      "SRP (Single Responsibility Principle) の **正確な定義** は?",
    options: [
      { label: "クラスは public method を1つしか持つべきでない" },
      { label: "クラスは「変更される理由が1つだけ」=「1つのアクター(変更要求者)に対してのみ責任を持つ」" },
      { label: "1ファイル1クラスにする" },
    ],
    correctIdx: 1,
    explanation:
      "Robert C. Martin (Uncle Bob) の定義:\n> A module should be responsible to one, and only one, **actor**.\n\nここでの **アクター** = 変更を要求してくる人/役割。たとえば:\n- 経理は「給与計算ロジック」の変更を要求する\n- HR は「勤怠ロジック」の変更を要求する\n\n両方を同じ Employee クラスに書くと、HR の変更で経理の機能が壊れるリスクが生まれる。「1つのアクターだけが変更要求の発信源」になるよう分割するのが SRP。\n\n「機能が1つだけ」「メソッドが1つだけ」は派生的な誤解で、本質ではない。",
    references: [
      { title: "Clean Coder Blog: The Single Responsibility Principle", url: "https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html" },
    ],
  },
  {
    id: "g-5",
    type: "choice",
    axisId: "G",
    subtopicId: "G3",
    difficulty: 3,
    prompt:
      "OCP (Open/Closed Principle) の意味として **最も正確** なのは?",
    options: [
      { label: "拡張に対して開かれ、修正に対して閉じている (=既存コードを変えずに新機能を追加できる構造)" },
      { label: "クラスのpublic APIは固定、protectedは変更可能" },
      { label: "継承木は深くするほど良い" },
    ],
    correctIdx: 0,
    explanation:
      "OCP は **「機能追加で既存コードに手を入れずに済む」設計を目指せ** という原則。\n\n例: 決済方法を追加したい時\n- ❌ if/else で `if (method === 'paypal')` を増やしていく → 既存ファイル修正が必要\n- ✅ `PaymentStrategy` インターフェースを切り、`PaypalStrategy` クラスを **追加** するだけで済む\n\n実現手段は通常、抽象 (interface) + Strategy/Plugin パターン。 **DIPと地続き**。",
    references: [
      { title: "Open/Closed Principle", url: "https://en.wikipedia.org/wiki/Open%E2%80%93closed_principle" },
    ],
  },
  {
    id: "g-6",
    type: "choice",
    axisId: "G",
    subtopicId: "G3",
    difficulty: 4,
    prompt:
      "LSP (Liskov Substitution Principle) **違反** の典型例は?",
    options: [
      { label: "Square が Rectangle を継承していて、setWidth(5) すると height も 5 になる" },
      { label: "1つのクラスが大量のメソッドを持つ" },
      { label: "メソッド名がキャメルケースとスネークケースで混ざっている" },
    ],
    correctIdx: 0,
    explanation:
      "**LSP**: 親クラスを使っているコードに、子クラスを差し込んでも **挙動が壊れない** こと。子は親の契約 (事前条件/事後条件/不変条件) を破ってはいけない。\n\nSquare/Rectangle の古典例:\n- Rectangle の不変条件: `setWidth(w)` → width だけ変わる、height は不変\n- Square がこれを継承して `setWidth(w)` で height も変える → **不変条件を破る**\n- → Rectangle を期待してた呼び出し側が壊れる\n\n対策: 「**形が同じ=継承していい** とは限らない」。Squareは Rectangle ではなく、独立した型として扱うのが正解。`is-a` 関係は数学的な分類ではなく **動作の互換性** で判定する。",
    references: [
      { title: "LSP (Wikipedia)", url: "https://en.wikipedia.org/wiki/Liskov_substitution_principle" },
    ],
  },
  {
    id: "g-7",
    type: "code",
    axisId: "G",
    subtopicId: "G4",
    difficulty: 4,
    prompt:
      "if/else の連鎖になっている `processOrder` を **Strategy パターン** にリファクタしてください。\n\n`PaymentStrategy` インタフェースは定義済み。`createPaypalStrategy` / `createStripeStrategy` がそれぞれ `charge` を持つオブジェクトを返し、`processOrder(amount, strategy)` は `strategy.charge(amount)` を呼ぶだけ — そういう形を目指してください。\n\n💡 TypeScript の `interface` は **コンパイル時の型チェック専用** で、ランタイムでは消えます。実体は『`charge(amount)` を持つオブジェクト』という構造的互換 (= ダックタイピング)。",
    language: "typescript",
    starter:
      "interface PaymentStrategy {\n  charge(amount: number): { ok: boolean; provider: string };\n}\n\nfunction createPaypalStrategy(): PaymentStrategy {\n  // TODO: { charge: (amount) => ({ ok: true, provider: 'paypal' }) } を返す\n  return null as unknown as PaymentStrategy;\n}\n\nfunction createStripeStrategy(): PaymentStrategy {\n  // TODO: stripe 版\n  return null as unknown as PaymentStrategy;\n}\n\nfunction processOrder(amount: number, strategy: PaymentStrategy) {\n  // TODO: strategy.charge(amount) の結果をそのまま返す (分岐は書かない)\n}\n",
    tests: [
      { name: "paypal: charge 1000", call: "processOrder(1000, createPaypalStrategy())", expected: '{"ok":true,"provider":"paypal"}' },
      { name: "stripe: charge 1500", call: "processOrder(1500, createStripeStrategy())", expected: '{"ok":true,"provider":"stripe"}' },
      { name: "paypal: charge 0", call: "processOrder(0, createPaypalStrategy())", expected: '{"ok":true,"provider":"paypal"}' },
    ],
    forbid: [
      { pattern: "if\\s*\\(.*===\\s*['\"]paypal['\"]", message: "processOrder の中で 'paypal' を if 判定するのは Strategy パターンではない (= OCP違反)" },
    ],
    hints: [
      "Strategy パターンの肝は『分岐を消す』こと。processOrder の中身は **1行** で済むはず。",
      "`createPaypalStrategy()` は `{ charge: (amount) => ({...}) }` のような **関数を持つオブジェクト** を返すと考えてみて。`processOrder` は受け取った strategy の `.charge()` を呼ぶだけ。",
      "答えのスケルトン:\n```js\nfunction createPaypalStrategy() {\n  return { charge: (a) => ({ ok: true, provider: 'paypal' }) };\n}\nfunction processOrder(amount, strategy) {\n  return strategy.charge(amount);\n}\n```",
    ],
    explanation:
      "**Strategy パターン** = アルゴリズム/振る舞いの選択肢を **差し替え可能にする** 古典パターン。\n\n```js\nfunction createPaypalStrategy() {\n  return { charge: (a) => ({ ok: true, provider: 'paypal' }) };\n}\nfunction createStripeStrategy() {\n  return { charge: (a) => ({ ok: true, provider: 'stripe' }) };\n}\nfunction processOrder(amount, strategy) {\n  return strategy.charge(amount);\n}\n```\n\n**JS は『ダックタイピング』で Strategy を表現する**:\n- TS でも Java/Rust でも、interface/trait は **コンパイル時の型チェック** にしか使われない\n- ランタイムでは「`charge` を持つオブジェクトなら通る」という構造的互換だけが効く\n- だから JS は interface を書かなくても **実態は同じ Strategy パターン**\n\nこの形だと:\n- ✅ OCP (新しい支払い = 関数追加だけ、既存修正不要)\n- ✅ DIP (processOrder は具象の名前を一切知らない)\n- ✅ テスト容易 (FakeStrategy を渡せる)\n\nif/else の連鎖は **置換可能性が抜ける構造** で、SOLIDの3原則(O/L/D)を一気に踏み倒す。リファクタの第一候補。",
    references: [
      { title: "Strategy Pattern - Refactoring.guru", url: "https://refactoring.guru/design-patterns/strategy" },
    ],
  },

  // ============================================================
  // Block A: 計算と効率性 (6問 choice + 1問 code)
  // ============================================================
  {
    id: "a-1",
    type: "choice",
    axisId: "A",
    subtopicId: "A1",
    difficulty: 2,
    prompt:
      "Big O の **増加率** が遅い順に並べたのは?",
    options: [
      { label: "O(1) < O(log N) < O(N) < O(N log N) < O(N²) < O(2^N) < O(N!)", detail: "実務での感覚値" },
      { label: "O(1) < O(N) < O(log N) < O(N²) < O(N log N) < O(N!) < O(2^N)" },
      { label: "増加率に大小関係はない (定数倍違うだけ)" },
    ],
    correctIdx: 0,
    explanation:
      "Big O 早見表:\n```\nO(1)        定数              ハッシュ参照\nO(log N)    対数              二分探索\nO(N)        線形              ループ1回\nO(N log N)  線形対数          マージソート\nO(N²)       二次              二重ループ\nO(2^N)      指数              naive再帰でフィボナッチ\nO(N!)       階乗              全順列\n```\nN=1000の差:\n- O(N) = 1000\n- O(N²) = 1,000,000\n- O(2^N) ≈ 10^301 (宇宙の原子数より多い)\n\n「コードを見て O(?) が即わかる」のはエンジニアリングの基礎体力。",
    references: [
      { title: "Big-O Cheat Sheet", url: "https://www.bigocheatsheet.com/" },
    ],
  },
  {
    id: "a-2",
    type: "choice",
    axisId: "A",
    subtopicId: "A2",
    difficulty: 3,
    prompt:
      "HashMap の `get(key)` の **平均** と **最悪** の計算量は?",
    options: [
      { label: "平均 O(1) / 最悪 O(N)", detail: "全キーが同じハッシュバケットに集中した時 = 最悪" },
      { label: "平均 O(log N) / 最悪 O(N)" },
      { label: "平均 O(1) / 最悪 O(1)" },
    ],
    correctIdx: 0,
    explanation:
      "HashMap (HashTable) の `get(key)`:\n- **平均 O(1)**: ハッシュ関数で直接バケット参照\n- **最悪 O(N)**: 全キーが同じバケットに衝突した場合 (= linked list を線形走査)\n\nこの最悪ケースを攻撃に使うのが **Hash Collision DoS** (2011年、PHP/Java/Pythonがやられた)。対策に Java は HashMap内部を Tree化 (= O(log N)) するなど工夫している。\n\nRust の `HashMap` は SipHash + ランダム化seed でこの攻撃に強い設計。",
    references: [
      { title: "Hash Table (Wikipedia)", url: "https://en.wikipedia.org/wiki/Hash_table" },
    ],
  },
  {
    id: "a-3",
    type: "choice",
    axisId: "A",
    subtopicId: "A3",
    difficulty: 3,
    prompt:
      "ソート済み配列で「条件 P を満たす **最小** の要素」を見つける。最良の計算量は?",
    options: [
      { label: "O(log N) 二分探索 (lower_bound パターン)", detail: "境界探索とも言う。実務頻出" },
      { label: "O(N) 線形走査" },
      { label: "O(N log N) 再ソート後に先頭" },
    ],
    correctIdx: 0,
    explanation:
      "ソート済み + 単調性 (一度Pを満たしたら以降も満たす) があれば、**二分探索で境界を見つけられる**。計算量は O(log N)。\n\n応用範囲が広い:\n- 「APIレスポンスタイムが○ms以下になる最大スレッド数」\n- 「在庫が足りる最大注文数」\n\nRust なら `partition_point`、C++ なら `std::lower_bound`。",
    references: [
      { title: "Binary Search - Topcoder", url: "https://www.topcoder.com/thrive/articles/Binary%20Search" },
    ],
  },
  {
    id: "a-4",
    type: "choice",
    axisId: "A",
    subtopicId: "A3",
    difficulty: 4,
    prompt:
      "DP (動的計画法) を **使うべき** 問題の特徴は?",
    options: [
      { label: "計算量が O(N!) になる問題なら何でも" },
      { label: "「最適部分構造」 + 「部分問題が重複する」 の **2条件** が揃った時", detail: "貪欲法は最適部分構造のみ、分割統治法は重複しない場合" },
      { label: "配列だけで解ける問題ならDPの出番" },
    ],
    correctIdx: 1,
    explanation:
      "DP の2条件:\n\n**①最適部分構造**: 部分問題の最適解を組み合わせると全体の最適解になる\n**②部分問題の重複**: 同じ部分問題が何度も出てくる → メモ化で計算節約\n\n両方揃わないとDPの旨味が出ない:\n- 最適部分構造のみ → **貪欲法 (Greedy)** が向く\n- 重複なし最適部分構造 → **分割統治法 (Divide & Conquer)** が向く\n\n古典例: フィボナッチ → DP化で O(2^N) → O(N)。",
    references: [
      { title: "DP - CP Algorithms", url: "https://cp-algorithms.com/dynamic_programming/intro-to-dp.html" },
    ],
  },
  {
    id: "a-5",
    type: "choice",
    axisId: "A",
    subtopicId: "A3",
    difficulty: 2,
    prompt:
      "未sortedな N 要素配列で **最小値だけ** が必要な時、最良の計算量は?",
    options: [
      { label: "O(N) 1回走査して min を更新する", detail: "下限。これより速くはならない" },
      { label: "O(N log N) ソートしてから先頭" },
      { label: "O(log N) 二分探索" },
    ],
    correctIdx: 0,
    explanation:
      "未sortedな配列の最小値: **O(N) が情報理論的下限**。すべての要素を最低1回見ないと、最小がそこにあるか判断できない。\n\n```ts\nconst min = arr.sort((a,b) => a-b)[0];  // O(N log N) ❌\nconst min = arr.reduce((a,b) => Math.min(a,b));  // O(N) ✅\n```",
    references: [
      { title: "Selection Algorithm", url: "https://en.wikipedia.org/wiki/Selection_algorithm" },
    ],
  },
  {
    id: "a-6",
    type: "choice",
    axisId: "A",
    subtopicId: "A2",
    difficulty: 3,
    prompt:
      "次のTSコードの計算量は?\n```\nfor (const u of users) {\n  for (const o of u.orders) {\n    total += o.amount;\n  }\n}\n```\nusers.length = N, 各 u.orders.length = M",
    options: [
      { label: "O(N + M)" },
      { label: "O(N × M)", detail: "ネストループは積になる" },
      { label: "O(N²)" },
    ],
    correctIdx: 1,
    explanation:
      "**入れ子ループ = 計算量は積になる**。外がN回、内が平均M回 → 全体 N×M 回。\n\nこのパターン自体は問題ないが、ループ内でDBクエリを発行すると瞬間的にN+1問題化する。**対策**: 全 productId を集めて一括 IN クエリ → O(1)クエリ + O(N×M) メモリ処理に。",
    references: [
      { title: "N+1 Query Problem", url: "https://www.sitepoint.com/silver-bullet-n1-problem/" },
    ],
  },
  {
    id: "a-7",
    type: "code",
    axisId: "A",
    subtopicId: "A4",
    difficulty: 4,
    prompt:
      "AI が以下の `findDuplicates` を生成してきた。これは **O(N³)** で激重。**O(N) 一発走査** で書き直してください。型は `number[] → number[]` を想定。",
    language: "typescript",
    starter:
      "// 元実装 (O(N³)・includes が線形で第3の N を足す):\n//\n// function findDuplicates(arr: number[]): number[] {\n//   const dups: number[] = [];\n//   for (let i = 0; i < arr.length; i++) {\n//     for (let j = i + 1; j < arr.length; j++) {\n//       if (arr[i] === arr[j] && !dups.includes(arr[i])) dups.push(arr[i]);\n//     }\n//   }\n//   return dups;\n// }\n//\n// O(N) で書き直す (Set を活用)\nfunction findDuplicates(arr: number[]): number[] {\n  // TODO: ここを実装\n  return [];\n}\n",
    tests: [
      { name: "[1,2,3,2,4,5,3] → [2,3]", call: "findDuplicates([1,2,3,2,4,5,3]).sort((a,b)=>a-b)", expected: "[2,3]" },
      { name: "[] → []", call: "findDuplicates([])", expected: "[]" },
      { name: "[1,2,3] → []", call: "findDuplicates([1,2,3])", expected: "[]" },
      { name: "[1,1,1,1] → [1]", call: "findDuplicates([1,1,1,1])", expected: "[1]" },
      { name: "重複なし大量 (10000) → []", call: "findDuplicates(Array.from({length:10000},(_,i)=>i))", expected: "[]" },
    ],
    forbid: [
      { pattern: "\\.includes\\s*\\(", message: "Array.includes は O(N)。Set.has() を使うと O(1) になります" },
      { pattern: "for\\s*\\([^)]*\\)\\s*\\{[^{}]*for\\s*\\(", message: "二重ループは O(N²) 以上に。一重ループ + Set で書きましょう" },
    ],
    hints: [
      "ループは **1回だけ** に絞る。「同じ要素を2回目に見たかどうか」を覚えておきたい。",
      "**Set を 2 つ** 使うと綺麗: `seen`(=見たことある) と `dups`(=重複検出済み)。配列を1度走査しながら判定。",
      "答えのスケルトン:\n```js\nfunction findDuplicates(arr) {\n  const seen = new Set();\n  const dups = new Set();\n  for (const x of arr) {\n    if (seen.has(x)) dups.add(x);\n    else seen.add(x);\n  }\n  return [...dups];\n}\n```",
    ],
    explanation:
      "正解の書き方 O(N):\n```js\nfunction findDuplicates(arr) {\n  const seen = new Set();\n  const dups = new Set();\n  for (const x of arr) {\n    if (seen.has(x)) dups.add(x);\n    else seen.add(x);\n  }\n  return [...dups];\n}\n```\n\n**AI時代に必須なリーディング筋**: AI 出力を「動くか」だけでなく **計算量で評価する** 視点。レビューチェックリストに「O(?) は妥当か」「Setで済むのに includes/indexOf を使ってないか」を入れる。",
    references: [
      { title: "MDN: Array.includes", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes" },
      { title: "MDN: Set.has", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has" },
    ],
  },

  // ============================================================
  // Block B: 型システム (5問・短縮版)
  // ============================================================
  {
    id: "b-1",
    type: "choice",
    axisId: "B",
    subtopicId: "B1",
    difficulty: 3,
    prompt:
      "TypeScript と Java の型システムの **本質的な違い** は?",
    options: [
      { label: "TS は実行速度が遅い、Java は速い" },
      { label: "TS は **構造的型付け** (形が同じなら互換)、Java は **公称的型付け** (名前が同じでないと別型)", detail: "Rust も公称的、Go は構造的に近い (interface)" },
      { label: "違いはなく、両方とも同じ意味論" },
    ],
    correctIdx: 1,
    explanation:
      "**構造的型付け (Structural Typing)** — TypeScript / Go interface\n```ts\ntype Named = { name: string };\nclass Cat { constructor(public name: string) {} }\nconst x: Named = new Cat('tama'); // ✅ 形が一致\n```\n**公称的型付け (Nominal Typing)** — Java / Rust / C#\n名前で識別するので、形が同じでも別型になる。\n\n**TS で `T extends { id: string }` の意味**: 「T は **少なくとも** `id: string` を持っている」。他のプロパティがあっても OK。",
    references: [
      { title: "TS Handbook: Type Compatibility", url: "https://www.typescriptlang.org/docs/handbook/type-compatibility.html" },
    ],
  },
  {
    id: "b-2",
    type: "choice",
    axisId: "B",
    subtopicId: "B2",
    difficulty: 3,
    prompt:
      "次のTSコードが型安全に書ける根拠は?\n```\ntype Shape =\n  | { kind: 'circle'; r: number }\n  | { kind: 'square'; size: number };\nfunction area(s: Shape) {\n  if (s.kind === 'circle') return Math.PI * s.r * s.r;\n  return s.size * s.size;\n}\n```",
    options: [
      { label: "**Discriminated Union** (タグ付きunion)。`kind` の literal 比較で TS が自動 narrowing", detail: "Rust の enum / Haskell の代数的データ型と同じ思想" },
      { label: "ジェネリクス制約のおかげ" },
      { label: "`keyof typeof` の挙動" },
    ],
    correctIdx: 0,
    explanation:
      "**Discriminated Union (DU) = 直和型 = 代数的データ型 (ADT)**。各バリアントが判別タグ (discriminator) を持ち、if/switch でタグをチェックすると、TS がブロック内で `s` を narrow する。\n\n網羅性チェック (exhaustive check) の書き方:\n```ts\nswitch (s.kind) {\n  case 'circle': return Math.PI * s.r * s.r;\n  case 'square': return s.size * s.size;\n  default:\n    const _exhaust: never = s; // 新バリアントで即コンパイルエラー\n}\n```",
    references: [
      { title: "TS Handbook: Discriminated Unions", url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions" },
    ],
  },
  {
    id: "b-3",
    type: "choice",
    axisId: "B",
    subtopicId: "B2",
    difficulty: 3,
    prompt:
      "```\nfunction getId<T extends { id: string }>(obj: T): string {\n  return obj.id;\n}\n```\n`T extends { id: string }` の意味は?",
    options: [
      { label: "T は `id: string` を **少なくとも持つ** オブジェクト型 (他プロパティがあってもOK)", detail: "TSは構造的型付け = 「少なくとも持つ」がデフォ" },
      { label: "T は `id: string` だけを持つ型 (他プロパティ禁止)" },
      { label: "T は `string` 型に限定される" },
    ],
    correctIdx: 0,
    explanation:
      "TS は **構造的型付け** なので、`extends { id: string }` は「最低限 `id: string` を持っていれば、他のプロパティは何があってもOK」。\n\n```ts\nconst user = { id: 'u1', name: 'Tsuyoshi', age: 35 };\ngetId(user); // ✅\n```\n「他プロパティ禁止」(=exact type) は TS にはデフォで存在しない。",
    references: [
      { title: "Generic Constraints", url: "https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints" },
    ],
  },
  {
    id: "b-4",
    type: "choice",
    axisId: "B",
    subtopicId: "B3",
    difficulty: 3,
    prompt:
      "TSの **narrowing** が効く例として **間違って** いるのは?",
    options: [
      { label: "`typeof x === 'string'` でstringに narrow される" },
      { label: "`if (Array.isArray(x))` でarrayに narrow される" },
      { label: "`x as string` で narrow される (型アサーションは narrowing と等価)", detail: "as は安全性チェックを伴わない強制キャスト。narrowing とは別" },
    ],
    correctIdx: 2,
    explanation:
      "narrowing は **型レベルの推論** で、ランタイムチェックと連動する:\n- ✅ typeof guard / instanceof / `in` operator\n- ✅ Array.isArray / Discriminated Union のタグ比較\n- ✅ user-defined type guard (`function isFoo(x): x is Foo`)\n- ✅ assertion function (`asserts x is Foo`)\n\n一方 **型アサーション (`as Foo`)** は narrowing **ではない**:\n- 単に「型チェッカーに俺を信じろ」と言うだけ\n- ランタイムでの保証はゼロ。嘘をつくと実行時クラッシュ\n\n**実務の心得**: `as` は最終手段。type guard 関数か Discriminated Union を設計する方が安全。",
    references: [
      { title: "TS Handbook: Narrowing", url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html" },
    ],
  },
  {
    id: "b-5",
    type: "choice",
    axisId: "B",
    subtopicId: "B5",
    difficulty: 4,
    prompt:
      "tsconfig で `noUncheckedIndexedAccess: true` を有効にすると、\n```\nconst arr: number[] = [1, 2, 3];\nconst x = arr[0];\n```\n`x` の型は?",
    options: [
      { label: "`number`" },
      { label: "`number | undefined` (配列アクセスが安全側に倒れる)", detail: "実行時の挙動と型が一致する" },
      { label: "`unknown`" },
    ],
    correctIdx: 1,
    explanation:
      "デフォルト TS は `arr[0]` を `number` と返すが、**実際は範囲外なら undefined になる**。\n\n`noUncheckedIndexedAccess: true` を有効にすると `T | undefined` になり、**実行時の真実と型が一致**する。代わりに narrowing しないと使えなくなる。\n\n**新規プロジェクトでは必ずONにすべき設定**。AIが書くコードも一気にバグが減る (添字アクセスを軽率にしなくなる)。",
    references: [
      { title: "noUncheckedIndexedAccess", url: "https://www.typescriptlang.org/tsconfig/#noUncheckedIndexedAccess" },
    ],
  },
  {
    id: "b-6",
    type: "code",
    axisId: "B",
    subtopicId: "B3",
    difficulty: 4,
    prompt:
      "**Discriminated Union を実コーディングで掴む**。\n\n認証 API の応答が `ok: true` か `ok: false` で形が変わる(成功時は `user`、失敗時は `error` を持つ)。\n`formatResponse(res)` を実装して、成功時は `\"Welcome, {name}\"`、失敗時は `\"Error: {message}\"` を返してください。型は narrow されているので `res.user` / `res.error` に **直接アクセスできる** ことを確認しながら書いてみて。",
    language: "typescript",
    starter:
      "type ApiResponse =\n  | { ok: true; user: { id: string; name: string }; token: string }\n  | { ok: false; error: { code: number; message: string } };\n\nfunction formatResponse(res: ApiResponse): string {\n  // TODO: res.ok で narrow して、それぞれの分岐で正しく値を取り出す\n  return \"\";\n}\n",
    tests: [
      { name: "成功時: Welcome", call: "formatResponse({ ok: true, user: { id: 'u1', name: 'Tsuyoshi' }, token: 't' })", expected: '"Welcome, Tsuyoshi"' },
      { name: "成功時: 別ユーザー", call: "formatResponse({ ok: true, user: { id: 'u2', name: 'Alice' }, token: 'x' })", expected: '"Welcome, Alice"' },
      { name: "失敗時: Error", call: "formatResponse({ ok: false, error: { code: 401, message: 'Unauthorized' } })", expected: '"Error: Unauthorized"' },
      { name: "失敗時: NotFound", call: "formatResponse({ ok: false, error: { code: 404, message: 'NotFound' } })", expected: '"Error: NotFound"' },
    ],
    forbid: [
      { pattern: "as\\s+any", message: "`as any` は narrowing の敗北。`if (res.ok)` で十分narrow できる" },
      { pattern: "[!]\\s*\\.", message: "non-null assertion (`!.`) は narrowing をスキップしている。Discriminated Union の力を使う" },
    ],
    hints: [
      "`if (res.ok)` で TS が **自動 narrowing** してくれる。ブロック内では `res.user` が使える。else ブロックでは `res.error` が使える。",
      "雛形:\n```\nif (res.ok) {\n  return `Welcome, ${res.user.name}`;\n} else {\n  return `Error: ${res.error.message}`;\n}\n```",
      "ES2015+ の **Template Literal** (`` `Welcome, ${x}` ``) を使うと文字列連結より読みやすい。+ で繋いでも OK。",
    ],
    explanation:
      "**Discriminated Union (DU) は TS の最強武器の1つ**。判別タグ (今回は `ok`) を持つunion型に対して、`if`/`switch` でタグをチェックすると、TS がブロック内で型を narrow する。\n\n```ts\nif (res.ok) {\n  // ここでは res は { ok: true; user: ...; token: ... }\n  return `Welcome, ${res.user.name}`;\n}\n// ここでは res は { ok: false; error: ... }\nreturn `Error: ${res.error.message}`;\n```\n\n**他言語との対応**:\n- Rust: `enum ApiResponse { Ok { user, token }, Err(error) }` + `match`\n- Haskell/Elm: 代数的データ型 (ADT)\n- Java: sealed interface (Java 17+) + switch pattern matching\n\n**実務での使いどころ**:\n- API レスポンス (ok/error)\n- イベントの種別分け (`{ kind: 'click', x, y } | { kind: 'key', code }`)\n- フォームの状態 (loading/error/success)\n- redux/zustand のアクション\n\n書き味が変わるレベルで TS の表現力を引き出す。",
    references: [
      { title: "TS Handbook: Discriminated Unions", url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions" },
      { title: "Matt Pocock: DU 解説", url: "https://www.totaltypescript.com/discriminated-unions-are-a-devs-best-friend" },
    ],
  },

  // ============================================================
  // Block I-Vim: Vim 実技 (4問)
  // ============================================================
  {
    id: "vim-1",
    type: "vim",
    axisId: "I",
    subtopicId: "I3",
    difficulty: 2,
    prompt:
      "全行の **先頭2文字の空白** を削除して、ゴール状態にしてください。Vim normal/ex モードで。",
    initialText: "  hello world\n  this is vim\n  text editing\n  power\n",
    goalText: "hello world\nthis is vim\ntext editing\npower\n",
    parKeystrokes: 7,
    hints: [
      "ex command は `:` から始まる。全行に対する操作は `%` を使う。",
      "`:%s/PATTERN/REPLACEMENT/` で置換。`^` は **行頭** メタ文字。",
      "答え: `:%s/^  //` ←Enter。`^` 行頭の2スペースを空文字に置換するだけ。",
    ],
    explanation:
      "Vim の **ex command** で一括処理が最強:\n```\n:%s/^  //\n```\n- `%` 全行対象\n- `s/A/B/` で置換\n- `^  ` 行頭2スペース\n\n**矩形選択ルート**:\n- `gg` (先頭) → `Ctrl-v` (矩形選択開始) → `G` (末尾) → `2l` (2文字幅) → `d` (削除)\n\n**マクロルート**:\n- `gg` → `qa` (記録開始) → `0xx` (先頭2文字削除) → `j` → `q` → `5@a`\n\n**Colemak上のキー対応** (Wide ANSI 配列前提): `j/k` がそのまま `n/e` に来てれば操作感は同じ。",
    references: [
      { title: "Vim Cheatsheet", url: "https://vim.rtorr.com/" },
      { title: ":help ex-cmd-index", url: "https://vimhelp.org/index.txt.html" },
    ],
  },
  {
    id: "vim-2",
    type: "vim",
    axisId: "I",
    subtopicId: "I3",
    difficulty: 3,
    prompt:
      "各行の **末尾に `;` を追加** してください。最後の空行は無視されます。",
    initialText: "let x = 1\nlet y = 2\nlet z = 3\n",
    goalText: "let x = 1;\nlet y = 2;\nlet z = 3;\n",
    parKeystrokes: 5,
    hints: [
      "全行に対する操作 → `:%s/.../.../`。**行末** メタ文字は何だっけ?",
      "`$` が行末。`:%s/$/X/` で全行末に X を挿入できる。",
      "答え: `:%s/$/;/` ←Enter。",
    ],
    explanation:
      "**ex 一発**:\n```\n:%s/$/;/\n```\n- `$` 行末\n- 行末に `;` を挿入\n\n**マクロルート** (ループ的書き方の練習):\n- `gg` → `qa` → `A;<Esc>` (行末に追加してEsc) → `j0` → `q` → `2@a`\n\n大量にこの手の修正をする場面は多い (lint修正/SQL置換/CSV整形)。`%s` の正規表現は実務必須。",
    references: [
      { title: "Vim regex", url: "https://learnbyexample.github.io/learn_vim/" },
    ],
  },
  {
    id: "vim-3",
    type: "vim",
    axisId: "I",
    subtopicId: "I3",
    difficulty: 3,
    prompt:
      "本番リリース前のクリーンアップ。**`console.log` を含む行を全部削除** してください。コードの他の行は保持。",
    initialText:
      "function calculateTotal(items) {\n  console.log('start calc');\n  let total = 0;\n  for (const item of items) {\n    console.log('item:', item);\n    total += item.price;\n  }\n  console.log('total:', total);\n  return total;\n}\n",
    goalText:
      "function calculateTotal(items) {\n  let total = 0;\n  for (const item of items) {\n    total += item.price;\n  }\n  return total;\n}\n",
    parKeystrokes: 16,
    hints: [
      "「パターンに一致する **行を全削除** したい」 → ex command の `:g/PATTERN/d` を思い出す。",
      "`:g/PATTERN/d` は \"globalにマッチした行で d を実行\"。今回は `console.log` を含む行を消したい。`.` をエスケープするのを忘れずに。",
      "答え: `:g/console\\.log/d` ←Enter。`\\.` でドットをリテラル化(本来 `.` は任意1文字メタ)。",
    ],
    explanation:
      "**`:g/PATTERN/COMMAND`** = 「マッチした全行で COMMAND を実行」。\n```\n:g/console\\.log/d        ← マッチ行を全部削除\n:g!/TODO/d               ← マッチしなかった行を削除\n:v/^#/d                  ← v は g! のエイリアス\n:g/import/m0             ← import 行を先頭に集める\n```\n**実務頻出**: デバッグ print の一括削除 / コメント行の整理 / ログ抽出。`grep` を Vim 内でやってる感覚。\n\n**Colemak上**: `:g` は ex command なのでキーマップ非依存、そのまま入る。",
    references: [
      { title: ":help :g", url: "https://vimhelp.org/repeat.txt.html#%3Aglobal" },
    ],
  },
  {
    id: "vim-4",
    type: "vim",
    axisId: "I",
    subtopicId: "I3",
    difficulty: 3,
    prompt:
      "**変数 `oldName` を `newName` にリネーム** してください。3箇所すべて。プロジェクトでよくやる作業。",
    initialText:
      "function process(oldName) {\n  const greeting = 'Hello, ' + oldName;\n  console.log(oldName);\n  return greeting;\n}\n",
    goalText:
      "function process(newName) {\n  const greeting = 'Hello, ' + newName;\n  console.log(newName);\n  return greeting;\n}\n",
    parKeystrokes: 18,
    hints: [
      "全置換 → ex command で `:%s/A/B/g` (g flag = 行内全て)。",
      "ベタな答え: `:%s/oldName/newName/g`。`g` flag が無いと **行内最初の1個** しか置換されない。",
      "**カーソル下の単語ベースで操作するスタイル**: `*` で `oldName` を検索 → `cgn` で次のマッチを変更しつつ繰り返し。LSPがない環境で慣れておくと便利。",
    ],
    explanation:
      "実務でよく出る2系統:\n\n**① ex 一発置換** (確実)\n```\n:%s/oldName/newName/g\n```\n- `%` 全行 / `s` 置換 / `g` 行内全て\n- 確認しながらなら末尾に `c` (`/g/c`) を足すと \"yes/no\" 確認\n\n**② カーソル下単語の連続置換** (`*` + `cgn`)\n```\n*       カーソル下の単語を検索 (前方)\ncgn     次のマッチをchange (新名を入力 → Esc)\n.       直前操作を繰り返し\n```\nLSP のリネームが効かない言語/設定でも動く泥臭い技。\n\n**③ word boundary 注意**: `:%s/old/new/g` だと `oldName` の中の `old` も置換される。`:%s/\\<old\\>/new/g` で単語境界を明示するのが安全。",
    references: [
      { title: ":help :substitute", url: "https://vimhelp.org/change.txt.html#%3Asubstitute" },
      { title: "VimCasts: cgn", url: "http://vimcasts.org/episodes/operating-on-search-matches-using-gn/" },
    ],
  },
];

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q]),
);
