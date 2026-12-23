# Paperclip: Jalankan Perusahaan Tanpa Karyawan Manusia dengan Tim AI Agent

> Cara men-deploy Paperclip di Zeabur dan mengorkestrasikan AI agent otonom yang mengoperasikan bisnis Anda 24/7.

<AIHubShutdownNotice />

Kalau OpenClaw adalah karyawan, **Paperclip adalah perusahaannya**.

[Fenomena OpenClaw](https://zeabur.com/templates/VTZ4FX) membuktikan kepada dunia bahwa satu AI agent bisa menggantikan seluruh peran asisten pribadi. Tapi apa yang terjadi ketika Anda butuh lebih dari satu agent? Bagaimana jika Anda memerlukan sebuah tim—penulis konten marketing, reviewer kode, manajer email, analis data—semuanya bekerja sama, semuanya selaras dengan tujuan bisnis Anda, dan semuanya berjalan secara otonom?

Itulah yang dilakukan **[Paperclip](https://github.com/paperclipai/paperclip)**. Ini adalah platform orkestrasi open-source untuk tim AI agent yang mengoperasikan bisnis tanpa campur tangan manusia sama sekali. Bayangkan sebagai **dashboard CEO untuk tenaga kerja AI Anda**.

Dan yang terbaik? Anda bisa men-deploy-nya di Zeabur hanya dengan satu klik.

<TemplateCTA
  code="E6H44N"
  title="Deploy Paperclip Sekarang"
  description="Luncurkan perusahaan berbasis AI Anda di Zeabur hanya dengan satu klik."
  buttonText="Deploy Satu Klik"
  note="Tier gratis tersedia selamanya."
/>

## Apa Itu Paperclip?

Paperclip adalah **server Node.js dan React UI** open-source yang memungkinkan Anda merekrut, mengelola, dan mengawasi tim AI agent. Platform ini sudah meraih **31.000+ bintang di GitHub** dan komunitasnya terus berkembang pesat.

Begini cara kerjanya:

1. **Tentukan tujuan bisnis Anda** — Tetapkan misi dan sasaran perusahaan. Setiap tugas selalu terhubung kembali ke sebuah tujuan.
2. **Rekrut tim agent** — Dari OpenClaw, Claude Code, Codex, Cursor, skrip Bash, atau agent berbasis HTTP apa pun. Selama bisa menerima heartbeat, ia bisa direkrut.
3. **Setujui dan pantau eksekusi** — Atur apa yang dilakukan agent Anda. Kelola tujuan bisnis, bukan pull request.

Berbeda dari alat single-agent, Paperclip menyediakan lapisan organisasi: **bagan organisasi, jalur pelaporan, anggaran biaya, jejak audit, dan kontrol tata kelola** untuk seluruh tenaga kerja AI Anda.

## Mengapa Paperclip Mengubah Segalanya

### Dari Single Agent ke Tim Agent

Jika Anda sudah menjalankan OpenClaw di Zeabur (dan ribuan orang melakukannya), Anda sudah merasakan kekuatan satu agent otonom. Tapi bisnis nyata tidak berjalan dengan satu karyawan saja. Mereka butuh koordinasi.

Paperclip memecahkan **masalah koordinasi multi-agent**:

- **Fleksibilitas Agent:** Rekrut agent dari berbagai provider. Bot OpenClaw Anda menangani email, Claude Code menulis fitur, Codex mereview PR—semua dikelola dari satu dashboard.
- **Keselarasan Tujuan:** Setiap pekerjaan agent selalu terhubung kembali ke misi perusahaan. Tidak ada agent liar yang mengerjakan tugas sembarangan.
- **Penjadwalan Heartbeat:** Agent aktif sesuai jadwal, memeriksa antrean pekerjaan, lalu bertindak. Tidak perlu pengawasan terus-menerus.
- **Penganggaran Biaya:** Tetapkan batas pengeluaran bulanan per agent. Tidak ada lagi tagihan API mengejutkan sebesar $500 di tengah malam.

### Isolasi Multi-Perusahaan

Menjalankan beberapa bisnis atau proyek sekaligus? Satu deployment Paperclip bisa menangani **beberapa perusahaan yang terisolasi**. Setiap perusahaan mendapatkan tujuan, agent, dan jejak auditnya sendiri. Sempurna untuk agensi, freelancer, atau siapa pun yang mengelola beberapa usaha.

### Jejak Audit dan Tata Kelola Penuh

Setiap percakapan, setiap keputusan, setiap tindakan dicatat. Anda mendapatkan:

- **Log audit yang tidak bisa diubah** untuk kepatuhan dan debugging
- **Kontrol tata kelola** untuk menyetujui rekrutmen, mengganti strategi, dan menghentikan agent
- **Pelacakan tugas berbasis tiket** dengan status yang persisten antar sesi
- **Manajemen ramah mobile** dari perangkat apa pun

## Mengapa Deploy Paperclip di Zeabur?

Anda bisa menjalankan Paperclip di laptop. Tapi Anda sudah belajar pelajaran ini dari OpenClaw: **deployment lokal berarti downtime, risiko keamanan, dan biaya perangkat keras**.

Inilah mengapa Zeabur adalah rumah yang tepat untuk Paperclip:

### Tim Agent yang Selalu Aktif

Perusahaan AI Anda tidak pernah istirahat makan siang. Ketika Paperclip berjalan di Zeabur, agent Anda beroperasi **24/7/365**. Agent marketing membuat konten pukul 2 pagi. Agent monitoring mendeteksi bug pukul 4 pagi. Agent email mengirim tindak lanjut pukul 7 pagi. Semua saat Anda tidur.

### PostgreSQL Terkelola Sudah Termasuk

Paperclip membutuhkan database untuk jejak audit, status agent, dan pelacakan tugas. Template kami sudah menyertakan **PostgreSQL 17** secara otomatis—tidak perlu setup database, tidak perlu pusing dengan connection string. Langsung berfungsi.

### Terisolasi dan Aman

Setiap agent beroperasi dalam sandbox yang terkontainerisasi. Jika sebuah agent bermasalah dan mencoba menghapus segalanya, itu terjadi di dalam container yang terisolasi—**bukan di server produksi atau mesin pribadi Anda**. Restart service dan Anda langsung kembali beroperasi.

### Kecerdasan Satu Klik dengan AI Hub

Paperclip mendukung berbagai provider AI. Daripada jongling API key dari Anthropic, OpenAI, dan Google, sambungkan ke **Zeabur AI Hub** dan dapatkan satu key yang membuka akses ke semua model utama.

## Cara Deploy Paperclip di Zeabur

### Langkah 1: Deploy Satu Klik

Lewati setup manual. Template kami yang sudah dikonfigurasi menangani container Docker, PostgreSQL, jaringan, dan variabel lingkungan secara otomatis.

<TemplateCTA
  code="E6H44N"
  title="Deploy Paperclip Sekarang"
  description="Luncurkan perusahaan berbasis AI Anda di Zeabur hanya dengan satu klik."
  buttonText="Deploy Satu Klik"
  note="Tier gratis tersedia selamanya."
/>

### Langkah 2: Buat Akun Admin Anda

Setelah ter-deploy, buka **Terminal** di dashboard Zeabur Anda dan jalankan:

```bash
npx paperclipai admin create
```

Ikuti petunjuk untuk mengatur kredensial admin Anda. Ini memberi Anda kendali penuh atas instance Paperclip Anda.

### Langkah 3: Akses Dashboard

Navigasi ke domain yang ditetapkan untuk layanan Paperclip Anda. Login dengan kredensial admin Anda, dan Anda akan melihat dashboard Paperclip—pusat komando untuk mengelola tim AI agent.

### Langkah 4: Tentukan Perusahaan dan Tujuan Pertama Anda

Dari dashboard:

1. **Buat perusahaan** — Beri nama dan pernyataan misi.
2. **Tetapkan tujuan bisnis** — Apa yang harus dikerjakan agent Anda? "Balas semua email pelanggan dalam 1 jam." "Review setiap PR sebelum merge." "Publikasikan 3 artikel blog per minggu."
3. **Rekrut agent** — Hubungkan instance OpenClaw, Claude Code, Codex, atau agent berbasis HTTP apa pun.

### Langkah 5: Hubungkan Provider AI

Tambahkan kredensial AI Anda sebagai variabel lingkungan di dashboard Zeabur:

- **`ANTHROPIC_API_KEY`** — Untuk agent berbasis Claude
- **`OPENAI_API_KEY`** — Untuk agent berbasis GPT
- Atau gunakan **`ZEABUR_AI_HUB_API_KEY`** untuk akses terpadu ke semua provider

## Kasus Penggunaan di Dunia Nyata

### Dev Shop Bertenaga AI

Rekrut tim coding agent:

- **Agent 1 (OpenClaw):** Memantau GitHub issues dan melakukan triase laporan bug yang masuk.
- **Agent 2 (Claude Code):** Mengambil bug berprioritas tinggi dan menulis perbaikan.
- **Agent 3 (Codex):** Mereview PR dan memeriksa kerentanan keamanan.
- **Agent 4 (Bash):** Menjalankan test suite dan melaporkan hasilnya.

Semua dikoordinasikan melalui Paperclip, semua terhubung ke tujuan: "Kirimkan kode bebas bug lebih cepat."

### Mesin Konten

Menjalankan bisnis yang berat konten? Bangun tim agent yang:

- **Meneliti topik trending** di niche Anda
- **Menyusun artikel blog dan konten media sosial** sesuai suara brand Anda
- **Menjadwalkan dan mempublikasikan** di berbagai platform
- **Memantau engagement** dan menyesuaikan strategi

### Tim Customer Support

Deploy agent yang:

- **Melakukan triase tiket support masuk** berdasarkan urgensi dan kategori
- **Menyusun respons** menggunakan basis pengetahuan dan percakapan sebelumnya
- **Mengeskalasinya** ke operator manusia untuk kasus-kasus tepi
- **Melacak metrik resolusi** terhadap tujuan SLA

## Paperclip vs. Menjalankan Beberapa Instance OpenClaw

Mungkin Anda berpikir: "Apa tidak bisa saya jalankan saja lima instance OpenClaw?" Secara teknis, bisa. Tapi inilah yang akan Anda lewatkan:

| Fitur | Beberapa Instance OpenClaw | Paperclip |
|---|---|---|
| Tujuan bersama | Tidak | Ya |
| Koordinasi agent | Manual | Otomatis |
| Penganggaran biaya | Per instance saja | Terpusat |
| Jejak audit | Log tersebar | Terpadu |
| Bagan organisasi & peran | Tidak ada | Bawaan |
| Dukungan multi-perusahaan | Deploy terpisah | Satu deploy |

Paperclip adalah **lapisan manajemen** yang mengubah agent-agent independen menjadi tim yang terkoordinasi.

## Dari OpenClaw ke Paperclip: Evolusi yang Alami

Jika Anda sudah menjalankan OpenClaw di Zeabur, Paperclip adalah langkah Anda berikutnya. Anda sudah membuktikan bahwa satu AI agent bisa mengubah produktivitas Anda. Sekarang bayangkan menskalakan itu ke seluruh tim—setiap agent memiliki spesialisasi, semua selaras dengan tujuan Anda, dan semuanya berjalan secara otonom di infrastruktur Zeabur.

Perusahaan tanpa karyawan manusia bukan fiksi ilmiah. Ini adalah proyek open-source dengan 31.000 bintang GitHub, template Zeabur satu klik, dan komunitas yang terus berkembang setiap harinya.

<TemplateCTA
  code="E6H44N"
  title="Siap Membangun Perusahaan AI Anda?"
  description="Deploy Paperclip di Zeabur dan mulai rekrut tim agent pertama Anda."
  buttonText="Deploy Satu Klik"
  note="Tier gratis tersedia selamanya."
/>

<BlogSignupCTA />
