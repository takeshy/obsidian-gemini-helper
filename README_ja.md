# Gemini Helper for Obsidian

[![DeepWiki](https://img.shields.io/badge/DeepWiki-takeshy%2Fobsidian--gemini--helper-blue.svg?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTQgMTloMTZhMiAyIDAgMCAwIDItMlY3YTIgMiAwIDAgMC0yLTJINWEyIDIgMCAwIDAtMiAydjEyYTIgMiAwIDAgMSAyLTJ6Ii8+PHBhdGggZD0iTTkgMTV2LTQiLz48cGF0aCBkPSJNMTIgMTV2LTIiLz48cGF0aCBkPSJNMTUgMTV2LTQiLz48L3N2Zz4=)](https://deepwiki.com/takeshy/obsidian-gemini-helper)

**無料・オープンソース**の Obsidian 向け AI アシスタント。Google Gemini を活用した**チャット**、**ワークフロー自動化**、**RAG**を搭載。

> **このプラグインは完全に無料です。** [ai.google.dev](https://ai.google.dev) から Google Gemini API キー（無料または有料）が必要です。

## 主な機能

- **AI チャット** - ストリーミング応答、ファイル添付、Vault 操作、スラッシュコマンド
- **使用量の可視化** - チャットやワークフロー実行ごとの API トークン数と概算コストを表示
- **エージェントスキル** - チャットをスキルで拡張可能。Obsidian 用 Markdown、Canvas、Bases は組み込み済みで、Dashboard Hub は対応する Dashboard スキルを動的に提供
- **外部スキル** - 公式 `takeshy/llm-hub-skills` リポジトリからバージョン管理されたスキルをインストール
- **ワークフロービルダー** - ビジュアルノードエディタと 24 種類のノードでマルチステップタスクを自動化
- **MCP 対応** - ワークフローで MCP ツールを利用し、MCP UI リソースを Obsidian 内で表示
- **RAG** - Vault 全体の知的検索（Retrieval-Augmented Generation）
- **OKF 知識ソース** - Open Knowledge Format バンドルをコンパクトなチャット知識として追加
- **[オントロジー](#オントロジー)** - 単体ノートや OKF バンドルのルールをチャットで使い、保存したテストを端末内で実行
- **AI フォルダアクセス** - AI に Vault 全体を自動で読ませたくない場合に、AI が自動で読めるフォルダを制限
- **暗号化** - チャット履歴とワークフローログを暗号化
- **編集履歴** - AI による変更を差分表示で追跡・復元
- **Dashboard Hub 連携** - 別プラグインの [Dashboard Hub](https://github.com/takeshy/obsidian-dashboard-hub) に Gemini モデル、チャット、Base 生成、テキスト書き換え、ワークフロー実行機能を提供
- **Discussion Hub 連携** - [Discussion Hub](https://github.com/takeshy/obsidian-discussion-hub) が提供する複数モデルの共有ディスカッションで、Gemini Helper に設定したテキストモデルを利用

![チャット画面](docs/images/chat.png)

## API キー

このプラグインには Google Gemini API キーが必要です。以下から選択できます：

| 機能         | 無料 API キー  | 有料 API キー     |
| ------------ | -------------- | ----------------- |
| 基本チャット | ✅             | ✅                |
| Vault 操作   | ✅             | ✅                |
| Web 検索     | ✅             | ✅                |
| RAG          | ✅（制限あり） | ✅                |
| ワークフロー | ✅             | ✅                |
| 画像生成     | ❌             | ✅                |
| モデル       | Helium, Flash, Gemma   | Helium, Neon, Carbon, Flash, Gemma, Image |
| 料金         | **無料**       | 従量課金          |

### 無料 API キーのヒント

- **レート制限**はモデルごとで毎日リセット。別モデルに切り替えて作業を継続。
- **RAG同期**は制限あり。毎日「Sync Vault」を実行（アップロード済みファイルはスキップ）。

---

# AI チャット

AI チャット機能は、Obsidian Vault と統合された Google Gemini との対話型インターフェースを提供します。

![チャットでの画像生成](docs/images/chat_image.png)

## チャットを開く
- リボンの Gemini アイコンをクリック
- コマンド: "Gemini Helper: Open chat"
- トグル: "Gemini Helper: Toggle chat / editor"

## チャット操作
- **Enter** - メッセージ送信
- **Shift+Enter** - 改行
- **停止ボタン** - 生成を停止
- **+ ボタン** - 新規チャット
- **履歴ボタン** - 過去のチャットを読み込み
- **拡大・縮小ボタン** - サイドバーを通常幅と広い閲覧幅で切り替え
- **ノートとして保存ボタン** - 現在の会話を設定した手動保存先に Markdown として保存。同じ保存先で再保存すると、その時点の会話でノートを更新

## 音声入力と読み上げ

**Gemini Live** — チャット上部のマイクから、保存済みのGoogle APIキーでリアルタイム音声会話を開始できます。通常のチャットとは別に Gemini 4 Live または Gemini 3.8 Live と声を選択し、割り込み・ミュート・停止・再開ができます。直近のチャット履歴、Vaultの読み取り・書き込み、選択したGemini File Search設定を個別に使用できます。終了時は文字起こしを同じチャットへ追加し、履歴保存・暗号化設定に従って保存します。音声はGoogleへ直接送信され、音声データ自体は保存しません。API利用料がかかります。speech-popupの導入は不要です。[Live会話の詳細](docs/okf/gemini-helper-help/features/live-conversation.md)。

![Gemini Liveの音声操作と文字起こし](docs/images/live-conversation.png)

**回答の読み上げ** — Vault ツールメニューの「回答を自動で読み上げる」をONにします。ON の間は入力欄の上にチップが出て、✕ でOFFにできます。各回答のバブルにもスピーカーボタンがあり、その回答だけを読み上げたり、途中で止めたりできます。読み上げ速度はチェックボックスのすぐ下でも、設定（設定 → チャット）でも変更できます（0.5倍〜5倍。実際にどこまで速くなるかは音声次第で、Windows の音声はおおむね4倍以上では変わりません）。読み上げがONの間は、Markdown や見出し・箇条書き・コード・URL を避けて短く話すよう、システムプロンプトでモデルに指示します。

**音声入力の自動送信** — 設定の「音声入力を自動送信」をONにすると、貼り付け・入力されたテキストが送信フレーズ（日本語の既定は「送信して」、言語ごとに変更可）で終わったときに送信します。OS の音声入力や Aqua Voice などで使えます。

**音声会話** — [speech-popup](https://github.com/takeshy/speech-popup) をインストールすると、送信ボタンの上にマイクボタンが出ます。押すと常にポップアップを開くだけなので、閉じてしまっても1回押せば戻ります。会話中は:

- 話してポップアップから送ると、そのまま質問として送信されます。speech-popup が貼り付けに `⟦voice-chat⟧` という印を付ける（`show --append`）ので、普通のクリップボード貼り付けは送信されず入力欄に入ります。回答の生成中に届いた場合も入力欄に入るので、文章が消えません。
- 回答は読み上げられ（会話の開始時に読み上げがONになります）、読み上げが終わってから約2.5秒後にポップアップが再表示されます。自分の読み上げをマイクが拾わないための間です。
- 読み上げチップの✕で読み上げだけを切っても会話は続きます（回答のたびにポップアップは開きます）。
- **終了**は、ほかに何も話さずに送信フレーズ（既定は「これで終わります」）を言うだけです。speech-popup はいつもどおり閉じ、チャットは空のターンを「話し終わり」と受け取るので、クリックは要りません。ポップアップで何も話さずに Enter、音声会話チップの✕、新規チャット・別のチャットを開く操作でも終了します。
- 終了してもポップアップは開いたままです。そのあとに貼り付けられた文章は、印だけを外して入力欄に入り、送信されません。長い文章を何回かに分けて口述し、最後に自分で送るときはこれを使います。
- Obsidian の PATH でアプリが見つからない場合は、設定 → チャット → 「speech-popupコマンド」にフルパスを入れてください。失敗時はコマンドとエラー内容が通知に出ます。
- Flatpak 版 Obsidian では、最初に一度 `flatpak override --user --talk-name=org.freedesktop.Flatpak md.obsidian.Obsidian` でホストへのポータルを許可し、上のコマンド欄にホスト側のフルパス（例: `/home/you/.local/bin/speech-popup`）を入れてください。コマンドは `flatpak-spawn --host` 経由で実行します。Snap 版には同等の仕組みが無いので、AppImage 版か Flatpak 版を使ってください。

[音声会話のデモを YouTube で見る](https://www.youtube.com/watch?v=w8uyateB-0s)

## ライブ音声会話

Google API キーを保存します。**チャット上部のマイクボタン** から **「通話設定」** を開くと、Live 用のモデル・声・マイク・音声出力先を選べます。

### 音声でチャットのスキルを実行する

1. **「通話設定」** を開く前に、チャットで使いたいスキルを選びます。
2. **「チャットの設定を引き継ぐ」** をオンにします。チャットモデル、Vault 権限、自動承認の対象、スキルを確認します。MCP サーバーや検索も有効にしていれば、一覧に表示されます。
3. **「会話を開始」** を押して、実行したいワークフローを伝えます。下の例では「kobun スキルのワークフローを実行して」と話しかけます。

<img src="docs/images/gemini_live.png" width="600" alt="Gemini Live でチャット設定を引き継ぎ、自動承認の対象に work/、スキルに kobun を指定した例">

この例では、`gemini-4-live` が音声での会話を担当し、選択中のチャットモデルがチャットのツールと承認設定を使って `kobun` のワークフローを実行します。自動承認の対象は `work/` です。両モデルは直近の履歴を共有し、チャットは結果をテキストで Live に返します。両モデルで料金が発生する場合があります。

**「ワークフローの進捗を表示」** は、Live の通話を新しく開くたびにオフになります。オンにすると、スキルが実行するワークフローの進捗画面が開きます。オフでも必要な入力や承認は求められ、実行履歴は保存されます。

### Live 用に個別に設定する

**「チャットの設定を引き継ぐ」** をオフにすると、チャットの文脈、Vault の参照・書き込み、File Search（RAG）、Web 検索を個別に設定できます。**「チャットの文脈を使う」** で共有されるのは直近のメッセージだけです。スキルや MCP サーバーを使う場合は **「チャットの設定を引き継ぐ」** をオンにします。

Web 検索は初期状態ではオフです。Google 検索・Tavily・Brave Search から選択でき、Tavily と Brave は設定 → Web 検索に登録したキーを使います。Google 検索を選ぶと、文字起こしと検索候補は通話中だけ表示されます。

**「Vault書き込み」** をオンにすると、自動承認と対象のファイル・フォルダを変更できます。変更はチャットにも反映されます。Vault の許可フォルダ内で自動承認の対象外に書き込む場合は、チャットと同じ差分画面で適用・修正依頼・キャンセルを選べます。

### 通話中の操作

**「会話を開始」** を押すと設定画面が閉じ、チャットのサイドバーに文字起こしが順次表示されます。メッセージの下でミュート・停止・終了を操作できます。停止中は **「通話設定」** でデバイス・モデル・声・ツールを変更して再開できます。

**Gemini 4 Live** は既定の高速モードと、低・中・高の推論レベルを選べます。

ノートの編集、サイドバーの非表示、ワークフロータブへの切り替え中も通話を維持し、Obsidianのステータスバーから復帰・停止できます。通話終了後は下書きを保った入力欄に戻り、そのままテキストで続きを話せます。履歴の途中保存・最終保存は暗号化・自動保存設定とGoogle Web検索による保存制限に従います。別のチャットを開始・読み込みする場合は先に通話を終了してください。speech-popupは不要です。API利用料がかかり、応答音声はAIが生成します。

## スラッシュコマンド

`/` で呼び出せる再利用可能なプロンプトテンプレート：

- `{selection}`（選択テキスト）と `{content}`（アクティブノート）を含むテンプレート定義
- コマンドごとにモデルと検索設定を指定可能
- `/` を入力すると利用可能なコマンドを表示

**デフォルト:** `/infographic` - コンテンツを HTML インフォグラフィックに変換

![インフォグラフィック例](docs/images/chat_infographic.png)

## @ メンション

`@` を入力してファイルや変数を参照：

- `{selection}` - 選択テキスト
- `{content}` - アクティブノートの内容
- Vault ノートと PDF - 候補から選んで `[[Vault 内の相対パス]]` として挿入

ノートの本文を選択して空のチャット入力欄に移ると、`{selection}` が自動で入ります。続けて依頼を書くか、選択範囲を送らない場合は `{selection}` を削除してください。色の付いた `{selection}` にポインターを置くと、選択本文の先頭48文字までを確認できます。

> [!NOTE]
> **`{selection}` と `{content}` の動作について：** Markdown View から Chat View にフォーカスが移動すると、通常は選択が解除されます。これを防ぐため、ビュー切替時に選択内容を変数に保持し、Markdown View 上の選択箇所を背景色でハイライト表示します。`{selection}` は選択テキストがある場合のみ @ の候補に表示されます。
>
> `{selection}` と `{content}` はどちらも入力エリアでは**意図的に展開されません**。チャット入力欄は狭いため、長いテキストを展開すると入力が困難になるためです。実際にメッセージを送信する際に展開され、送信済みメッセージを確認すると展開後の内容が表示されます。

> [!NOTE]
> `@` でファイルを選ぶと、入力欄にウィキリンクが挿入されます。送信後のチャットでも、空白入りパスや複数ファイルを含む参照は原文のまま表示します。モデルへのリクエストだけに各参照の種別とバイト数を付け、本文や読み取り指示は表示するメッセージへ追加しません。`[[Note]]`、`[[folder/Note.md]]`、`@folder/Note.md`（Vault 内の完全な相対パス）の手入力にも対応します。送信時に参照を完全なパスへ解決し、本文を読まずに Vault のメタデータからファイル種別とバイト数も渡します。Vault ツールが有効なら、モデルに `read_note` で本文を読むよう指示するため、ツール呼び出し対応モデルが必要です。全文を自動展開しないのは、大きなファイルによる著しいトークン消費を防ぎ、長い本文でチャット履歴が埋まって読みにくくなることを避けるためです。テキストは行範囲（`startLine` / `endLine`）、PDF はページ範囲（`startPage` / `endPage`）を指定して部分的に読めます。Vault ツールが無効な場合や、画像生成モデルを選択した場合は、代わりに本文を直接含めます。Vault ツールの許可フォルダ外への明示的な参照も本文を含めます。参照は添付チップとしては表示されません。Vault ツールの設定にかかわらず本文を直接渡したい場合は、添付ボタンを使ってください。

`read_note` はテキストの行範囲を `startLine` / `endLine` で指定できます。行番号は 1 始まりで両端を含みます。例：`{"fileName":"Notes/Large Note.md","startLine":100,"endLine":150}`。結果には取得範囲と総行数を含むため、必要に応じて続きを取得できます。`startLine` の省略時は先頭、`endLine` の省略時は末尾まで読み、両方省略すると設定したノート文字数上限の範囲で全文を返します。PDF は `startPage` / `endPage` を使い、行範囲とページ範囲は混在できません。

## ファイル添付

ファイルを直接添付：画像（PNG, JPEG, GIF, WebP）、PDF、テキストファイル、音声（MP3, WAV, FLAC, AAC, Opus, OGG）、動画（MP4, WebM, MOV, AVI, MKV）

Gemini は会話 ID を使って、以前に添付した PDF や画像についての質問を続けられます。プラグインが履歴を再送するときは、指定した件数に含まれるメッセージの添付も送ります。

**再送する過去メッセージ数 (0〜99)** は、手元の履歴を送るときに含める過去のメッセージ数です。**0** のときは前回の会話 ID を送らず、今回のメッセージとその添付だけを Gemini に渡します。**1〜99** のときは、直近のアシスタント応答に会話 ID があれば、会話が指定件数を超えていてもその ID で続きを送ります。メッセージごとにツール・スキルを自動選択した場合や、Google 検索の利用を許可してチャットの自動保存が無効になった場合も、会話 ID を引き継ぎます。

## Function Calling（Vault 操作）

AI が Vault を直接操作するツール：

| ツール                 | 説明                                         |
| ---------------------- | -------------------------------------------- |
| `read_note`            | ノート内容を読み取り                         |
| `create_note`          | 新規ノート作成                               |
| `propose_edit`         | 確認ダイアログ付き編集                       |
| `propose_delete`       | 確認ダイアログ付き削除                       |
| `bulk_propose_edit`    | 複数ファイルの一括編集（選択ダイアログ付き） |
| `bulk_propose_delete`  | 複数ファイルの一括削除（選択ダイアログ付き） |
| `search_notes`         | 名前またはコンテンツで Vault を検索          |
| `list_notes`           | フォルダ内ノート一覧                         |
| `rename_note`          | リネーム/移動                                |
| `create_folder`        | 新規フォルダ作成                             |
| `list_folders`         | Vault 内フォルダ一覧                         |
| `get_active_note_info` | アクティブノートの情報取得                   |
| `get_rag_sync_status`  | RAG 同期状態を確認                           |
| `bulk_propose_rename`  | 選択ダイアログ付き一括リネーム               |

### Vault ツールモード

チャット入力欄の横にあるデータベースアイコンから、AI が使える Vault ツールを選べます。

| モード              | 説明                   | 使用可能なツール                  |
| ------------------- | ---------------------- | --------------------------------- |
| **Vault: 全て**     | Vault への完全アクセス | すべてのツール                    |
| **Vault: 検索なし** | 検索ツールを除外       | `search_notes`、`list_notes` 以外 |
| **Vault: 読み取り専用** | ノートやフォルダの変更を防ぐ | 検索・読み取り |
| **Vault: オフ**     | Vault アクセスなし     | なし                              |

同じメニューで **ノートの作成・編集を自動承認** をオンにすると、チャットで書き込み確認を省略できます。初期の対象 **Any** は、Vault ツールで許可された場所すべてです。ファイルを選ぶとその1件、フォルダを選ぶとサブフォルダまでが対象になります。対象は入力欄に表示され、次のチャットにも引き継がれます。削除・移動・名前変更は個別に確認します。

AI の編集中も今のノートを表示したままにするには、Vault ツールメニューの **適用後にファイルを開く** をオフにします。編集確認ダイアログにも同じ設定が反映されます。初期値はオンです。

<img src="docs/images/vault.png" width="492" alt="チャットの Vault メニューに表示されるアクセスモードと自動ツール選択">

**各モードの使い分け：**

- **Vault: 全て** - 通常使用のデフォルトモード。AI は Vault の読み書き・検索が可能です。
- **Vault: 検索なし** - RAG のみで検索したい場合や、対象ファイルが事前にわかっている場合に使用。Vault 検索を省略することでトークンを節約し、レスポンスも速くなります。
- **Vault: オフ** - Vault へのアクセスが不要な場合に使用。

> **Note:** RAG と Web 検索はどちらかを選択します。いずれも Vault ツールや MCP と併用できます。

### Web 検索

**設定 → Web検索** で **Gemini Google Search／Tavily／Brave Search／無効** を選択します。初期値は **Gemini Google Search** です。既存の外部検索の選択や明示的な無効設定は維持します。選択したサービスの設定だけを表示します。Tavily／Brave SearchのAPIキー、外部検索サービスの選択、残量表示は切り替えても保持します。

**設定 → Chat → メッセージごとにツールとスキルを選ぶ** を有効にすると、テキストの回答前に Gemini Decision 2 が、手動で選んだスキル・MCPサーバー・OKFを毎ターン含め、メッセージに応じて未選択のスキル・登録済みMCPサーバー・OKFや、JavaScript実行・ワークフロー仕様取得をそのターンだけ追加します。未選択のOKFは索引だけを判定サービスに送ります。判定サービス設定済みなら、Vaultツールメニューの **自動ツール選択** でも切り替えられます。Web検索・Vaultツール・RAG検索には、毎ターン、チャットで指定した設定が適用されます。Helium・Neon・Carbonは内蔵Google検索に対応しています。メッセージごとの判定がONの場合、Google検索を有効にして最初に送信するときに、その会話を手動保存に切り替えるか確認します。メッセージごとの判定は初期状態でOFFです。判定サービスが利用できない場合はチャットで有効にした選択を使います。

メッセージごとの判定がOFFの場合、ChatでGoogle検索を有効にする際に確認を表示します。承認すると、実際に検索が実行されたかに関係なく、その会話全体の自動保存を停止します。検索をオフにしたりプロバイダーを変更したりしても再開しません。上部の注意書きを表示し続け、ヘッダーの **会話を保存** ボタンを押したときだけ会話全体を保存します。手動保存した会話を開き直しても制限を維持し、Search Suggestionsや生の検索メタデータは保存しません。手動保存先は **設定 → Chat → チャットの手動保存先** に従い、空欄なら Vault 直下に保存します。既存の自動保存履歴はそのまま残し、手動保存で上書きしません。新規会話では保存制限を初期状態に戻します。

GoogleのSearch Suggestionsは、APIが返すHTMLを変更せずサンドボックス内で表示します。GenerateContentとInteractionsの両経路に対応し、必要な表示データがない検索回答は表示しません。Google検索は承認済みのChat画面に限定し、Workflow／Dashboardなどのテキストのみの連携には外部検索を使用します。

外部検索では選択したTavily／Brave Searchをfunction callingで使い、通常の自動保存を継続します。Tavilyはbasic検索、両サービスとも最大5件を取得します。外部検索での画像参考情報の取得にはテキストモデルを使い、検索は最大3回、追加トークンも使用量に含めます。

Web検索の設定では、選択した外部サービスのAPIキー欄の下に使用量を表示します。Tavilyは **残りクレジットを表示** ボタンを押したときだけ取得し、プラン・APIキー・従量課金枠を分けて表示します。Braveは実際の検索時に取得した残り回数と取得日時を表示し、確認用の追加検索は実行しません。取得情報はAPIキーごとにメモリに保持し、プラグイン再読み込みで消去します。Braveの値はリクエスト枠であり、金額としての残高ではありません。

#### 無料枠と検索コスト

外部検索サービスには月ごとの無料枠があります（2026年10月26日確認）。

| サービス | 月ごとの無料枠 | 補足 |
| --- | --- | --- |
| [Tavily](https://docs.tavily.com/documentation/api-credits) | **1,000クレジット** | クレジットカード不要。本プラグインのbasic検索は1リクエストにつき1クレジットのため、basic検索だけなら1,000回分です。 |
| [Brave Search](https://brave.com/search/api/) | Searchプランで **5米ドル分**（現行料金で **検索1,000回分**） | クレジットカード登録が必要です。無料枠と支出設定は [Braveの料金FAQ](https://api-dashboard.search.brave.com/documentation/resources/help-feedback) を参照してください。 |

**開発者の利用では、GeminiのWeb検索を有効にした1回の質問で20円以上かかったケースがありました。** 費用はモデル・検索回数・トークン使用量・為替によって変わります。

詳細とリリース前の確認事項は [Web検索とチャット保存](docs/web-search-storage.md) を参照してください。

#### Google検索の規約と保存について

Google Search Groundingには、通常のGeminiの応答とは別の利用条件があります。[Gemini API追加利用規約の「Grounding with Google Search」](https://ai.google.dev/gemini-api/terms#grounding-with-google-search) には、次の要件が定められています（2026年10月26日確認）。

- 検索に基づく回答には、対応する **Search Suggestions** を併せて表示します。回答・検索候補の改変やリンク先へのアクセスを妨げる表示などが制限されており、独自の出典表示だけでは代替できません。
- コピー・保存は制限されています。利用者がチャット履歴を閲覧する目的など、規定された用途では回答テキストを **最大2年間** 保存できる例外がありますが、PKM用途での無期限保存や再利用が一律に許可されるわけではありません。
- 利用者が表示済みの**個別回答**を保存できる例外もありますが、自動収集・データベース化などは制限されています。
- Google側では、検索に使用したプロンプト・提供したコンテキスト・出力を、デバッグやテストを含むGrounding関連の目的で **30日間** 保持します。これはローカルノートの保存期間とは別です。

本プラグインはこれらを踏まえ、承認後の自動保存を停止し、明示的な手動保存を必要とします。2年後にノートを自動削除する機能はありません。検索回答を保存・再利用する際は最新の規約をご確認ください。APIと表示の詳細は [GoogleのGroundingドキュメント](https://ai.google.dev/gemini-api/docs/google-search) を参照してください。

### AI フォルダアクセス

**設定 → ワークスペース → AI が自動アクセスできるフォルダ** で、AI が自動で読めるフォルダを任意に選択できます。明示的にファイルを添付または参照しない限り AI に読ませたくないディレクトリがある場合に使用します。

- 空欄のままにすると、自動 Vault 操作で Vault 全体へのアクセスを許可します
- `Public` や `Shared/Docs` のような Vault 相対フォルダをカンマ区切りで入力します
- ルートフォルダアクセスは `/`、`.`、空パスでは指定しません。空欄はフォルダ制限なしを意味し、Vault 全体を許可します
- `.` と `..` のパスセグメントは拒否されます
- この設定は Chat と AI コマンドワークフローの自動 Vault 操作を制限します。RAG 検索、手動ファイル添付、MCP ツール、スクリプト、直接のワークフロー note ノードは制限しません
- AI に絶対に読ませたくないファイルには、フォルダ範囲だけに頼らず暗号化を使用してください

## 安全な編集

AI が `propose_edit` を使用時：

1. 確認ダイアログで変更内容をプレビュー
2. **適用** をクリックでファイルに書き込み
3. **破棄** をクリックでファイルを変更せずキャンセル

> 確認するまでファイルは変更されません。

## 編集履歴

ノートへの変更を追跡・復元：

- **自動追跡** - すべての AI 編集（チャット、ワークフロー）と手動変更を記録
- **ファイルメニューからアクセス** - Markdown ファイルを右クリック：
  - **スナップショット** - 現在の状態をスナップショットとして保存
  - **履歴** - 編集履歴モーダルを開く

- **コマンドパレット** - "Show edit history" コマンドからもアクセス可能
- **差分表示** - 追加・削除を色分けして変更箇所を正確に表示
- **復元** - ワンクリックで以前のバージョンに戻す
- **コピー** - 履歴バージョンを新しいファイルとして保存（デフォルト名: `{filename}_{datetime}.md`）
- **リサイズ可能なモーダル** - ドラッグで移動、角からリサイズ

**差分の表示形式：**

- `+` 行は古いバージョンに存在していた内容
- `-` 行は新しいバージョンで追加された内容

**仕組み：**

編集履歴はスナップショットベースのアプローチを使用：

1. **スナップショット作成** - ファイルが初めて開かれるか AI によって変更されると、その内容のスナップショットが保存される
2. **差分記録** - ファイルが変更されると、新しい内容とスナップショットの差分が履歴エントリとして記録される
3. **スナップショット更新** - 各変更後、スナップショットは新しい内容に更新される
4. **復元** - 以前のバージョンに復元するには、スナップショットから差分を逆順に適用

**履歴が記録されるタイミング：**

- AI チャット編集（`propose_edit` ツール）
- ワークフローのノート変更（`note` ノード）
- コマンドによる手動保存
- ファイルを開いた時にスナップショットと異なる場合の自動検出

**保存場所：** 編集履歴はメモリ上に保存され、Obsidian の再起動時にクリアされます。永続的なバージョン管理は Obsidian 組み込みのファイル復元機能でカバーされます。

![編集履歴モーダル](docs/images/edit_history.png)

## RAG

Vault の知的検索（Retrieval-Augmented Generation）：

- **対応ファイル** - Markdown、HTML（`html`、`htm`）、プレーンテキスト（`txt`）、PDF、Office文書（Doc、Docx、XLS、XLSX、PPTX）
- **Internal モード** - Vault ファイルを Google File Search に同期
- **External モード** - 既存のストア ID を使用
- **差分同期** - 変更ファイルのみアップロード
- **対象フォルダ** - インデックスするフォルダを指定
- **除外パターン** - 正規表現でファイルを除外

![RAG設定](docs/images/setting_rag.png)

## MCPサーバー

MCP（Model Context Protocol）サーバーは、Vault操作以外のAI機能を拡張する追加ツールを提供します。

**セットアップ：**

1. プラグイン設定 → **MCPサーバー**セクションを開く
2. **サーバーを追加**をクリック
3. サーバー名とURLを入力
4. 認証用のオプションヘッダー（JSON形式）を設定
5. **接続テスト**をクリックして接続を確認し、利用可能なツールを取得
6. サーバー設定を保存

> **注意：** 保存前に接続テストが必須です。これによりサーバーへの接続が確認され、利用可能なツールが表示されます。

![MCPサーバー設定](docs/images/setting_mcp.png)

**MCPツールの使用方法：**

- **チャットで：** きらめきアイコンの行の **＋** から、スキルとMCPサーバーを選べます。**すべて・スキル・MCP** で表示を絞り込んでも、有効にした項目は保持されます。MCPツールから届いた画像はチャットにすぐ表示され、保存したチャットを開き直しても確認できます。画像対応モデルでは、チャットで呼び出したMCPツールが返す画像を、そのままの質問で解析できます。
- **ワークフローで：** HTTPの `mcp` ノードに `saveImageTo: photo`、次の `command` ノードに `attachments: photo` を指定すると、返された画像を画像対応モデルに渡せます。テキストは `saveTo` で受け取れます。 PDFや音声などをVaultに保存するには、`mcp` ノードに `saveFileTo: files`、次の `file-save` ノードに `source: files` と `path: Exports/` を指定します。リソースリンクは同じMCPサーバーから取得します。AIモデルの呼び出しはありません。

<img src="docs/images/mcp_skills.png" width="498" alt="検索欄と「すべて・スキル・MCP」の絞り込みがある選択画面">

**ツールヒント：** 接続テスト成功後、利用可能なツール名が保存され、設定画面とチャットUIの両方に表示されます。

### MCP Apps（インタラクティブUI）

一部のMCPツールは、ツール結果を視覚的に操作できるインタラクティブUIを返します。この機能は[MCP Apps仕様](https://github.com/anthropics/anthropic-cookbook/tree/main/misc/mcp_apps)に基づいています。

**仕組み：**

- MCPツールがレスポンスメタデータで`ui://`リソースURIを返すと、プラグインはHTMLコンテンツを取得してレンダリングします
- UIはセキュリティのためサンドボックス化されたiframe内で表示されます（`sandbox="allow-scripts allow-forms"`）
- インタラクティブアプリはJSON-RPCブリッジを通じて追加のMCPツールを呼び出したり、コンテキストを更新できます

**チャットでの表示：**
- MCP Appsはアシスタントメッセージ内にインラインで表示され、展開/折りたたみボタンがあります
- ⊕をクリックでフルスクリーン展開、⊖で折りたたみ

**ワークフローでの表示：**
- MCP Appsはワークフロー実行中にモーダルダイアログで表示されます
- ワークフローはユーザー操作を待機し、モーダルが閉じられると続行します

> **セキュリティ：** すべてのMCP Appコンテンツは制限された権限でサンドボックス化されたiframe内で実行されます。iframeは親ページのDOM、Cookie、ローカルストレージにアクセスできません。`allow-scripts`と`allow-forms`のみが有効です。

## エージェントスキル

カスタム指示、参考資料、実行可能なワークフローでAIの機能を拡張します。スキルは[OpenAI Codex](https://github.com/openai/codex)の`.codex/skills/`など、業界標準のエージェントスキルパターンに従います。

- **ビルトインスキル** - Obsidian固有の知識（Markdown、Canvas、Bases）が最初から組み込み済み。[kepano/obsidian-skills](https://github.com/kepano/obsidian-skills)に基づく
- **カスタム指示** - `SKILL.md`ファイルでドメイン固有の動作を定義
- **参考資料** - `references/`にスタイルガイド、テンプレート、チェックリストを含める
- **ワークフロー統合** - スキルがワークフローをFunction Callingツールとして公開可能
- **外部スキル** - 公式 `takeshy/llm-hub-skills` リポジトリから互換性のあるスキルをインストール
- **スラッシュコマンド** - `/folder-name` と入力してスキルを即座に実行・送信
- **選択的有効化** - 会話ごとにアクティブなスキルを選択
- **コンテキストに応じたスキルの案内** - Markdown、Dashboard、Canvas、Base のいずれかのファイルが開いているとき、空のチャット画面で編集に使えるスキルを案内します（自動では有効になりません）。Dashboard スキルは Dashboard Hub が有効な場合に利用できます
- **スキルチップをクリックで開く** - 入力エリアやアシスタントメッセージに表示されるアクティブなスキルチップをクリックすると、対応する `SKILL.md` が開きます（ビルトインスキルは静的ラベル表示）
- **ワークフローエラーからの復旧** - チャット中にスキルワークフローが失敗した場合、失敗したツール呼び出しに **ワークフローを開く** ボタンが表示されます。クリックするとファイルが開き、Gemini ビューが Workflow / skill タブに切り替わるので、そのまま編集・再実行できます

スキルの作成もワークフローと同じ方法で — **+ New (AI)** を選択し、**「エージェントスキルとして作成」** にチェックを入れて説明を記述するだけ。AI が `SKILL.md` の指示とワークフローの両方を生成します。既存のスキルを編集するには、`SKILL.md` を開いて Workflow / skill タブの **AIでスキルを変更** をクリック。AI が指示本文と参照先ワークフローを一括で更新します。

![外部スキル設定](docs/images/external_skill.png)

外部スキルは公式リポジトリからインポートされ、Vault の `skills/` フォルダにコピーされます。設定パネルにはインストール可能なスキル、インストール済みバージョン、スキルごとの更新チェックが表示されます。インポートされたスキルは、Vault で作成したスキルと同じセレクタ、スラッシュコマンド、参照、ワークフロー実行を使用します。

> **セットアップ手順と例については、Gemini Helper のチャットに尋ねてください。組み込みの OKF ナレッジソースに最新のエージェントスキルリファレンスが含まれています。**

## OKF 知識ソース

Gemini Helper は Open Knowledge Format (OKF) バンドルをチャット知識として読み込めます。**設定 → 知識ソース** で **OKF** を有効にし、`Knowledge` や `.Knowledge` などの Vault 相対ディレクトリを指定します。

![OKF 設定](docs/images/okf.png)

OKF は厳選されたドメインコンテキスト（概念、指標、データセット、用語集、プレイブックなど）に最適です。コンパクトなプロンプトコンテキストとして注入されます。一方、スキルは再利用可能な動作、参照、実行可能なワークフローのための場所です。

Gemini Helper には、自身の機能に関する組み込みの OKF バンドルも同梱されています。チャットはこの組み込み知識を使って、プラグインのセットアップ、チャットツール、スキル、ワークフロー、RAG、OKF、MCP、ダッシュボード、セキュリティ、トラブルシューティングに関する質問に、別途 OKF ディレクトリを用意しなくても答えられます。

![OKF サンプル](docs/images/okf_sample.png)

> **OKF の構造と制限については、Gemini Helper のチャットに尋ねるか、英語版の OKF バンドル（[`docs/okf/gemini-helper-help/`](docs/okf/gemini-helper-help/index.md)）を参照してください。**

## オントロジー

オントロジーは、判定したい概念とその条件、概念同士の関係を定義します。[会員割引のサンプル](docs/examples/member-discount-ja.md)では、商品合計が3,000円以上で、購入者の会員資格が有効かつ累計購入回数が5回以上の場合に割引が適用されます。

**AI を使わずに試す**

1. リンク先から Markdown の原文をダウンロードします。冒頭の `type: Ontology` を残したまま Vault に保存してください。ノート自体が定義ファイルなので、OKF の設定は不要です。
2. チャットの「知識」の横にある **＋** から「オントロジー」を開き、「サンプル 04 会員割引」を選びます。複数のノートを同時に選べます。
3. 入力欄の下に表示されたノート名を押すと、関係図が開きます。図はノートの JSON-LD（`jsonld` ブロック）に記述した OWL のルールから生成されます。「コメントを編集」で全体と各概念に補足（`rdfs:comment`）を付けられます。補足は判定に影響しません。

<img src="docs/images/ontology-graph-ja.png" alt="優待会員の条件と、購入者が優待会員であることを求める注文側の条件を示した関係図" width="544">

テストデータ（`individuals`）と期待結果（`expected`）は同じノートの `json` ブロックから自動で読み込まれます。**「ローカルで判定」** を押すと、実際の結果と期待結果を照合できます。サンプルでは5件すべてが一致します。`orderB` は金額が足りず「非該当」、`orderC` は購入者の購入回数が不明なので「情報不足」です。

<img src="docs/images/ontology-tests-ja.png" alt="期待結果と実際の結果を並べた表。該当、非該当、情報不足の全5件が一致" width="544">

「判定の詳細と根拠」を開き、`ren` の「優待会員」を展開します。会員資格は有効ですが、累計購入回数が記録されていません。「不足している情報」で、判定に必要な条件を確認できます。

<img src="docs/images/ontology-reason-ja.png" alt="ren の累計購入回数が不明なため、優待会員かどうかを判定できない理由と出典" width="544">

「テストデータ（JSON）」で `orderB` の `total` を `2999` から `3000` に変えて再判定すると、`orderB` だけが「該当」に変わり、期待結果と一致しなくなります。入力欄の変更はノートに書き込まれません。「初期値に戻す」で保存時の値に戻せます。

**チャットで使う・作る**

ツール呼び出しに対応した Gemini のテキストモデルを使います。サンプルを選んだまま「会員資格が有効で購入回数が5回の Aki さんが4,500円分を注文しました。会員割引の対象ですか？」と質問できます。

- **単体ノート** — 「知識」横の **＋** →「オントロジーを作成」→「AI で下書き」で `ontology` スキルが有効になります。ルールを入力して送信し、検証結果の「確認して保存」から「保存してチャットで使用」を選びます。
- **OKF バンドル** — 「知識」横の **＋** →「OKF」で対象のバンドルを選び、`okf-ontology` スキルを有効にします。バンドルの資料から出典付きで定義を作るよう依頼し、検証済みのノートをバンドルの `index.md` と同じフォルダに `ontology.md` として保存します。

どちらのスキルも、境界値のテストと期待結果を含めるよう AI に指示します。テストは任意なので、保存前に定義とテストの両方があるか確認してください。単体ノートを作るときは、次のように依頼できます。

> 商品合計が5,000円以上なら送料無料です。オントロジーを作成し、4,999円、5,000円、金額不明のテストを入れてください。期待結果は順に「非該当」「該当」「情報不足」です。

ルール図の見方・コメント編集・ローカルテスト・チャット連携の詳しい手順は、[オントロジーの使い方ガイド](https://takeshy.github.io/obsidian-llm-hub-common/#/ja/guides/ontology)も参照してください。

---

# ワークフロービルダー

Markdown ファイル内で自動化ワークフローを構築。**プログラミング知識は不要**です。やりたいことを自然言語で説明するだけで、AI がワークフローを作成します。

![ビジュアルワークフローエディタ](docs/images/visual_workflow.png)

## ワークフローの実行

**サイドバーから：**
1. サイドバーで **Workflow / skill** タブを開く
2. `workflow` コードブロックを含むファイルを開く
3. ドロップダウンからワークフローを選択（または **Browse all workflows** で Vault 内の全ワークフローを検索）
4. **Run** をクリックして実行
5. **History** をクリックして過去の実行を確認

**コマンドパレットから（Run Workflow）：**

「Gemini Helper: Run Workflow」コマンドを使用すると、どこからでもワークフローを閲覧・実行できます：

1. コマンドパレットを開いて "Run Workflow" を検索
2. ワークフローコードブロックを含むすべての Vault ファイルを閲覧（`workflows/` フォルダ内のファイルが優先表示）
3. ワークフローの内容と AI 生成履歴をプレビュー
4. ワークフローを選択して **Run** をクリックして実行

![ワークフロー実行モーダル](docs/images/workflow_list.png)

ワークフローファイルに移動せずに素早くワークフローを実行できるので便利です。

![ワークフロー履歴](docs/images/workflow_history.png)

## AI判定による分岐

判定方式は **Boolean／Noul（確率）／Score（採点）／Choice（選択）／複数質問** に対応します。Score・Noulは生の数値を保存し閾値で分岐、Choiceは選択肢ごとのノードへ分岐します。複数質問は1回のAPI呼び出しでまとめて判定し、JSONの結果を `{{result.urgency}}` などで後続の条件から参照できます。詳細と例は[ノードのヘルプ](docs/okf/gemini-helper-help/features/workflow-nodes.md#decision-branching)を参照してください。

`decision` ノードの `prompt` に判定指示、`input` に対象データを指定すると、結果に応じて `trueNext`／`falseNext` に分岐します。`{{変数}}` を展開でき、Booleanの `saveTo` には `"true"`／`"false"` が保存されます。Gemini APIキーが登録済みなら、チャットで使うモデルに関係なく `gemini-decision-2` 固定で利用できます。APIエラー・不正な応答・キャンセル時は分岐せず停止します。判定はクラウドAPIを利用します。

Decision 1 を指定した既存のワークフローも、自動的に Decision 2 で実行します。設定済みの閾値は変わりません。モデルの変更で判定確率が変わることがあるため、閾値付近の入力で意図した分岐になるか確認してください。

```hub-workflow
name: Decision routing
nodes:
  - id: input
    type: variable
    name: text
  - id: judge
    type: decision
    prompt: "Does this message request urgent action?"
    input: "{{text}}"
    saveTo: isUrgent
    trueNext: urgent
    falseNext: normal
  - id: urgent
    type: dialog
    message: "Urgent request"
    next: end
  - id: normal
    type: dialog
    message: "Normal request"
    next: end
```

## AI によるワークフロー & スキル作成

**YAML 構文やノードタイプを学ぶ必要はありません。** やりたいことを自然言語で説明するだけ：

1. Gemini サイドバーの **Workflow / skill** タブを開く
2. ドロップダウンから **+ New (AI)** を選択
3. やりたいことを記述：_「選択したノートを要約して summaries フォルダに保存するワークフローを作成して」_
4. ワークフローではなくエージェントスキルを作成したい場合は **「エージェントスキルとして作成」** にチェック
5. モデルを選択して **Generate** をクリック
6. AI がまず平易な言葉の **プラン** を出力します。確認して **OK** で続行、**再計画** でフィードバックを与えてやり直し、**Cancel** で中止
7. 生成後、AI が結果を **レビュー** します。問題が見つかった場合は **OK**（確認ダイアログ付き）、**再修正**（レビューフィードバックで再生成）、**Cancel** から選択。問題なしの場合は自動で続行
8. 最終プレビューを承認するとワークフローが保存されます

> **ヒント：** 既にワークフローがあるファイルでドロップダウンから **+ New (AI)** を使用すると、出力先パスがカレントファイルにデフォルト設定されます。生成されたワークフローはそのファイルに追記されます。

**任意のファイルからワークフローを作成：**

ワークフローコードブロックがないファイルで Workflow / skill タブを開くと、**「Create workflow with AI」** ボタンが表示されます。クリックして新規ワークフローを生成（デフォルト出力先：`workflows/{{name}}.md`）。

**@ ファイル参照：**

説明フィールドで `@` を入力するとファイルを参照できます：
- `@{selection}` - 現在のエディタ選択範囲
- `@{content}` - アクティブなノートの内容
- `@path/to/file.md` - Vault 内の任意のファイル

Generate をクリックすると、ファイルの内容が AI リクエストに直接埋め込まれます。YAML フロントマターは自動的に除去されます。

> **ヒント：** Vault 内の既存のワークフロー例やテンプレートを基にワークフローを作成する際に便利です。

**ファイル添付：**

添付ボタンをクリックして、ワークフロー生成リクエストにファイル（画像、PDF、テキストファイル）を添付できます。AI に視覚的なコンテキストや例を提供する際に便利です。

**外部 LLM の利用（プロンプトコピー / レスポンス貼り付け）：**

任意の外部 LLM（Claude、GPT など）を使用してワークフローを生成できます：

1. 通常通りワークフロー名と説明を入力
2. **Copy Prompt** をクリック - プロンプト全体がクリップボードにコピーされます
3. お好みの LLM にプロンプトを貼り付け
4. LLM のレスポンスをコピー
5. 表示された **Paste Response** テキストエリアに貼り付け
6. **Apply** をクリックしてワークフローを作成

貼り付けるレスポンスは、生の YAML でも `` ```workflow `` コードブロックを含む完全な Markdown ドキュメントでも構いません。Markdown レスポンスはそのまま保存され、LLM が含めたドキュメントも保持されます。

![AI でワークフロー作成](docs/images/create_workflow_with_ai.png)

**モーダル操作：**

AI ワークフローモーダルはドラッグ＆ドロップでの位置調整と角からのリサイズをサポートし、快適な編集体験を提供します。

**リクエスト履歴：**

AI で生成したワークフローは、コードブロックの上に履歴エントリが保存されます：
- タイムスタンプとアクション（作成/修正）
- リクエストの内容
- 参照したファイルの内容（折りたたみセクション内）
**既存ワークフローの修正も同様に：**
1. 任意のワークフローを読み込み
2. **AI Modify** ボタン（スパークルアイコン）をクリック
3. 変更内容を記述：_「要約を日本語に翻訳するステップを追加して」_
4. 作成時と同じ plan → generate → review フローが実行されます。レビュー結果に対して **再修正** を何度でも押せ、押すたびに新しい生成パスと新しいレビューが走るので、最終的に表示されるレビューは常に確定する YAML と一致します
5. 変更前後の diff を確認
6. **Apply Changes** をクリックして更新

**AI でスキルを変更：**

アクティブファイルが `SKILL.md` の場合、Workflow / skill タブには通常のワークフロー修正ボタンの代わりに（または並べて）**「AIでスキルを変更」** ボタンが表示されます。スキル全体 — SKILL.md の指示本文と参照先ワークフローファイル — を 1 回の操作で更新し、スキルの frontmatter（name、description、workflows エントリ）を保持します。

**実行履歴の参照：**

AI でワークフローを修正する際、過去の実行結果を参照して AI に問題点を伝えることができます：

1. **実行履歴を参照** ボタンをクリック
2. リストから実行記録を選択（エラーがある実行はハイライト表示）
3. 含めたいステップを選択（エラーステップはデフォルトで選択済み）
4. AI がステップの入出力データを受け取り、何が問題だったかを理解

ワークフローのデバッグに特に有効です。「ステップ 2 のエラーを修正して」と伝えるだけで、AI はどの入力が失敗の原因だったかを正確に把握できます。

**リクエスト履歴：**

ワークフローを再生成する（プレビューで「No」をクリック）と、セッション中の全ての過去のリクエストが AI に渡されます。これにより、複数回の修正にわたる完全なコンテキストを AI が理解できます。

**手動ワークフロー編集：**

ビジュアルノードエディタでドラッグ＆ドロップ操作でワークフローを直接編集。

![手動ワークフロー編集](docs/images/modify_workflow_manual.png)

**ファイルから再読み込み：**
- ドロップダウンから **Reload from file** を選択して、Markdown ファイルからワークフローを再インポート

## 利用可能なノードタイプ

24 種類のノードタイプでワークフローを構築できます：

| カテゴリ       | ノード                                                                 |
| -------------- | ---------------------------------------------------------------------- |
| 変数           | `variable`, `set`                                                      |
| 制御           | `if`, `while`                                                          |
| LLM            | `command`                                                              |
| データ         | `http`, `json`, `script`                                               |
| ノート         | `note`, `note-read`, `note-search`, `note-list`, `folder-list`, `open` |
| ファイル       | `file-explorer`, `file-save`                                           |
| プロンプト     | `prompt-file`, `prompt-selection`, `dialog`                            |
| 合成           | `workflow`                                                             |
| RAG            | `rag-sync`                                                             |
| 外部連携       | `mcp`, `obsidian-command`                                              |
| ユーティリティ | `sleep`                                                                |

> **詳細なノード仕様と実例については、Gemini Helper のチャットに尋ねてください。組み込みの OKF ナレッジソースに最新のワークフローリファレンスが含まれています。**

## ホットキーモード

キーボードショートカットでワークフローを即座に実行：

1. ワークフローに `name:` フィールドを追加
2. ワークフローファイルを開いてドロップダウンから選択
3. Workflow パネルフッターのキーボードアイコン（⌨️）をクリック
4. 設定 → ホットキー → "Workflow: [ワークフロー名]" を検索
5. ホットキーを割り当て（例：`Ctrl+Shift+T`）

ホットキー実行時：

- `prompt-file` はアクティブファイルを自動使用（ダイアログなし）
- `prompt-selection` は現在の選択を使用、選択がなければファイル全体を使用

## イベントトリガー

Obsidian のイベントでワークフローを自動実行：

![イベントトリガー設定](docs/images/event_setting.png)

| イベント       | 説明                                      |
| -------------- | ----------------------------------------- |
| 起動           | Obsidian Workspaceの準備完了時に1回実行  |
| ファイル作成   | 新規ファイル作成時にトリガー              |
| ファイル変更   | ファイル保存時にトリガー（5秒デバウンス） |
| ファイル削除   | ファイル削除時にトリガー                  |
| ファイル名変更 | ファイル名変更時にトリガー                |
| ファイルを開く | ファイルを開いた時にトリガー              |

**イベントトリガーの設定：**

1. ワークフローに `name:` フィールドを追加
2. ワークフローファイルを開いてドロップダウンから選択
3. Workflow パネルフッターの zap アイコン（⚡）をクリック
4. トリガーするイベントを選択
5. 必要に応じてファイルパターンフィルターを追加

### Obsidian起動時にRAGを同期

`rag-sync`ノードを含むワークフローを作成し、同期するRAG設定を選択します。Vault全体をchecksumで差分同期し、変更のないファイルはスキップします。

![RAG同期ワークフロー](rag_workflow.png)

zapアイコンからイベントトリガーダイアログを開き、**Startup**を有効にして保存します。Startupではファイルパターンは無視されます。

![RAG同期のStartupイベント](rag_event.png)

起動後は**History**から同期結果を開き、アップロード、スキップ、削除、失敗したファイルを確認できます。

![RAGワークフロー実行ログ](rag_workflow_execution_log.png)

**ファイルパターン例：**

- `**/*.md` - 全フォルダのすべての Markdown ファイル
- `journal/*.md` - journal フォルダ内の Markdown ファイルのみ
- `*.md` - ルートフォルダ内の Markdown ファイルのみ
- `**/{daily,weekly}/*.md` - daily または weekly フォルダ内のファイル
- `projects/[a-z]*.md` - 小文字で始まるファイル

**イベント変数：** イベント実行時、以下の変数が自動設定されます：

| 変数                   | 説明                                                              |
| ---------------------- | ----------------------------------------------------------------- |
| `_eventType`        | イベント種別：`startup`, `create`, `modify`, `delete`, `rename`, `file-open` |
| `_eventFilePath`    | 対象ファイルのパス（startupでは未設定）                           |
| `_eventFile`        | ファイル情報 JSON（path, basename, name, extension）              |
| `_eventFileContent` | ファイル内容（create/modify/file-open イベント時）                |
| `_eventOldPath`     | 変更前パス（rename イベント時のみ）                               |

> **Note:** `prompt-file` と `prompt-selection` ノードはイベント実行時に自動的にイベントファイルを使用します。`prompt-selection` はファイル全体を選択として扱います。

---

# Dashboard Hub 連携

ダッシュボード機能は、別プラグインの [Dashboard Hub](https://github.com/takeshy/obsidian-dashboard-hub) が提供します。両方のプラグインを有効にすると、Gemini Helper は Dashboard Hub に設定済みの Gemini モデル、チャット連携、Base 生成、テキスト書き換え、ワークフローの生成・実行機能を提供します。また、Dashboard Hub は `dashboard` エージェントスキルを実行時に Gemini Helper へ登録します。

既存の `.dashboard` ファイルはそのまま利用できます。ダッシュボードの機能、ウィジェット、保存形式、スキーマについては [Dashboard Hub のドキュメント](https://github.com/takeshy/obsidian-dashboard-hub/blob/main/docs/dashboard.md) を参照してください。

---

# Discussion Hub 連携

[Discussion Hub](https://github.com/takeshy/obsidian-discussion-hub) は、複数のAIプロバイダーを1つの共有会話に参加させるプラグインです。両方のプラグインを有効にすると、Gemini Helperで利用可能な画像生成以外のGeminiモデルがDiscussion Hubへ自動登録されます。Geminiの応答はディスカッションへストリーミングされ、メッセージの添付ファイルとディスカッションのシステムプロンプトもGeminiへ渡されます。

Gemini HelperでGoogle Gemini APIキーとAPIプランを設定し、Discussion Hubのディスカッション作成・編集時にGemini Helperのモデルを選択してください。連携専用の追加設定は不要です。

---

# 共通

## 対応モデル

### 有料プラン

| モデル                   | 説明                                      |
| ------------------------ | ----------------------------------------- |
| Gemini Helium | 初回の既定モデル（無料・有料共通）、入出力共通の1Mコンテキスト |
| Gemini 4 Carbon | 複雑な問題向けの深い推論モデル、入出力共通の1Mコンテキスト |
| Gemini 4 Neon | 高速な高性能推論モデル、入出力共通の1Mコンテキスト、`xhigh` 思考に対応 |
| Gemini 3.8 Flash | 高速モデル、1Mコンテキスト |
| Gemini 3.5 Flash Lite | 低レイテンシ・低コストモデル、1Mコンテキスト |
| Gemma 4 | 31B, 26B A4B (MoE) |
| Gemini Nano Banana 3 | 画像の生成・編集。チャットが画像生成に自動で切り替える際のモデル |
| Gemini Nano Banana 2.1 | 画像内の文字や細部を重視した画像生成・編集 |
| Gemini 3.1 Flash Lite (Image) | 最速・最安の画像生成、1K |

> **Thinking モード:** モデル選択の隣にあるセレクタで、モデルが対応する思考レベルを選べます。**Gemini 4 Neon** は `default` / `low` / `medium` / `high` / `xhigh` に対応し、`default` は API の既定の `high` を使います。**Gemini Helium** は同じ選択肢に加えて `minimal` にも対応し、従来のワークフローで Thinking を OFF にすると `minimal` を使います。他の対応 Gemini モデルでは `high` まで、対応モデルでは `minimal` も選べます。Gemma 4 と画像モデルには思考セレクタはありません。設定はモデルごとに記憶され、メッセージのキーワードで思考レベルが自動的に変わることはなくなりました。

Gemini 4 Carbon は有料APIキーが必要です。 `default` / `low` / `medium` / `high` に対応し、`default` は API の既定の `medium` を使います。Gemini 4 モデルは Thinking を無効化できないため、ワークフローの既存の思考OFF指定は `low` として扱います。

### 無料プラン

| モデル                  | Vault 操作 |
| ----------------------- | ---------- |
| Gemini Helium          | ✅         |
| Gemini 3.8 Flash       | ✅         |
| Gemini 3.5 Flash Lite  | ✅         |
| Gemma 4 (31B, 26B A4B MoE) | ✅      |

## インストール

### コミュニティプラグイン（推奨）

1. Obsidian の **設定 → コミュニティプラグイン** を開く
2. **閲覧** を選択
3. `Gemini Helper` で検索
4. プラグインをインストールして有効化

### BRAT

このリポジトリからベータ版を直接試したい場合は BRAT を使用してください。

1. [BRAT](https://github.com/TfTHacker/obsidian42-brat) プラグインをインストール
2. BRAT 設定 → 「Add Beta plugin」を開く
3. `https://github.com/takeshy/obsidian-gemini-helper` を入力
4. コミュニティプラグイン設定でプラグインを有効化

### 手動インストール

1. リリースから `main.js`, `manifest.json`, `styles.css` をダウンロード
2. `.obsidian/plugins/` に `gemini-helper` フォルダを作成
3. ファイルをコピーして Obsidian 設定で有効化

### ソースからビルド

```bash
git clone https://github.com/takeshy/obsidian-gemini-helper
cd obsidian-gemini-helper
npm install
npm run build
```

## 設定

### API 設定

1. [ai.google.dev](https://ai.google.dev) で API キーを取得
2. プラグイン設定で入力
3. API プラン（無料/有料）を選択

![基本設定](docs/images/setting_basic.png)

### ワークスペース設定

- **チャット履歴を自動保存** - 復元可能なチャット履歴をワークスペースフォルダに保存。Google検索の有効化を承認した会話では、この設定に関係なく自動保存を停止
- **チャット履歴の最大保存件数** - 上限を超えた古い自動履歴を削除。既存ユーザーは `0`（無制限）、新規インストールは `100` が初期値
- **System Prompt** - AI への追加指示
- **Tool Limits** - 関数呼び出し制限の設定
- **AI が自動アクセスできるフォルダ** - AI の自動 Vault アクセス用の任意のフォルダ許可リスト。空欄なら Vault 全体を許可します。AI に絶対に読ませたくないファイルには暗号化を使用してください

![ツール制限](docs/images/setting_tool_history.png)

### Chat 設定

- **チャットの手動保存先** - Chat の「ノートとして保存」ボタンで使う Vault 相対フォルダ。空欄の場合は Vault 直下
- 手動保存は `YYYYMMDD-HHmmss_チャットタイトル.md` 形式。同じ保存先で再保存するとノートを更新し、保存先を変更した場合は次回の保存から新しいフォルダを使用
- 通常の会話は frontmatter のないコンパクトな本文を出力。Google検索による保存制限がある会話は、再読み込み時にも制限を維持できる Markdown 形式で保存し、Search Suggestionsや生の検索メタデータを除外。手動保存後も自動保存は再開しません

### 暗号化

チャット履歴、ワークフロー実行ログ、個別の暗号化ファイルを保護する暗号鍵を設定します。

**設定手順:**

1. プラグイン設定でパスワードを設定（公開鍵暗号方式で安全に保存）

![暗号化初期設定](docs/images/setting_initial_encryption.png)

2. 設定後、必要に応じて各ログタイプの自動暗号化を切り替え:
   - **AIチャット履歴を暗号化** - チャット会話ファイルを暗号化
   - **ワークフロー実行ログを暗号化** - ワークフロー履歴ファイルを暗号化

![暗号化設定](docs/images/setting_encryption.png)

各ログ設定は独立して有効/無効を切り替えできます。暗号化ファイルエディタに必要なのは最初のパスワード/鍵設定だけで、どちらのログ暗号化トグルも有効にする必要はありません。

**機能:**

- **個別制御** - どのログを暗号化するか選択可能（チャット、ワークフロー、または両方）
- **自動暗号化** - 設定に基づいて新規ファイルは保存時に暗号化
- **パスワードキャッシュ** - セッション中は一度入力すればOK
- **専用ビューア** - 暗号化ファイルはプレビュー付きの専用エディタで開く
- **検索可能なメタデータ** - ファイルを復号せずに、任意の説明と明示的に公開するキー/値メタデータを追加
- **復号オプション** - 必要に応じて個別ファイルの暗号化を解除

**仕組み:**

```
【セットアップ - パスワード設定時に1回だけ】
パスワード → 鍵ペア生成（RSA） → 秘密鍵を暗号化 → 設定に保存

【暗号化 - ファイルごと】
ファイル内容 → 新しいAES鍵で暗号化 → AES鍵を公開鍵で暗号化
→ ファイルに保存: 暗号化データ + 暗号化秘密鍵（設定からコピー） + salt

【復号】
パスワード + salt → 秘密鍵を復元 → AES鍵を復号 → ファイル内容を復号
```

- 鍵ペアは1回だけ生成（RSA生成は重い）、AES鍵はファイルごとに生成
- 各ファイルに保存: 暗号化コンテンツ + 暗号化秘密鍵（設定からコピー） + salt
- ファイルは自己完結型 — パスワードだけで復号可能、プラグイン依存なし

<details>
<summary>Python復号スクリプト（クリックで展開）</summary>

```python
#!/usr/bin/env python3
"""プラグインなしでGemini Helper暗号化ファイルを復号"""
import base64, sys, re, getpass
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.asymmetric import padding

def decrypt_file(filepath: str, password: str) -> str:
    with open(filepath, 'r') as f:
        content = f.read()

    # YAMLフロントマターを解析
    match = re.match(r'^---\n([\s\S]*?)\n---\n([\s\S]*)$', content)
    if not match:
        raise ValueError("無効な暗号化ファイル形式")

    frontmatter, encrypted_data = match.groups()
    key_match = re.search(r'^key:\s*(.+)$', frontmatter, re.MULTILINE)
    salt_match = re.search(r'^salt:\s*(.+)$', frontmatter, re.MULTILINE)
    if not key_match or not salt_match:
        raise ValueError("フロントマターにkeyまたはsaltがありません")

    enc_private_key = base64.b64decode(key_match.group(1).strip())
    salt = base64.b64decode(salt_match.group(1).strip())
    data = base64.b64decode(encrypted_data.strip())

    # パスワードから鍵を導出
    kdf = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=100000)
    derived_key = kdf.derive(password.encode())

    # 秘密鍵を復号
    iv, enc_priv = enc_private_key[:12], enc_private_key[12:]
    private_key_pem = AESGCM(derived_key).decrypt(iv, enc_priv, None)
    private_key = serialization.load_der_private_key(base64.b64decode(private_key_pem), None)

    # 暗号化データを解析: key_length(2) + enc_aes_key + iv(12) + enc_content
    key_len = (data[0] << 8) | data[1]
    enc_aes_key = data[2:2+key_len]
    content_iv = data[2+key_len:2+key_len+12]
    enc_content = data[2+key_len+12:]

    # RSA秘密鍵でAES鍵を復号
    aes_key = private_key.decrypt(enc_aes_key, padding.OAEP(
        mgf=padding.MGF1(algorithm=hashes.SHA256()), algorithm=hashes.SHA256(), label=None))

    # コンテンツを復号
    return AESGCM(aes_key).decrypt(content_iv, enc_content, None).decode('utf-8')

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(f"使用法: {sys.argv[0]} <暗号化ファイル>")
        sys.exit(1)
    password = getpass.getpass("パスワード: ")
    print(decrypt_file(sys.argv[1], password))
```

必要: `pip install cryptography`

</details>

> **警告:** パスワードを忘れると、暗号化ファイルは復元できません。パスワードは安全に保管してください。

> **ヒント:** ディレクトリ内のすべてのファイルを一括暗号化するには、ワークフローを使用します。最新の `obsidian-command` ワークフロー例については、Gemini Helper のチャットに尋ねてください。

![ファイル暗号化ワークフロー](docs/images/enc.png)

**セキュリティ上のメリット:**

- **AIチャットからの保護** - 暗号化ファイルはAIのVault操作（`read_note`ツール）で読み取ることができません。これにより、APIキーなどの機密データがチャット中に誤って漏洩することを防ぎます。
- **ワークフローからのアクセス** - ワークフローでは`note-read`ノードを使用して暗号化ファイルを読み取れます。アクセス時にパスワードダイアログが表示され、入力後はセッション中キャッシュされます。
- **シークレットの安全な保管** - APIキーをワークフローに直接記述する代わりに、暗号化ファイルに保存できます。ワークフローはパスワード認証後に実行時にキーを読み取ります。

### スラッシュコマンド

- `/` で呼び出すカスタムプロンプトテンプレートを定義
- コマンドごとにモデルと検索設定を指定可能

![スラッシュコマンド](docs/images/setting_slash_command.png)

## 動作要件

- Obsidian v0.15.0 以上
- Google AI API キー
- デスクトップとモバイル対応

## プライバシー

**ローカルに保存されるデータ：**

- API キー（Obsidian 設定に保存）
- チャット履歴（Markdown ファイル、暗号化オプションあり）
- ワークフロー実行履歴（暗号化オプションあり）
- 暗号化キー（秘密鍵はパスワードで暗号化）

**Google に送信されるデータ：**

- すべてのチャットメッセージと添付ファイルは Google Gemini API に送信されます
- RAGを有効にすると、Vault ファイルが Google File Search にアップロードされます
- Web 検索を有効にすると、GoogleモードではGemini Google Search Groundingを使用し、外部検索モードではTavily／Brave Searchに検索クエリを送信して結果をGeminiに渡します

**サードパーティサービスへの送信：**

- ワークフローの `http` ノードは、ワークフローで指定された任意の URL にデータを送信できます

**MCP サーバー（オプション）：**

- ワークフローの `mcp` ノードでは接続先のURLを指定します。`command` ノードの `mcpServers` にはプラグイン設定に登録したサーバーを指定できます。
- MCP サーバーは追加のツールと機能を提供する外部サービスです

**セキュリティに関する注意：**

- 実行前にワークフローを確認してください。`http` ノードは Vault データを外部エンドポイントに送信できます
- ワークフローの `note` ノードはデフォルトで書き込み前に確認ダイアログを表示します
- `confirmEdits: false` を設定したスラッシュコマンドは、Apply/Discard ボタンを表示せずにファイル編集を自動適用します
- 機密情報の管理：API キーやトークンをワークフロー YAML（`http` ヘッダー、`mcp` 設定など）に直接記載しないでください。代わりに暗号化ファイルに保存し、`note-read` ノードで実行時に読み込んでください。ワークフローはパスワード入力で暗号化ファイルを読み取れます。

データ保持ポリシーについては [Google AI 利用規約](https://ai.google.dev/terms) を参照してください。

## ライセンス

MIT

## リンク

- [Gemini API ドキュメント](https://ai.google.dev/docs)
- [Obsidian プラグインドキュメント](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin)

## 関連プラグイン

> **v1.11.0以降、このプラグインはGemini関連の機能に特化しました。**
> CLI サポートは削除されました。CLI および複数の LLM プロバイダー（OpenAI、Claude、OpenRouter、Local LLM）をサポートする新しいプラグイン [obsidian-llm-hub](https://github.com/takeshy/obsidian-llm-hub) を作成しました。
> また、GemiHub（Google Drive）との連携は [obsidian-gemihub](https://github.com/takeshy/obsidian-gemihub) に分離しました。

| プラグイン | 説明 |
|-----------|------|
| obsidian-gemini-helper | Gemini に特化（RAG は File Search API） |
| obsidian-llm-hub | LLM 全般に対応、Desktop Only（RAG は Embedding、gemini-embedding-2-preview にも対応） |
| obsidian-local-llm-hub | Local LLM 専門（RAG はローカル Embedding のみ） |
| obsidian-gemihub | Web 版 gemini-helper である GemiHub と Google Drive 経由でファイル連携 |
| obsidian-discussion-hub | 対応AIプラグインが提供するモデルを使った複数モデルの共有ディスカッション |

## サポート

このプラグインが役に立ったら、コーヒーをおごってください！

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow?logo=buymeacoffee)](https://buymeacoffee.com/takeshy)

## MCP の承認と read-only Vault ツール

MCP ツールは初期状態では実行ごとに承認が必要です。承認画面でサーバー名・ツール名・実行引数を確認し、「今回だけ許可」「このツールを常に許可」「拒否」を選べます。画面を閉じた場合も拒否になります。サーバー設定の「常に承認」は初期状態ではオフです。オンにするとそのサーバーの全ツールを承認なしで実行できます。個別に許可したツールは設定の許可リストから削除できます。ワークフローの `command` / `mcp` ノードで `confirm: "false"` を指定すると、自動実行を含め、そのノードの MCP 承認を省略します。その後の MCP App 操作には通常のサーバー設定が適用されます。read-only モードでは組み込みの読み取り・一覧・検索のみが使え、タイムライン追記を含む書き込みは禁止されます。外部 MCP やスキル内のワークフローはそれぞれの権限設定に従います。接続テスト中は編集操作が無効になり、失敗時のエラーを確認して修正できます。

MCP は HTTP 接続に対応しています。stdio コマンドの解析は対象外です。
