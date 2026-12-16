# れんらくさき（Renrakusaki）画面 — Ontology SDK だけで動く連絡先

状態: 第 1 版（2026-12-16, Bot item 1210 / codex:awai-apps-ui-osdk）。

## しくみ

| 層 | 実体 |
|---|---|
| 画面 | `src/components/*`（React 19, Awai UI トークン `vendor/awai-ui`） |
| データ | 生成 OSDK クライアント `osdk/sdk`（`@renrakusaki/osdk`）を `@osdk/react` の `useOsdkObjects` / `useOsdkObject` / `useOsdkAction` / `useOsdkFunction` / `useObjectSet` で読み書きする |
| 端末内ランタイム | `src/osdk/localOntologyEngine.ts` — Foundry REST v2 の一部を `createClient` の `fetch` として端末内で実装（外部サーバーなし）。`osdk/oac-kit.mts` / `osdk/user-model.mts` / `osdk/functions.mts` をそのまま使い、Action は VALIDATE_ONLY → VALIDATE_AND_EXECUTE で通す |
| 保存 | WebView の localStorage（`network.awai.renrakusaki.ontology.v1`）。メモは CID で別に保存する |

`@osdk/react` はそのまま使っている。薄いアダプターは fetch を端末内エンジンに差し替える部分だけ。

## 画面と Function / Action

- 一覧: スター付き、名前・会社・メール・電話での絞り込み、`findPersonByEmail` / `findPersonByPhone` での完全一致検索、グループ別（`membersOfGroup`）、ゴミ箱
- 詳細: メール、電話、住所、会社、メモ、スター、グループ、Awai ID とフォロー、重複の候補（`possibleDuplicates`）と統合、共有、ゴミ箱・元に戻す・完全に削除
- 作成・編集: 名前、会社（選ぶか新しく作る）、メール・電話・住所の追加・変更・削除、メモ
- 重複の統合（`merge-persons`）、グループの管理、会社・組織の管理
- 設定: 自分の Awai ID、フォロー、共有、送信の同意

Function は 4/4、Action は 33/33。

## 共有（KOTOBA-164）

`share-person` は外部への送信にあたる。相手のメールアドレスを入れたあと同意画面を出し、`grant-transmission-consent`（相手 1 人、5 分有効）→ `share-person` の順に呼ぶ。失敗したら同意を取り消す。この端末は外部への送信がオフなので、共有は「共有待ち」として残り、あとから取り消せる。

## ほかのアプリへ（Awai Shell host v1）

画面は埋め込まない。Android intent `network.awai.intent.action.OPEN_OBJECT` で相手のアプリを開く。

- メールを送る → おてがみの `mailto`（view `compose`）
- メールのやりとり → おてがみの `renrakusaki.Person`（view `messages`）
- 予定に招待 → よていの `renrakusaki.Person`（view `invite`）
- 写真 → ほぞんの `File`
- 受け取る: おてがみからの `Person` と `mailto`。知っている人なら詳細を開き、知らない人なら新規作成画面にアドレスを入れて開く

## ビルドと確認

```
pnpm install
pnpm run check            # OSDK + 型 + 画面テスト（happy-dom, 合成データ）
pnpm run build:android:vm # x86_64 debug APK（Cuttlefish 用）
pnpm run build:android    # aarch64 debug APK
```

AndroidManifest に INTERNET 権限はない。debug 署名は兄弟アプリと同じ。release 署名はこの範囲外。
