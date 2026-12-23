# Panduan Raycast AI: Tingkatkan produktivitas di Mac

> Kuasai Raycast AI di macOS: jawaban instan, penulisan kontekstual, preset, dan model kustom via Zeabur AI Hub

<AIHubShutdownNotice />

Jika Anda masih membuka tab browser, mengetik "[chatgpt.com](http://chatgpt.com/)," dan menunggu halaman dimuat setiap kali Anda memiliki pertanyaan cepat, Anda melakukannya dengan cara yang sulit. Pergantian konteks—berpindah dari editor kode Anda ke browser dan kembali—adalah pembunuh diam-diam dari keadaan alur kerja.

Masuk [**Raycast AI**](https://www.raycast.com/core-features/ai). Ini bukan hanya chatbot lain; ini adalah lapisan cerdas yang hidup *di atas* sistem operasi Anda. Tidak seperti alat berbasis web, ini mengontrol Mac Anda, menjadikannya salah satu **alat produktivitas AI untuk Mac** paling kuat saat ini.

Dalam panduan ini, kami akan membahas **cara menggunakan fitur Raycast AI**, membandingkannya dengan pesaing, dan menyelami tutorial tingkat pro tentang menyiapkan model kustom menggunakan Zeabur.

---

## Apa yang Sebenarnya Bisa Dilakukan Raycast AI? (Fitur Inti)

![Raycast AI Chat](https://cdn.zeabur.com/Raycast%20AI/raycast%20ai%20chat.png)

Raycast menggantikan pencarian Mac Spotlight asli (`⌘ + Spasi`), tetapi integrasi AI-nya adalah yang membuatnya menjadi kekuatan. Karena ini adalah aplikasi asli, ia dapat "membaca" konteks Anda saat ini—baik itu paragraf yang dipilih dalam email atau kode di VS Code.

Berikut adalah 4 fitur yang harus Anda coba terlebih dahulu:

### 1. "Quick AI" (Trik Tombol Tab)

Ini adalah cara tercepat untuk mendapatkan jawaban di komputer mana pun tanpa mengganggu alur kerja Anda.

- **Alur Kerja:** Buka Raycast, ketik pertanyaan singkat (misalnya, "rumus Excel untuk vlookup"), dan **tekan `TAB`**.
- **Hasilnya:** Jawaban dimuat secara instan di bilah pencarian. Tanpa jendela chat, tanpa kekacauan riwayat—hanya jawaban siap untuk disalin.

> **Rekomendasi Model:** Untuk kinerja yang andal dan stabil, kami merekomendasikan menggunakan **GPT-4o** saat menyiapkan penyedia kustom Anda. Ini menawarkan waktu respons yang sangat baik dan hasil yang konsisten untuk pertanyaan cepat.

### 2. Preset Chat AI

Anda tidak perlu menyalin-tempel teks ke bot web untuk memperbaiki tata bahasa atau menulis ulang email. Bantuan Menulis memungkinkan Anda menyorot teks di aplikasi apa pun dan menulis ulang di tempat.

![Writing Coach Raycast](https://cdn.zeabur.com/Raycast%20AI/writing%20coach%20raycast.png)

- Alur Kerja: Sorot teks di aplikasi apa pun (Slack, Notes, Word). Buka Raycast dan ketik perintah seperti "Perbaiki Tata Bahasa" atau "Ubah Nada menjadi Ramah."
- Hasilnya: Raycast menulis ulang teks di tempat, menghapus draf kasar Anda dan menempelkan versi yang dipoles langsung ke dokumen Anda.

→ [Berikut adalah perpustakaan preset lengkap](https://ray.so/presets/misc)

> **Rekomendasi Model:** Untuk kualitas penulisan terbaik, kami merekomendasikan menggunakan **GPT-5** saat menyiapkan penyedia kustom Anda. Pemahaman bahasa yang canggihnya unggul dalam koreksi tata bahasa, penyesuaian nada, dan penulisan ulang kontekstual.

### 3. Ekosistem Perintah AI

Raycast bukan hanya alat; ini adalah platform. Toko Raycast penuh dengan ekstensi yang dibangun komunitas yang memanfaatkan AI untuk tugas-tugas spesifik.

- **Alur Kerja:** Cari di Toko untuk **"Generator Gambar AI"** atau **"Penerjemah"**.
- **Hasilnya:** Anda membuka kunci kemampuan khusus—seperti menghasilkan gambar Dall-E 3 atau menerjemahkan file JSON secara lokal—langsung dari bilah perintah Anda, sering kali menggunakan kunci API yang sama yang sudah Anda siapkan.

→ [Perintah Raycast AI](https://manual.raycast.com/ai#block-1cfd6e4a8215812f87f5dbc614adbccf)

> **Rekomendasi Model:** Untuk kinerja yang stabil dan andal dengan perintah dan ekstensi AI, kami merekomendasikan menggunakan **GPT-4o** saat menyiapkan penyedia kustom Anda. Ini memberikan hasil yang konsisten dan kompatibilitas yang sangat baik dengan berbagai alat bertenaga AI.

### Beberapa Fitur Keren:

 **@spotify-player (Kontrol Spotify)**

![Spotify Player](https://cdn.zeabur.com/Raycast%20AI/%40spotify-player.png)

Bertindak sebagai remote control yang berpusat pada keyboard untuk Spotify.

- **Kontrol Pemutaran:** Putar, jeda, lewati, sebelumnya, dan acak trek tanpa membuka jendela Spotify.
- **Pencarian:** Cari dan mulai lagu, album, atau daftar putar spesifik langsung dari bilah perintah.
- **Manajemen Perpustakaan:** "Suka" lagu yang sedang diputar untuk menambahkannya ke Lagu yang Disukai Anda.

 **@calculator (Kalkulator & Konversi)**

![Calculator](https://cdn-console.zeabur.com/f/YqYtP/@calculator.png)

Melakukan matematika dan konversi langsung di bilah pencarian (tidak perlu menekan tombol Enter).

- **Matematika:** Aritmatika dasar (misalnya, `500 * 12`) dan ekspresi kompleks.
- **Konversi:** Secara instan mengonversi mata uang (misalnya, `100 usd dalam eur`), unit (misalnya, `5 ft dalam cm`), dan zona waktu (misalnya, `5pm london di tokyo`).
- **Matematika Tanggal:** Menghitung perbedaan waktu (misalnya, `hari sampai natal`).

**@calendar (Jadwal Saya)**

![Calendar](https://cdn.zeabur.com/Raycast%20AI/%40calendar.png)

Mengintegrasikan kalender sistem Anda untuk mengelola hari Anda.

- **Bergabung Cepat:** Fitur "pembunuh"—tekan Enter pada acara yang akan datang untuk langsung membuka tautan konferensi video (Zoom, Meet, Teams).
- **Tampilan Agenda:** Lihat daftar rapat dan acara Anda yang akan datang.
- **Manajemen Waktu:** Lihat berapa banyak waktu yang tersisa dalam rapat saat ini atau berapa lama sampai yang berikutnya dimulai.

---

## Jangan Khawatir Tentang Kunci API, Zeabur AI Hub Siap Digunakan.

Meskipun langganan Raycast Pro fantastis, banyak pengguna lebih suka pendekatan "bayar sesuai penggunaan" menggunakan kunci API mereka sendiri, atau hanya ingin kebebasan untuk mengelola beberapa model AI (seperti Gemini, Claude, dan GPT) di satu tempat.

Metode ini memungkinkan **siapa saja** untuk menghubungkan Raycast ke [**Zeabur AI Hub**](https://zeabur.com/models). Ini adalah cara yang kuat untuk menggunakan model premium sesuai keinginan Anda—berpotensi menghemat uang dan memberi Anda akses ke alat AI yang tepat yang Anda butuhkan.

### Langkah 1: Dapatkan Kunci API Zeabur Anda


1. Masuk ke **Dasbor Zeabur**.
2. Navigasi ke halaman **AI Hub**.
3. Hasilkan **Kunci API** baru dan salin untuk digunakan nanti.

### Langkah 2: Buka Pengaturan Raycast


1. Buka bilah pencarian Raycast.

![Raycast AI Step 1](https://cdn.zeabur.com/Raycast%20AI/raycast%20ai%20step%201.png)

2. Ketik `AI` dan pilih **Pengaturan Raycast AI**.
3. Gulir ke bagian bawah panel kanan untuk menemukan **Penyedia Kustom** dan aktifkan.
4. Klik **Tampilkan Konfigurasi Penyedia**. Ini membuka folder konfigurasi di Finder.

![Raycast AI Step 2](https://cdn.zeabur.com/Raycast%20AI/Raycast%20AI%20step%202%20.png)

### Langkah 3: Edit File Konfigurasi `providers.yaml`

![Raycast AI Step 3](https://cdn.zeabur.com/Raycast%20AI/raycast%20ai%20step%203.png)

1. Buka folder `AI` di Finder.
2. Cari `providers.template.yaml` dan buka dengan editor kode (seperti VS Code).
3. Modifikasi konten agar sesuai dengan format di bawah ini (ganti `YOUR_API_KEY` dengan kunci dari Langkah 1):

```yaml
# Template for providers.yaml
#
# You can add any OpenAI API compatible provider to the "providers" list.
# For each provider you must also specify a list of models, along with model abilities.
#
# All fields are required unless marked as optional.
#
# Refer to your provider's API documentation for specific
# details such as model identifiers, capabilities etc
#
# Note: Since the OpenAI API is not a standard we can't guarantee that all
# providers will work correctly with Raycast AI.
#
# To use this template rename as `providers.yaml`
#
providers:
  - id: zeabur_ai_hub
    name: Zeabur AI Hub
    base_url: https://hnd1.aihub.zeabur.ai/ # 也可選擇舊金山節點：https://sfo1.aihub.zeabur.ai/
    api_keys:
      zeabur-ai-hub-key: sk-xxxxxxxxxx
    models:
      - id: claude-sonnet-4-5
        name: "Claude Sonnet 4.5"
        context: 200000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: claude-haiku-4-5
        name: "Claude Haiku 4.5"
        context: 200000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gemini-3-pro-preview
        name: "Gemini 3 Pro Preview"
        context: 2000000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gemini-3-flash-preview
        name: "Gemini 3 Flash Preview"
        context: 2000000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gemini-2.5-pro
        name: "Gemini 2.5 Pro"
        context: 2000000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gemini-2.5-flash
        name: "Gemini 2.5 Flash"
        context: 2000000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gemini-2.5-flash-lite
        name: "Gemini 2.5 Flash Lite"
        context: 2000000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gpt-5
        name: "GPT-5"
        context: 200000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gpt-5-mini
        name: "GPT-5 mini"
        context: 200000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gpt-4.1
        name: "GPT-4.1"
        context: 200000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gpt-4.1-mini
        name: "GPT-4.1 mini"
        context: 200000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gpt-4o
        name: "GPT-4o"
        context: 200000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gpt-4o-mini
        name: "GPT-4o mini"
        context: 200000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gpt-oss-120b
        name: "GPT OSS 120B"
        context: 128000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: false
          system_message:
            supported: true
          tools:
            supported: true
      - id: grok-4-fast-non-reasoning
        name: "Grok 4 Fast"
        context: 128000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: false
      - id: deepseek-v3.2
        name: "DeepSeek v3.2"
        context: 128000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: false
          system_message:
            supported: true
          tools:
            supported: true
      - id: llama-3.3-70b
        name: "Llama 3.3 70B"
        context: 128000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: false
          system_message:
            supported: true
          tools:
            supported: true
      - id: qwen-3-32
        name: "Qwen 3 32B"
        context: 128000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: false
          system_message:
            supported: true
          tools:
            supported: true
      - id: qwen3-next
        name: "Qwen 3 Next 80B"
        context: 128000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: false
          system_message:
            supported: true
          tools:
            supported: true
      - id: kimi-k2-thinking
        name: "Kimi K2 Thinking"
        context: 200000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: false
          system_message:
            supported: true
          tools:
            supported: true
      - id: glm-4.6
        name: "GLM 4.6"
        context: 200000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
      - id: gemini-2.5-flash-image
        name: "Nano Banana"
        context: 200000
        provider: zeabur-ai-hub-key
        abilities:
          temperature:
            supported: true
          vision:
            supported: true
          system_message:
            supported: true
          tools:
            supported: true
```

1. **Simpan dan Ubah Nama:** Simpan file dan ubah namanya menjadi `providers.yaml` (hapus `.template`).

### Langkah 4: Pilih Model Baru

![Raycast AI Step 4](https://cdn.zeabur.com/Raycast%20AI/raycast%20ai%20step%204.png)

Kembali di Raycast, Anda sekarang dapat membuka menu dropdown model di Chat AI dan pilih **Zeabur AI Hub**. Anda sekarang melewati model langganan default dan menggunakan hub yang dikelola sendiri!

![Raycast AI Last Step](https://cdn.zeabur.com/Raycast%20AI/raycast%20ai%20last%20step.png)

---

## Raycast AI vs. Kompetisi

### Raycast AI vs Aplikasi ChatGPT

Aplikasi ChatGPT asli untuk Mac adalah peningkatan dari browser, tetapi masih merupakan "jendela" yang harus Anda kelola.

- **Aplikasi ChatGPT:** Bagus untuk sesi percakapan panjang.
- **Raycast AI:** Dirancang untuk utilitas "masuk dan keluar". Ini memodifikasi teks *di mana Anda berada* (IDE, Email, Slack) daripada memaksa Anda untuk menyalin-tempel ke jendela terpisah.

### Raycast vs. Spotlight

Spotlight mencari file. Raycast menjalankan tindakan. Perbedaannya sangat besar. Setelah Anda menambahkan AI ke Raycast, Spotlight terasa seperti peninggalan masa lalu.

---

## Kesimpulan

Raycast AI mengubah peluncur Mac Anda menjadi mesin produktivitas. Baik Anda pengguna biasa yang mencari jawaban cepat atau pengembang yang menyiapkan pipeline kompleks melalui Zeabur, ini menawarkan tingkat kecepatan yang tidak dapat ditandingi oleh browser web.

**Siap untuk meningkatkan alur kerja Anda?** Unduh Raycast gratis untuk memulai, atau selami fitur Pro untuk membuka potensi penuh AI di Mac Anda.
