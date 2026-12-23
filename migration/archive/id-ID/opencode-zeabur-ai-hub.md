# Zeabur AI Hub + OpenCode: Coding AI Bayar Sesuai Pemakaian

> Berhenti membayar langganan bulanan. Hubungkan OpenCode ke Zeabur AI Hub untuk akses GPT-5 dan Claude 4.5 di terminal dengan satu API terpadu.

<AIHubShutdownNotice />

Bayangkan sebuah alat sekuat **[Claude Code](https://zeabur.com/blogs/use-claude-code-with-ai-hub)**, tetapi dengan kemampuan untuk mengganti model dari **GPT-5** ke **Claude Sonnet 4.5** secara instan—tanpa harus mengelola banyak langganan dan API key secara manual.

[**OpenCode**](https://opencode.ai) telah muncul sebagai **OpenCode CLI** utama bagi developer yang menginginkan **asisten coding terminal GPT-5**. Namun, mengonfigurasinya secara efektif memerlukan infrastruktur yang tepat. Dengan mengintegrasikan **Zeabur AI Hub**, developer bisa membuka model *pay-as-you-go* (bayar sesuai pemakaian) yang memberikan akses ke LLM tingkat atas tanpa beban biaya bulanan tetap.

Dalam artikel ini, kami akan menjelaskan apa itu OpenCode CLI dan [Zeabur AI Hub](https://zeabur.com/models), serta memandu Anda melalui proses pengaturan untuk mendapatkan **API key LLM terpadu untuk developer**.

## Apa itu OpenCode?

![OpenCode Logo ](https://cdn.zeabur.com/opencode.png)

OpenCode adalah asisten coding AI open-source yang dirancang untuk bekerja di terminal Anda. Berbeda dengan alat berpemilik (proprietary) yang mengunci Anda pada model tertentu, OpenCode bersifat **provider-agnostic**. Ini memungkinkan Anda mengarahkan pertanyaan coding ke OpenAI, Anthropic, atau endpoint kustom. Fleksibilitasnya menjadikannya favorit di kalangan developer yang menghargai privasi dan kontrol data atas basis kode mereka.

## Apa itu Zeabur AI Hub?

**Zeabur** adalah platform deployment modern yang menyederhanakan infrastruktur bagi developer. **Zeabur AI Hub** bertindak sebagai gerbang API terpadu yang menggabungkan berbagai penyedia LLM (seperti OpenAI dan Anthropic) ke dalam satu endpoint.

Infrastruktur terpadu ini serbaguna—tidak hanya mendukung OpenCode, tetapi juga integrasi canggih lainnya seperti **[Codex](https://zeabur.com/blogs/use-codex-with-ai-hub)**, memastikan Anda memiliki pengalaman yang konsisten di seluruh alat AI Anda.

**Manfaat Utama Integrasi Ini:**

*   **Harga Zeabur vs API OpenAI:** Daripada membayar $20/bulan untuk ChatGPT Plus *dan* $20/bulan untuk Claude Pro, Anda mendapatkan pengalaman **Claude Sonnet 4.5 bayar sesuai pemakaian**. Anda hanya membayar apa yang Anda gunakan.
*   **Latensi Kecepatan Edge:** Kompetitor sering mengalami lag routing. Zeabur menggunakan endpoint yang dirutekan secara edge di Tokyo dan San Francisco untuk memastikan penyelesaian kode (code completion) Anda jauh lebih cepat.
*   **Akses Terpadu:** Berhenti mengurus banyak kunci. Akses berbagai model canggih dengan satu API key.

## Panduan Langkah demi Langkah: Menghubungkan OpenCode ke Zeabur

Ikuti tutorial ini untuk mengonfigurasi lingkungan Anda dalam waktu kurang dari 2 menit.

### Prasyarat

1.  **Instal OpenCode CLI**:
    Pastikan Anda telah menginstal alat ini di mesin Anda.
    ```bash
    npm install -g opencode
    ```

2.  **Kredensial Zeabur**:
    *   Buka Dashboard Zeabur Anda untuk membuat **AI Hub API Key**.

3.  **Pilih Endpoint Anda**:
    Untuk latensi terendah, pilih endpoint yang paling dekat dengan lokasi Anda:
    *   **Asia (Tokyo):** `https://hnd1.aihub.zeabur.ai/`
    *   **AS Barat (San Francisco):** `https://sfo1.aihub.zeabur.ai/`

---

## Cara Mengonfigurasi Provider OpenCode

OpenCode menggunakan file konfigurasi untuk mengelola provider kustom. Kita akan menambahkan Zeabur sebagai provider yang kompatibel untuk memungkinkan pergantian model.

### 1. Edit File Konfigurasi

Buat atau edit file konfigurasi OpenCode yang terletak di `~/.config/opencode/config.json`.

```bash
# Buka file konfigurasi di editor pilihan Anda
nano ~/.config/opencode/config.json
```

Tempelkan konfigurasi berikut. **Catatan:** Anda dapat menukar `baseURL` ke endpoint AS (`sfo1`) jika Anda berada di benua Amerika.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "zeabur": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Zeabur AI Hub",
      "options": {
        "baseURL": "https://hnd1.aihub.zeabur.ai/"
      },
      "models": {
        "claude-sonnet-4-5": {
          "name": "Claude Sonnet 4.5"
        },
        "claude-haiku-4-5": {
          "name": "GPT-5-Codex"
        },
        "gpt-5":{
            "name": "GPT 5"
        }
      }
    }
  }
}
```

Simpan file dan Keluar.

### 2. Hubungkan CLI

Sekarang setelah konfigurasi diatur, Anda perlu melakukan autentikasi menggunakan OpenCode CLI.

1.  Jalankan alat:
    ```bash
    opencode
    ```
2.  Masukkan perintah koneksi:
    ```bash
    /connect
    ```
3.  Pilih **Zeabur AI Hub** dari daftar provider.
4.  Tempelkan **Zeabur AI Hub API Key** Anda saat diminta.

---

## 🚀 Mulai Coding

Anda sekarang terhubung! Anda dapat beralih antara model terbaru tanpa mengubah API key.

**Mengapa developer beralih ke pengaturan ini:**

*   **Akses Kekuatan yang Belum Dirilis:** Ubah terminal Anda menjadi **asisten coding GPT-5** secara instan.
*   **Efisiensi Biaya:** Nikmati akses **Claude Sonnet 4.5 bayar sesuai pemakaian**. Jika Anda tidak coding selama seminggu, Anda membayar $0.
*   **Fleksibilitas:** Beralih dari GPT ke Claude di tengah proyek untuk melihat model mana yang menyelesaikan bug Anda lebih cepat.

Selamat Coding!

---

### 🇯🇵 Japanese - `ja-jp`

**Title:** Zeabur AI HubとOpenCodeの使い方：完全ステップバイステップガイド
**Focus Keywords:** Zeabur AI Hub, OpenCode CLI, 従量課金制, GPT-5 ターミナル, AIコーディングアシスタント.

# Zeabur AI HubとOpenCodeの使い方：完全ステップバイステップガイド

**[Claude Code](https://zeabur.com/blogs/use-claude-code-with-ai-hub)** のような強力なツールがありながら、**GPT-5** から **Claude Sonnet 4.5** まで、複数のサブスクリプションやAPIキーを手動で管理することなく、瞬時にモデルを切り替えられるとしたらどうでしょうか？

[**OpenCode**](https://opencode.ai) は、**GPT-5対応のターミナルコーディングアシスタント** を求める開発者にとって、主要な **OpenCode CLI** として浮上しています。しかし、効果的に設定するには適切なインフラが必要です。**Zeabur AI Hub** を統合することで、開発者は月額固定費の負担なしに、最高レベルのLLM（大規模言語モデル）へのアクセスを提供する「従量課金モデル」を利用できます。

この記事では、OpenCode CLIと [Zeabur AI Hub](https://zeabur.com/models) の概要を説明し、**開発者向けの統一LLM APIキー** を取得するための設定プロセスを案内します。

## OpenCodeとは？

OpenCodeは、ターミナル内で動作するように設計されたオープンソースのAIコーディングアシスタントです。特定のモデルにロックインされるプロプライエタリなツールとは異なり、OpenCodeは **プロバイダーに依存しません（Provider-agnostic）**。これにより、コーディングのクエリをOpenAI、Anthropic、またはカスタムエンドポイントにルーティングできます。その柔軟性は、プライバシーとコードベースのデータ管理を重視する開発者に支持されています。

## Zeabur AI Hubとは？

**Zeabur** は、開発者向けのインフラを簡素化する最新のデプロイメントプラットフォームです。**Zeabur AI Hub** は、様々なLLMプロバイダー（OpenAIやAnthropicなど）を単一のエンドポイントに集約する統一APIゲートウェイとして機能します。

この統一インフラは多用途であり、OpenCodeだけでなく、**[Codex](https://zeabur.com/blogs/use-codex-with-ai-hub)** などの他の高度な統合もサポートしており、すべてのAIツールで一貫した体験を保証します。

**この統合の主なメリット:**

*   **Zeabur vs OpenAI API 価格:** ChatGPT Plusに月額20ドル、Claude Proに月額20ドルを支払う代わりに、**従量課金制のClaude Sonnet 4.5** 体験が得られます。支払いは使用した分だけです。
*   **エッジスピードの低レイテンシ:** 競合他社はルーティングの遅延に悩まされることがよくあります。Zeaburは東京とサンフランシスコにエッジルーティングされたエンドポイントを使用しており、コード補完が大幅に高速化されます。
*   **統一アクセス:** キーの管理に時間を費やす必要はありません。単一のAPIキーで、複数の最先端モデルにアクセスできます。

## ステップバイステップガイド：OpenCodeをZeaburに接続する

以下のチュートリアルに従って、2分以内に環境を設定しましょう。

### 🧱 事前準備（Prerequisites）

1.  **OpenCode CLIのインストール**:
    マシンにツールがインストールされていることを確認してください。
    ```bash
    npm install -g opencode
    ```

2.  **Zeaburの認証情報**:
    *   Zeaburダッシュボードにアクセスし、**AI Hub API Key** を生成してください。

3.  **エンドポイントの選択**:
    レイテンシを最小限に抑えるため、現在地に最も近いエンドポイントを選択してください：
    *   **アジア (東京):** `https://hnd1.aihub.zeabur.ai/`
    *   **米国西海岸 (サンフランシスコ):** `https://sfo1.aihub.zeabur.ai/`

---

## ⚙️ OpenCodeプロバイダーの設定方法

OpenCodeは設定ファイルを使用してカスタムプロバイダーを管理します。モデルの切り替えを可能にするために、Zeaburを互換性のあるプロバイダーとして追加します。

### 1. 設定ファイルの編集

`~/.config/opencode/config.json` にあるOpenCode設定ファイルを作成または編集します。

```bash
# お好みのエディタで設定ファイルを開く
nano ~/.config/opencode/config.json
```

以下の設定を貼り付けます。**注:** 南北アメリカにいる場合は、`baseURL` を米国のエンドポイント (`sfo1`) に変更できます。

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "zeabur": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Zeabur AI Hub",
      "options": {
        "baseURL": "https://hnd1.aihub.zeabur.ai/"
      },
      "models": {
        "claude-sonnet-4-5": {
          "name": "Claude Sonnet 4.5"
        },
        "claude-haiku-4-5": {
          "name": "GPT-5-Codex"
        },
        "gpt-5":{
            "name": "GPT 5"
        }
      }
    }
  }
}
```

ファイルを保存して終了します。

### 2. CLIの接続

設定が完了したので、OpenCode CLIを使用して認証を行う必要があります。

1.  ツールを実行します:
    ```bash
    opencode
    ```
2.  接続コマンドを入力します:
    ```bash
    /connect
    ```
3.  プロバイダーリストから **Zeabur AI Hub** を選択します。
4.  プロンプトが表示されたら、**Zeabur AI Hub API Key** を貼り付けます。

---

## 🚀 コーディングを開始

これで接続完了です！APIキーを変更することなく、最新のモデルを切り替えることができます。

**開発者がこの設定に切り替える理由:**

*   **未公開のパワーへのアクセス:** ターミナルを瞬時に **GPT-5コーディングアシスタント** に変貌させます。
*   **コスト効率:** **従量課金制のClaude Sonnet 4.5** アクセスを享受しましょう。1週間コーディングしなければ、支払いは0円です。
*   **柔軟性:** プロジェクトの途中でGPTからClaudeに切り替えて、どちらのモデルがバグをより早く解決できるかを確認できます。

Happy Coding!
