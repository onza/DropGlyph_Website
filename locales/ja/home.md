---
heroTag: OTF · TTF · Type 1 · LWFN · dfont · Suitcase · TTC · WOFF2 · WOFF
heroTitle: |-
  フォントを*変換*。
  Macでローカルに。
heroSub: |-
  DropGlyphはフォントをローカルで変換 — WOFF2、OTF、TTF、可変フォント、ファミリーCSS、グリフサブセットにも対応。
  ひとつのウィンドウ、ドロップ、完了。アップロードなし。アカウントなし。
audiences:
  - label: Web・代理店
    title: Webフォントを生成
    body: OTFやTTFをドロップしてWOFF2パッケージとCSSを取得 — 可変フォント対応、全フェイスをまとめた1つのCSSもオプションで。ライセンスフォントのアップロードなし。バッチ対応、本番向け。
  - label: デザインスタジオ
    title: 旧フォントの救出
    body: Type 1やクラシックなMac形式を現代のOTF/TTFへ — 現行のデスクトップとCreative Cloud向け。
  - label: 印刷・プリプレス
    title: クライアントフォントの救出
    body: 入稿のsuitcase、LWFN、dfontを使える形式に — オフライン、第三者クラウドなし。
whyHeading: DropGlyphの理由。
features:
  - num: '01'
    title: オフライン＆プライベート
    body: ネット不要。フォントはMacから出ない — DropGlyphはアップロードしません。
  - num: '02'
    title: WebフォントとOTF ↔ TTF
    body: CSS付きのWOFF2とWOFFを生成、オプションで全フェイス共通の1つのCSSも — さらにデスクトップOTF/TTF。ドロップして完了。
  - num: '03'
    title: 可変フォント
    body: ドロップ時にカットを選択 — Named Instance、CSSウェイト、カスタム軸位置。キュー内のすべての可変フォントに同じ選択を適用することもできます。
  - num: '04'
    title: Subsetting — 必要な文字だけ
    body: 使わない文字を外してファイルを小さく — Webフォントも軽くなる。残す文字は自分で選べる。
  - num: '05'
    title: プレビュー
    body: '生成結果をチェック：テキスト、サイズ、フェイス、グリフ一覧、ライト／ダークテーマ。'
  - num: '06'
    title: Type 1救出
    body: PFA/PFBとLWFNを内部で正規化し、同じ出力パイプラインへ。
  - num: '07'
    title: クラシックMac形式
    body: dfont、suitcase、AppleDouble、TTC/OTC — フラットなフェイス、WebフォントONならWebパッケージも。
  - num: '08'
    title: グリフと見本
    body: パングラム、ウォーターフォール、OpenType。選択付きグリフ一覧 — 必要なら選んだ文字だけを生成。
howEyebrow: こう使います
howTitle: 設定とワークフロー。
howRows:
  - tag: メインウィンドウ
    title: ドロップ、プレビュー、ジョブを一つの窓で
    body: >-
      出力形式（Webフォント、OTF、TTF）を選んでフォントをドロップ。プレビューはパングラム、単体またはウォーターフォールに加え、サイズとOpenType機能に対応。ジョブはfsType、スタイル数、Finderアクセス付きで一覧表示。先頭ジョブはWOFF2・WOFF・CSSを表示。標準フォルダは常に把握でき、ローカル完結でアップロードなし。
    visual: after-convert
  - tag: プレビュー
    title: すべてのグリフにUnicode
    body: >-
      グリフ数から一覧を開きます。フォント名、文字またはコードポイント検索、ブロックフィルター、ズーム。各セルに字形とUnicode — サブセットや書き出し前にセットを確認でき、プレビューを離れる必要はありません。
    visual: glyph-preview
  - tag: 出力
    title: Webフォント、デスクトップ、レポート
    body: >-
      Webフォント生成、WOFF（WOFF2はオンのまま）、CSS（@font-face）、任意で全スタイル共通の1つのCSS、オリジナルのコピー。必要に応じてデスクトップOTFまたはTTF。標準フォルダはパス選択付き。任意でジョブレポート（report.txt）に形式、ヒンティング、cu2qu、fsTypeを記録。
    visual: settings-output
  - tag: CSS
    title: font-family、display、URL
    body: >-
      独自の font-family 名（なければファイルから）、font-display、任意のURLプレフィックス — 適用またはEnterで確定。@font-face のライブプレビューがあり、サブセット時は unicode-range も表示。WebフォントとCSSの生成時に利用できます。
    visual: settings-css
  - tag: サブセット
    title: 必要な文字だけ
    body: >-
      プレビューフォントのUnicodeブロックをリストに、U+0000-007Fのような範囲、または保持する文字を指定。CSSのunicode-rangeは任意。リスト／範囲か文字保持のどちらか一方。空欄は制限なし。フォントがサブセット不可なら確認；fsTypeは変えません。
    visual: settings-subsetting
  - tag: 可変
    title: 必要なときだけインスタンス化
    body: >-
      スタイル選択ありでは、可変フォントのドロップでインスタンス選択が開きます。なしではVFは可変のまま — 形式変更のみ、静的カットなし。名前付きインスタンスのファミリーを作るか、ファイルをそのまま通せます。
    visual: settings-variable
  - tag: プリセット
    title: 名前付きセットを保存
    body: >-
      保存したトグルセットを適用するか新規作成：保存、更新、名前変更、削除。最後の状態も残る — Webフォントのみ、デスクトップOTF、混在を毎回スイッチし直さずに切り替え。
    visual: settings-presets
  - tag: カットを選択
    title: 名前付きインスタンス、ウェイト、軸
    body: >-
      パングラム、サイズ、ライブプレビュー付きのスタイル選択。名前付きインスタンスは個別またはすべて／なし。CSSウェイトとカスタム軸は任意。フッターに書き出すカット数。キャンセルまたは変換で完了します。
    visual: variable-instance
  - tag: Pro
    title: カスタム軸位置
    body: >-
      特殊なケースでは軸を自由に設定し、スタイルを追加してリストを管理します。ライブプレビューはスライダーに追従します。
      多くの場合は Named Instance で十分 — カスタム軸はその上の Pro ステップです。
    visual: variable-custom-axes
---

## 使える形式のフォントが必要なすべての人へ。

変換のためにフォントをアップロードする代わりに、DropGlyphはローカルのまま：形式を選び、ドロップ、完了 — ファミリーCSS付きWebフォント、デスクトップOTF/TTF、可変フォント、旧資産をひとつのウィンドウで。
