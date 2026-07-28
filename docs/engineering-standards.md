# Memo App 開発標準

> 対象: React Native / Expo / TypeScriptで開発する思考ログ・メモアプリ  
> 想定構成: Expo SDK 54、Expo Router、SQLite、WSL2 Ubuntu  
> 目的: 個人開発でも、実務に近い品質、変更容易性、再現性を確保する

---

## 1. 開発原則

優先順位は次のとおり。

1. ユーザーのデータを失わない
2. 機能数より保守性を優先する
3. 型安全性を崩さない
4. UIと業務ロジックを分離する
5. 依存ライブラリを増やしすぎない
6. 変更理由をGit履歴に残す
7. 動作確認できないコードを`main`へ入れない
8. AI機能より保存、復元、検索を優先する

初期段階では、複数ユーザー、SNS、課金、クラウド同期、独自LLM学習、マイクロサービス化を対象外とする。

---

## 2. 技術方針

| 分類 | 技術 | 用途 |
|---|---|---|
| アプリ基盤 | Expo | React Native開発とビルド |
| 言語 | TypeScript | 型安全な実装 |
| ルーティング | Expo Router | ファイルベースルーティング |
| ローカルDB | expo-sqlite | メモ、ラベル、設定の保存 |
| バリデーション | Zod | 実行時データ検証 |
| 状態管理 | Zustand | 画面横断の一時的なUI状態 |
| 静的解析 | ESLint | コード品質検査 |
| 型検査 | TypeScript Compiler | 型エラー検査 |
| テスト | Jest系を後から導入 | 単体、結合、UIテスト |

### 状態管理

- 単一コンポーネント内: `useState`
- 近接コンポーネント間: 親へ持ち上げる
- 特定画面配下: React Context
- 複数画面の一時状態: Zustand
- 永続データ: SQLite

SQLiteを永続データの正とし、DB全体をZustandへコピーしない。

---

## 3. ディレクトリ構成

```text
memoapp/
├── app/
├── src/
│   ├── components/
│   ├── features/
│   ├── database/
│   │   ├── migrations/
│   │   ├── repositories/
│   │   ├── mappers/
│   │   └── client.ts
│   ├── hooks/
│   ├── lib/
│   ├── stores/
│   ├── styles/
│   ├── types/
│   └── utils/
├── tests/
├── docs/
├── assets/
├── scripts/
├── AGENTS.md
├── package.json
└── README.md
```

### 配置ルール

- `app/`: ルーティング、画面構成、ナビゲーション
- `src/features/`: 機能固有の業務ロジック
- `src/components/`: 再利用可能なUI
- `src/database/repositories/`: DBアクセス
- `src/database/mappers/`: DB行とドメイン型の変換
- `src/stores/`: 一時的な画面横断状態
- `src/utils/`: 複数機能で使う純粋関数

### 禁止事項

- 画面から直接SQLを実行する
- `app/`に巨大な業務ロジックを書く
- すべてを`utils.ts`や`types.ts`へ集約する
- DB行を無加工でUIへ渡す
- 画面ごとに別々の保存処理を実装する

---

## 4. 命名規則

| 対象 | 規則 | 例 |
|---|---|---|
| コンポーネント | PascalCase | `MemoCard.tsx` |
| Hook | `use` + camelCase | `useMemoList.ts` |
| Repository | camelCase + Repository | `memoRepository.ts` |
| Schema | camelCase + Schema | `memoSchema.ts` |
| Store | camelCase + Store | `memoEditorStore.ts` |
| Test | 対象名 + `.test` | `memoRepository.test.ts` |

- 変数、関数: `camelCase`
- 型、コンポーネント: `PascalCase`
- 定数: `UPPER_SNAKE_CASE`
- Boolean: `is`、`has`、`can`、`should`
- Event Handler: `handle`
- PropsのEvent: `on`

意味の弱い名前を避ける。

```text
data
item
value
temp
obj
arr
result
foo
bar
```

---

## 5. TypeScript規約

- `strict`を有効にする
- `any`は原則禁止する
- 不明な値は`unknown`で受け、Zodまたは型ガードで検証する
- 外部公開関数の戻り値型を明示する
- 状態は判別可能Unionで表現する
- `enum`より文字列Unionまたは`as const`を優先する
- 不要な型アサーションを避ける

```ts
type SaveState =
  | { status: 'idle' }
  | { status: 'saving' }
  | { status: 'success'; savedAt: Date }
  | { status: 'error'; message: string };
```

Null設計:

- 値が存在しない: `null`
- プロパティ未指定: `undefined`
- DBで見つからない: `null`
- 空文字を「値なし」の代わりに使わない

---

## 6. React / React Native規約

画面コンポーネントでは次を扱う。

- データ取得Hookの呼び出し
- レイアウト
- イベント接続
- ナビゲーション
- Loading、Empty、Error、Successの切り替え

別ファイルへ分離するもの:

- SQL
- 保存処理
- バリデーション
- 複雑な変換
- 日付計算
- AI分析
- Export / Import

### Hook

- Hookを条件分岐やループ内で呼ばない
- `useEffect`はReact外部との同期に限定する
- Propsから派生する値をEffectでState化しない
- `useMemo`や`useCallback`を機械的に使わない

### リスト

大量になり得るメモ一覧では`FlatList`を使用する。

### 画面状態

各主要画面に次を設計する。

- Loading
- Empty
- Error
- Success

---

## 7. UI・スタイル

- `StyleSheet.create`を使用する
- 色、余白、文字サイズ、角丸をデザイントークン化する
- インラインスタイルは動的値に限定する
- タップ領域は原則44×44以上
- アイコンだけのボタンには`accessibilityLabel`を付ける
- 色だけで状態を表現しない
- フォント倍率を上げても操作不能にならないようにする

---

## 8. SQLite設計

### `memos`の基本カラム

| カラム | 型 | 制約 |
|---|---|---|
| id | TEXT | PRIMARY KEY |
| title | TEXT | NOT NULL |
| content | TEXT | NOT NULL |
| created_at | TEXT | NOT NULL |
| updated_at | TEXT | NOT NULL |
| deleted_at | TEXT | NULL |
| version | INTEGER | NOT NULL |

### DB規約

- 日時はUTCのISO 8601文字列
- IDはUUID
- 外部キー制約を有効にする
- SQLへ値を直接埋め込まず、プレースホルダーを使う
- 複数テーブル更新はTransactionを使う
- スキーマ変更はMigrationで行う
- 一度適用したMigrationを編集しない
- 初期段階のメモ削除は論理削除を基本とする
- Repository以外からDBへアクセスしない

### Repository契約例

```ts
type MemoRepository = {
  findById(id: string): Promise<Memo | null>;
  findAll(): Promise<MemoSummary[]>;
  create(input: CreateMemoInput): Promise<Memo>;
  update(id: string, input: UpdateMemoInput): Promise<Memo>;
  softDelete(id: string): Promise<void>;
};
```

### Migration命名

```text
001_create_memos.sql
002_create_labels.sql
003_create_memo_labels.sql
004_add_memo_version.sql
```

---

## 9. 自動保存

保存タイミング:

- 入力停止後500〜1,000ms
- 画面離脱前
- アプリのバックグラウンド移行前
- 明示的保存操作

保存要件:

- 同一内容を重複保存しない
- 保存中の再保存要求は最新値へ集約する
- 保存失敗時も画面上の入力を保持する
- 保存状態を表示する
- 古い保存が新しい入力を上書きしない

### 競合対策

`version`を使った楽観的ロックを採用する。

```sql
UPDATE memos
SET
  title = ?,
  content = ?,
  updated_at = ?,
  version = version + 1
WHERE id = ?
  AND version = ?;
```

更新件数が0件なら競合として扱い、無条件上書きしない。

---

## 10. バリデーション

入力境界でZod等による検証を行う。

対象:

- フォーム入力
- DB取得値
- Importファイル
- JSON復元値
- Route Parameter
- 外部API応答
- AI分析結果
- 環境変数

```ts
const memoInputSchema = z.object({
  title: z.string().trim().max(200),
  content: z.string().max(20_000),
});
```

ライブラリの内部エラー文を、そのままユーザーへ表示しない。

---

## 11. エラー処理

- エラーを握りつぶさない
- ユーザー向け表示と開発者向け情報を分ける
- DBエラーをそのまま画面へ出さない
- 入力データを失わないことを優先する
- 予測可能な失敗とプログラム上のバグを区別する

```ts
export class AppError extends Error {
  constructor(
    message: string,
    readonly code: string,
    readonly cause?: unknown,
  ) {
    super(message);
    this.name = 'AppError';
  }
}
```

禁止例:

```ts
try {
  await saveMemo();
} catch {
  // 何もしない
}
```

---

## 12. ログとセキュリティ

ログへ出してはならないもの:

- メモ本文
- メモタイトル
- 氏名
- メールアドレス
- トークン
- APIキー
- 位置情報
- 認証情報
- AIへ送信した全文

秘密情報:

- `.env`をGitへCommitしない
- `.env.example`にはダミー値だけを書く
- `EXPO_PUBLIC_`付きの値は公開情報として扱う
- クライアントへ秘密鍵を置かない

AI分析で外部APIを使う場合は、送信先、保持期間、学習利用、同意を明示する。

---

## 13. コード品質

現在導入済みの確認:

```bash
npm run lint
npx tsc --noEmit
git diff --check
```

- `npm run lint`: ESLintによる静的解析
- `npx tsc --noEmit`: TypeScriptの型検査
- `git diff --check`: 差分中の不正な空白検査

PrettierやJestを導入した後は、次を追加する。

```bash
npm run format:check
npm test -- --runInBand
```

存在しないnpm scriptをあるものとして扱わない。

---

## 14. Import規約

順序:

1. React
2. React Native
3. 外部ライブラリ
4. 内部絶対パス
5. 相対パス
6. 型Import
7. Style

深い相対パスを避け、必要に応じて`@/` Aliasを使う。

---

## 15. 関数・コメント

- 1関数1責務
- 引数は原則3個以内
- 意味不明なBoolean引数を避ける
- 早期Returnでネストを浅くする
- 引数を破壊的に変更しない
- 50行を超えたら責務分割を検討する

コメントは「何をしているか」ではなく「なぜそうしているか」を書く。

TODOにはIssue番号または追跡先を付ける。

```ts
// TODO(#42): DB暗号化導入後に平文Exportを廃止する。
```

---

## 16. テスト方針

優先順位:

1. Repository
2. データ変換
3. バリデーション
4. 自動保存
5. 検索
6. Import / Export
7. 主要UI操作

確認するケース:

- 正常系
- 異常系
- 境界値
- 空データ
- Null
- 重複
- 更新競合
- DB失敗

実装詳細だけを検証せず、利用者から見える振る舞いを優先する。

---

## 17. Git運用

ブランチ:

```text
main
feature/*
fix/*
refactor/*
docs/*
test/*
chore/*
```

`main`の条件:

- 起動可能
- lint成功
- 型検査成功
- 導入済みテスト成功
- 重大な既知障害なし

1コミット1目的を基本とする。

Commit MessageはConventional Commitsを使う。

```text
feat(memo): メモの自動保存を追加
fix(database): 更新競合による上書きを修正
docs: 開発標準を追加
```

---

## 18. Pull Request

個人開発でも主要変更はPRにする。

PRには次を書く。

- 概要
- 背景
- 変更内容
- 確認方法
- 影響範囲
- 対象外
- UI変更時の画像
- チェックリスト

目安として、機能追加、リファクタリング、依存更新を別PRへ分ける。

---

## 19. Definition of Done

機能は次を満たした場合に完了とする。

- [ ] Issueの完了条件を満たした
- [ ] 正常系、異常系、境界値を確認した
- [ ] TypeScriptエラーがない
- [ ] ESLintエラーがない
- [ ] 必要なテストがある
- [ ] Android実機で確認した
- [ ] 既存機能を壊していない
- [ ] 不要なログがない
- [ ] 個人情報をログへ出していない
- [ ] Migrationを確認した
- [ ] READMEまたはdocsを更新した
- [ ] コミットメッセージが規約どおり

---

## 20. レビュー観点

### 設計

- 責務が分離されているか
- UIから直接DBへアクセスしていないか
- SQLiteとZustandの境界が正しいか
- 過剰設計になっていないか

### 型

- `any`がないか
- Null処理が適切か
- 不要な型アサーションがないか
- 外部入力を検証しているか

### DB

- プレースホルダーを使っているか
- Transactionが必要ではないか
- Migrationがあるか
- データ損失や競合がないか

### UI

- Loading、Empty、Errorがあるか
- 連打対策があるか
- 長文、キーボード、フォント倍率に耐えるか
- アクセシビリティがあるか

### テスト

- 正常系だけでなく異常系があるか
- 境界値があるか
- 実装詳細へ過剰依存していないか

---

## 21. パフォーマンス

推測だけで最適化しない。計測してから対応する。

注意対象:

- 長いメモ一覧
- 全文検索
- 自動保存回数
- 不要な再レンダリング
- DBの全件取得

対策候補:

- `FlatList`
- ページング
- SQLite Index
- 一覧用の軽量型
- 検索Debounce
- 必要なカラムだけ取得

---

## 22. AI分析

AI分析はメモ保存から分離する。

```text
メモ保存
  ↓
分析対象選定
  ↓
前処理
  ↓
分析
  ↓
結果検証
  ↓
分析結果保存
  ↓
画面表示
```

分析結果には、モデル名、モデルバージョン、Prompt Version、分析日時、対象メモVersionを保存する。

AI結果は推定であり、事実とは限らないことをUIで明示する。

---

## 23. Backup / Export

候補:

- JSON
- Markdown
- CSV
- SQLite DB Backup

完全な復元にはJSONを優先し、次を含める。

```json
{
  "schemaVersion": 1,
  "exportedAt": "2026-07-28T00:00:00.000Z",
  "appVersion": "0.1.0",
  "memos": []
}
```

Import時はZod検証、重複確認、Transaction、Rollbackを行う。

---

## 24. 開発順序

### Phase 1: 品質基盤

- TypeScript strict
- ESLint
- npm scripts整理
- GitHub Actions
- PR / Issue Template

### Phase 2: DB基盤

- SQLite Client
- Migration
- Repository
- Mapper
- Schema
- AppError
- Logger

### Phase 3: 基本機能

- 作成
- 一覧
- 編集
- 自動保存
- 論理削除
- 検索
- ラベル

### Phase 4: 信頼性

- Repository Test
- 自動保存Test
- Export / Import
- Error / Empty State
- 競合対策

### Phase 5: AI

- 分析Interface
- 分析結果保存
- 再分析
- Model / Prompt Version管理

---

## 25. 最終方針

最優先は、メモの作成、保存、復元、編集、検索、バックアップを安定させること。

AI機能、装飾、過剰な抽象化は、その基盤が安定してから追加する。

メモアプリで最も重大な障害は、UIの崩れではなく、ユーザーが入力したデータを失うことである。
