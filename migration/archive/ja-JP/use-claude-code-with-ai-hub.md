# 月額20ドルのサブスクなしで「Claude Code CLI」を使う方法

> 月額費なし。Zeabur AI HubでClaude Code CLIを従量課金で使う方法。

<AIHubShutdownNotice />



Anthropicがついに待望のコーディングツール **Claude Code** をリリースしました。これは、ターミナル上でAIのサポートを受けながら直接コーディングができる素晴らしいCLIツールです。通常、最高のモデル（新しいSonnetやHaiku 4.5など）にアクセスするには、**Claude Proのサブスクリプション（月額20ドル）** が必要です。

しかし、少し試してみたいだけの場合はどうでしょうか？あるいは、毎月の固定費を支払うほど頻繁にコードを書かない場合は？

Claude CLIを **Zeabur AI Hub** に接続することで、まったく同じツールを **「従量課金制（Pay-as-you-go）」** で利用できるようになります。固定費は一切なし、実際に使用したトークン分だけを支払う仕組みです。

以下は、2分以内で完了する設定手順です。

## 🧱 前提条件

1.  **Claude Codeのインストール**:

    ```bash
    npm install -g @anthropic-ai/claude-code
    ```

2.  **Zeaburの認証情報**:
    *   Zeaburのダッシュボードにアクセスし、**AI Hub API Key** を取得してください。
3.  **エンドポイントの選択**:

    Zeaburは現在2つのエンドポイントを提供しています。ターミナルでの応答速度を最速にするために、地理的に近い方を選んでください：

    *   **アジア (東京):** `https://hnd1.aihub.zeabur.ai/`
    *   **アメリカ西海岸 (サンフランシスコ):** `https://sfo1.aihub.zeabur.ai/`

---

## ⚙️ クイックセットアップガイド

Claude CLIの接続先を、デフォルトのAnthropicサーバーではなくZeaburのサーバーに向ける必要があります。

> **注意:** 必ず `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1` も設定してください。この変数がないと、Claude Code は AI Hub ゲートウェイがまだ対応していない実験的な beta ヘッダーを送信し、`invalid beta flag` エラーが発生します。

### オプション A：とりあえず試す（一時的）

設定を保存せず、現在のセッションだけでテストしたい場合：

```bash
# hnd1 (アジア) または sfo1 (アメリカ) を選択
export ANTHROPIC_BASE_URL="https://hnd1.aihub.zeabur.ai/"
export ANTHROPIC_AUTH_TOKEN="あなたの_Zeabur_AI_Hub_API_Key"
export CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1
```

### オプション B：設定を保存する（恒久的）

いつでも使えるようにしたい場合は、プロファイルに追加します。

1.  シェルの設定ファイルを開きます（例：`~/.zshrc`）：

    ```bash
    nano ~/.zshrc
    ```

2.  以下の行をファイルの末尾に貼り付けます：

    ```bash
    # hnd1 (アジア) または sfo1 (アメリカ) を選択
    export ANTHROPIC_BASE_URL="https://hnd1.aihub.zeabur.ai/"
    export ANTHROPIC_AUTH_TOKEN="あなたの_Zeabur_AI_Hub_API_Key"
    export CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1
    ```

3.  保存 (`Ctrl+O` -> `Enter`) して終了 (`Ctrl+X`) します。
4.  設定を再読み込みします：`source ~/.zshrc`

---

## 💸 コーディング開始（そして節約）

これでCLIツールを実行できます。サブスクリプションの縛りなしで、Claudeのフルパワーを利用可能です。

```bash
# 最新モデルで実行
claude --model claude-sonnet-4-5
```

**ライトユーザーにとってなぜお得なのか：**

*   **公式サブスクリプション:** 月額20ドル（定額）。
*   **Zeabur方式:** 週末のプロジェクトで使う程度なら約0.50ドル。コードを書かない月は0ドルです。

Happy Coding!
