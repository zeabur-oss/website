# Cara Menggunakan Claude Code CLI Tanpa Langganan Bulanan $20

> Gunakan Claude Code CLI secara pay-as-you-go via Zeabur. Tanpa langganan.

<AIHubShutdownNotice />

Anthropic telah meluncurkan alat coding favorit kita: **Claude Code**, sebuah alat CLI luar biasa yang memungkinkan Anda coding langsung di terminal dengan bantuan AI. Biasanya, untuk mengakses model terbaik (seperti Sonnet baru atau Haiku 4.5) memerlukan **langganan Claude Pro ($20/bulan)**.

Tapi bagaimana jika Anda hanya ingin mencobanya? Atau bagaimana jika Anda tidak cukup sering coding untuk membayar tagihan bulanan tersebut?

Dengan menghubungkan Claude CLI ke **Zeabur AI Hub**, Anda dapat menggunakan alat yang persis sama dengan basis **pay-as-you-go (bayar sesuai pemakaian)**. Tidak ada biaya tetap—Anda hanya membayar token yang benar-benar Anda gunakan.

Berikut cara mengaturnya dalam waktu kurang dari 2 menit.

## 🧱 Prasyarat

1.  **Instal Claude Code**:

    ```bash
    npm install -g @anthropic-ai/claude-code
    ```

2.  **Kredensial Zeabur**:
    *   Buka Dasbor Zeabur Anda untuk mendapatkan **AI Hub API Key**.
3.  **Pilih Endpoint Anda**

    Zeabur saat ini menyediakan dua endpoint. Untuk waktu respons tercepat di terminal Anda, pilih yang secara geografis paling dekat dengan Anda:

    *   **Asia (Tokyo):** `https://hnd1.aihub.zeabur.ai/`
    *   **US West (San Francisco):** `https://sfo1.aihub.zeabur.ai/`

---

## ⚙️ Panduan Pengaturan Cepat

Anda perlu mengarahkan Claude CLI ke server Zeabur, bukan server default Anthropic.

> **Catatan:** Anda juga harus mengatur `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1`. Tanpa variabel ini, Claude Code akan mengirim header beta eksperimental yang belum didukung oleh gateway AI Hub, sehingga menyebabkan error `invalid beta flag`.

### Opsi A: Hanya mencoba (Sementara)

Jika Anda ingin mencoba satu sesi saja tanpa menyimpan pengaturan apa pun:

```bash
# Pilih hnd1 (Asia) atau sfo1 (US)
export ANTHROPIC_BASE_URL="https://hnd1.aihub.zeabur.ai/"
export ANTHROPIC_AUTH_TOKEN="AI_Hub_API_Key_Zeabur_Anda"
export CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1
```

### Opsi B: Atur permanen

Jika Anda ingin menggunakan ini kapan pun Anda membutuhkannya, tambahkan ke profil Anda.

1.  Buka konfigurasi shell Anda (misalnya, `~/.zshrc`):

    ```bash
    nano ~/.zshrc
    ```

2.  Tempel baris-baris ini di bagian bawah:

    ```bash
    # Pilih hnd1 (Asia) atau sfo1 (US)
    export ANTHROPIC_BASE_URL="https://hnd1.aihub.zeabur.ai/"
    export ANTHROPIC_AUTH_TOKEN="AI_Hub_API_Key_Zeabur_Anda"
    export CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1
    ```

3.  Simpan (`Ctrl+O` -> `Enter`) dan Keluar (`Ctrl+X`).
4.  Muat ulang pengaturan Anda: `source ~/.zshrc`

---

## 💸 Mulai Coding (Dan Berhemat)

Sekarang Anda dapat menjalankan alat CLI ini. Anda akan mendapatkan kekuatan penuh Claude tanpa terkunci langganan bulanan.

```bash
# Jalankan dengan model terbaru
claude --model claude-sonnet-4-5
```

**Mengapa ini lebih baik untuk pengguna ringan:**

*   **Langganan Resmi:** $20/bulan (tarif tetap).
*   **Metode Zeabur:** Bayar ~$0.50 jika Anda hanya menggunakannya untuk proyek akhir pekan. $0 jika Anda tidak coding bulan itu.
Selamat Coding!
