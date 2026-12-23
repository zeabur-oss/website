# Zeabur Agent Skills: Coding Agent Anda Kini Bisa Mengelola Server

> Dari Vibe Coding ke Vibe Deploying: pasang satu plugin Claude Code dan Claude Code bisa menyewa server, melakukan deploy aplikasi, mengelola database, dan mengikat domain langsung dari terminal Anda.

<AIHubShutdownNotice />

**TL;DR:** Zeabur Agent Skills adalah sekumpulan Claude Code skills (file instruksi berformat markdown) — setelah terpasang, Claude Code Anda dapat menyewa server, melakukan deploy proyek, mengaktifkan model AI, mengelola database, dan mendaftarkan domain, semuanya tanpa meninggalkan terminal atau membuka satu dashboard pun.

**Glosarium singkat:**
- **Claude Code**: coding agent dari Anthropic
- **Agent Skills**: fitur dari Anthropic — file instruksi markdown yang mengajarkan kemampuan baru kepada Claude Code
- **Zeabur Agent Skills**: sekumpulan Agent Skills buatan kami yang mengajari Claude Code cara mengoperasikan Zeabur

---

## Mengapa coding agent Anda belum bisa melakukan deploy untuk Anda?

Cursor, [Claude Code](https://www.anthropic.com/claude-code), dan GitHub Copilot telah menurunkan hambatan untuk menulis kode lebih rendah dari sebelumnya. Seorang developer solo yang dipadukan dengan coding agent kini dapat menghasilkan dalam hitungan jam apa yang dulu membutuhkan waktu berminggu-minggu bagi sebuah tim. Vibe coding — membangun dengan bahasa alami, melakukan iterasi berdasarkan intuisi — telah menjadi workflow harian bagi semakin banyak developer.

Namun setelah kode selesai ditulis, **semuanya tetap macet secepat dulu**. Per awal 2026, 10.000+ developer di Zeabur sudah menyerahkan deployment dan operasional kepada AI agent, dan jumlahnya terus bertambah.

Agent Anda bisa menulis seluruh sistem ticketing, tapi tidak bisa menyiapkan server untuk Anda — Anda masih harus membuka AWS Console untuk memilih tipe instance, menempelkan environment variable ke dashboard, mengonfigurasi DNS di panel lain lagi, lalu kembali ke terminal untuk memeriksa apakah service benar-benar berjalan. Celah yang belum ditutup AI bukan dalam coding, **melainkan di segala sesuatu yang datang setelahnya**.

Zeabur bukanlah platform deployment lain — Zeabur adalah **AI DevOps Engineer** Anda, peran di setiap tim yang bertanggung jawab untuk menyelesaikan infrastruktur, deployment, dan operasional harian, hanya saja kali ini AI yang melakukan pekerjaannya. Bukan sekadar tombol deploy. Sesuatu yang menilai, melakukan debug, memutuskan, dan bertindak langsung pada infrastruktur Anda.

**Agent Skills** adalah langkah pertama ke arah tersebut — sekumpulan skill yang dibangun di atas [fitur Agent Skills dari Anthropic](https://www.anthropic.com/news/skills) (file instruksi berformat markdown) yang mengajarkan coding agent Anda cara mengoperasikan CLI Zeabur: menyewa server, melakukan deploy aplikasi, mengelola database, mengonfigurasi domain, semuanya melalui percakapan bahasa alami.

---

## Bagaimana cara memasang Zeabur Agent Skills?

Keseluruhannya adalah satu plugin Claude Code (dipasang sekali saja lewat `claude plugin`) yang mengemas 30+ skill individu — masing-masing berupa file SKILL.md yang mengajari Claude Code satu operasi Zeabur tertentu. Tidak perlu mendaftarkan API key, tidak perlu mengurus file konfigurasi, hanya butuh beberapa detik untuk memberi coding agent Anda pengetahuan untuk mengoperasikan Zeabur. [Dokumentasi Zeabur Claude Code Skills](https://zeabur.com/docs/developer/claude-code-skills) mencakup setiap flag CLI dan opsi plugin; berikut adalah jalur instalasi yang akan Anda gunakan sehari-hari:

**Claude Code (direkomendasikan):**

```bash
claude plugin marketplace add zeabur/agent-skills
claude plugin install zeabur@zeabur
```

Anda juga bisa menjalankannya dari dalam Claude Code melalui slash command `/plugin`.

> Sudah terpasang? Perbarui ke versi terbaru: `claude plugin update zeabur@zeabur`

Setelah terpasang Anda tidak perlu memilih apa-apa secara manual — Claude Code akan memindai skills yang ada dan memuat SKILL.md yang relevan begitu bertemu tugas yang cocok. skills hanyalah lapisan know-how: mereka memberi tahu Claude Code kapan harus memanggil perintah `npx zeabur` yang mana, sementara eksekusi sesungguhnya tetap dijalankan oleh Zeabur CLI di mesin Anda.

---

## Apa saja yang bisa dilakukan Zeabur Agent Skills?

Setelah terpasang, Claude Code memperoleh **30+ skill yang dibaca sesuai kebutuhan** — di sinilah vibe deploying (perpanjangan alur bahasa alami dari vibe coding ke deployment, operasional, dan debugging) dimulai. Berikut gambaran singkat seberapa lebar celah antara vibe coding dan vibe deploying:

| Tugas | Cara tradisional | Dengan Agent Skills |
|------|---------------------|-------------------|
| Menyewa server | 5 tab membandingkan harga, setup manual, 15 menit | Satu kalimat, 30 detik |
| Melakukan deploy aplikasi | Menulis Dockerfile + mengonfigurasi CI/CD, 30+ menit | Satu kalimat, 38 detik |
| Menghubungkan AI API | Mendaftar OpenAI + menambahkan kartu + mengelola key | Satu kalimat, dikonfigurasi otomatis |
| Mengelola database | Membuka pgAdmin, menyambungkan, menulis query | Satu kalimat, dijalankan langsung di terminal |
| Membeli + mengikat domain | Berpindah antara 4 antarmuka, 20 menit | Satu kalimat, 2 menit |
| Debugging | SSH + membaca log + menyunting konfigurasi + restart | Satu kalimat, diagnosis dan perbaikan otomatis |

Setiap skenario di bawah ini adalah irisan dari alur yang sama — Claude Code bertransformasi dari coding agent menjadi AI DevOps Engineer, dari vibe coding menjadi vibe deploying.

### Bagaimana cara membandingkan dan menyewa server langsung dari terminal?

Cara tradisional melibatkan pembukaan lima tab browser — AWS, Hetzner, Linode, DigitalOcean — membandingkan spesifikasi dan harga di semuanya, lalu menyiapkan instance secara manual dan mengatur SSH, seluruh prosesnya memakan waktu setidaknya lima belas menit.

Sekarang Anda cukup berkata:
> "Tampilkan opsi server 2 vCPU / 4 GB RAM dari Linode, GCP, dan Hetzner — bandingkan harga dan region yang tersedia"

Claude Code menanyakan paket, region, harga, dan egress dari masing-masing provider secara real time dan menampilkannya untuk Anda. Ketika Anda menemukan yang cocok, kalimat lain seperti "sewa yang Hetzner di Helsinki" akan menyiapkannya — tanpa dashboard, tanpa berpindah tab, hanya terminal.

![Claude Code membandingkan paket dan region server Hetzner, Linode, dan GCP dari terminal](https://cdn.zeabur.com/blogs/zeabur-agent-skills-guide/1.png)

### Bagaimana cara melakukan deploy proyek Claude Code dengan satu kalimat?

Anda baru saja menghabiskan satu sore membangun aplikasi Next.js lengkap dengan Claude Code, dan kini Anda berada di tahap deployment yang secara tradisional mengharuskan Anda mempelajari Docker, menyiapkan pipeline CI/CD, dan mencari tahu build command yang tepat — dengan mudah setengah jam persiapan sebelum apa pun benar-benar berjalan.

Sekarang Anda cukup berkata:
> "Lakukan deploy proyek ini ke server Hetzner saya"

Claude Code otomatis mendeteksi framework, menangani build dan upload, dan **38 detik kemudian aplikasi Anda sudah aktif di `https://my-app.zeabur.app`**. Jika ada masalah pada Dockerfile, Agent Skills akan membuat atau memperbaikinya secara otomatis. Untuk studi kasus vibe-coding hingga produksi secara lengkap, [panduan membangun Next.js + Ghost SEO ini](https://zeabur.com/blogs/vibe-coding-ai-zeabur-nextjs-react-ghost-seo) membahasnya dari awal hingga akhir.

### Bagaimana cara menggunakan GPT-4o dan Claude tanpa mendaftar API key?

Aplikasi Anda memerlukan kemampuan AI tetapi Anda enggan mendaftarkan akun OpenAI lagi, menambahkan kartu kredit, dan mengelola satu set API key tambahan — semuanya berujung pada gangguan lain dalam workflow Anda.

Anda cukup berkata:
> "Aplikasi saya butuh fitur AI, siapkan API-nya untuk saya"

Claude Code mengaktifkan Zeabur AI Hub dan mengonfigurasi secara otomatis environment variable `OPENAI_API_KEY` dan `OPENAI_BASE_URL`, sehingga aplikasi Anda dapat menggunakan OpenAI SDK standar untuk memanggil GPT-4o, Claude, [Gemini](https://deepmind.google/technologies/gemini/), DeepSeek dan lainnya — **tanpa perubahan kode, ditagihkan langsung ke akun Zeabur Anda**. Sebaliknya juga berlaku: [arahkan Claude Code itu sendiri ke AI Hub](https://zeabur.com/blogs/use-claude-code-with-ai-hub) untuk pemakaian token pay-as-you-go, tanpa pengeluaran sia-sia.

### Bagaimana cara melakukan query ke database langsung dari terminal?

Pendekatan tradisional berarti mencari connection string, membuka pgAdmin atau DBeaver, menyambungkan, dan baru akhirnya menulis query — menyiapkan lingkungannya saja sudah memakan beberapa menit.

Sekarang Anda cukup berkata:
> "Apa isi database saya? Tambahkan seorang test user"

Claude Code masuk ke container PostgreSQL Anda, menampilkan daftar tabel, menjalankan INSERT, dan melaporkan hasilnya. Query yang lebih kompleks juga bisa dalam bahasa alami — "tampilkan daftar user yang mendaftar minggu lalu tapi belum pernah membayar", "kelompokkan event dengan durasi lebih dari 5 detik" — Claude menyusun SQL-nya, menjalankannya, dan mengembalikan tabel yang rapi. `mongosh`, `redis-cli`, dan `mysql` semuanya mengikuti pola yang sama — **terminal Anda adalah alat manajemen database Anda**.

### Apa yang terjadi ketika aplikasi Anda mengalami error — apakah agent bisa melakukan debug?

Tengah malam, notifikasi masuk, aplikasi Anda terus mengembalikan 500. Respons tradisionalnya melibatkan SSH ke container, membaca log, menemukan akar masalah, menyunting konfigurasi, dan melakukan restart — seluruh siklus ini memakan waktu setidaknya setengah jam, dengan asumsi Anda ingat semua command yang tepat.

Anda cukup berkata:
> "Aplikasi terus mengembalikan 500, tolong cek"

Claude Code otomatis mengambil log runtime, menunjukkan lokasi error (misalnya, `JWT_SECRET` kosong), mengatur value yang benar, me-restart service, dan menjalankan test untuk mengonfirmasi — **seluruh alur debugging ditangani dalam satu percakapan**.

### Bagaimana cara membeli domain, menyiapkan DNS, dan mengikatnya sekaligus?

Cara tradisionalnya adalah membeli domain di Namecheap, menambahkan A record di panel DNS, kembali ke platform deployment untuk mengikatnya, dan menunggu sertifikat SSL diterbitkan — empat langkah yang tersebar di setidaknya empat antarmuka berbeda.

Anda cukup berkata:
> "Beli myapp.dev dan arahkan ke aplikasi saya"

Claude Code mencari domain yang tersedia, menyelesaikan pendaftaran ($8,99/tahun), menyiapkan DNS record, mengikatnya ke service Anda, dan mengaktifkan SSL — **satu percakapan, empat langkah selesai**.

<BlogSignupCTA
  title="Ingin jadi yang pertama tahu saat skill baru rilis?"
  description="Setiap kali Agent Skills menambahkan skill baru, merilis upgrade besar, atau menghubungkan integrasi baru dengan Claude, Anda yang pertama tahu. Tidak ada yang lain."
  buttonText="Dapatkan update skill"
  note="Satu email konfirmasi, setelah itu hening sampai ada kabar baru."
  surveyId="019da9c2-70d6-0000-a7aa-8afc367124a9"
/>

---

## Apa yang terjadi ketika ada masalah? Seberapa mampu agent dalam melakukan debug?

Skenario di atas semuanya terlihat mulus, tetapi deployment di dunia nyata selalu melibatkan batu sandungan, dan nilai sesungguhnya dari Agent Skills bukan hanya menghemat waktu ketika semuanya berjalan lancar — **melainkan menemukan jawaban ketika tidak**.

Tiga jebakan deployment yang paling umum:

**Port Mismatch — deploy berhasil tapi tidak bisa terhubung**

Aplikasi Anda mendengarkan di port 8080 tetapi proxy default-nya 3000, menghasilkan `dial tcp: connection refused` — ini adalah jebakan paling umum bagi pendatang baru dalam deployment. Diagnostik `port-mismatch` dari Agent Skills otomatis membandingkan port listening aplikasi dengan konfigurasi proxy, menemukan ketidakcocokannya, dan memperbaikinya. Anda cukup berkata "service saya tidak bisa terhubung."

**Startup order — database belum siap ketika aplikasi dimulai**

Aplikasi Anda mencoba menyambung ke PostgreSQL saat startup tetapi container database masih melakukan inisialisasi, sehingga memunculkan `connection refused`. Restart mungkin memperbaikinya sekali, tetapi Anda akan mengalami masalah yang sama pada deploy berikutnya. Kemampuan `startup-order` dari Agent Skills mengenali pola ini dan mengonfigurasi urutan dependensi service yang benar, menyelesaikan masalah dari akarnya alih-alih hanya mencari jalan pintas.

**Migration stuck — service menunjukkan "waiting" tanpa henti**

Aplikasi Anda memerlukan service migrator terpisah untuk menyelesaikan migrasi database sebelum dimulai, tetapi Zeabur tidak mengetahui dependensi ini, sehingga service tetap berada dalam status waiting. Agent Skills mendeteksi pola migration-waiting dan memandu Anda untuk mengonfigurasi service migrator dengan benar atau menjalankan command migrasi langsung di dalam container.

Ini bukan masalah hipotesis — ini adalah kasus nyata yang ditangani tim support Zeabur setiap hari, dan Agent Skills mengubah pengalaman troubleshooting yang terkumpul itu menjadi workflow diagnostik otomatis.

---

## Apa saja isi Zeabur Agent Skills? Peta lengkap 30+ kapabilitas

| Kategori | Skills | Deskripsi |
|----------|--------|-------------|
| **Deployment** | deploy, dockerfile, template-deploy, deployment-logs, template-backup, database, object-storage | Deploy proyek lokal atau repo GitHub, generate Dockerfile otomatis, deploy template marketplace, deploy database / object storage, lihat log |
| **Server** | server-catalog, server-rent, server-list | Jelajahi paket dan harga provider, siapkan server, cek status / reboot / SSH |
| **Manajemen Service** | service-list, service-delete, service-exec, service-metric, restart, update-service | Tampilkan daftar service, exec ke dalam container, cek CPU/Memory, restart, perbarui konfigurasi |
| **Domain & DNS** | domain-url, domain-register, domain-dns, email | Ikat domain, cari dan daftarkan domain, kelola DNS record, konfigurasi Zeabur Email (ZSend) |
| **Environment Variables** | variables | CRUD untuk environment variable |
| **AI Services** | ai-hub | Kelola tenant AI Hub, API key, top-up saldo, cek penggunaan |
| **Projects** | project-create, project-delete | Buat atau hapus project |
| **Templates** | template, template-publish | Tulis dan validasi YAML template, publikasikan ke marketplace |
| **Debugging** | port-mismatch, startup-order, migration, auth | Perbaiki port mismatch, urutan startup service, migrasi yang macet, masalah autentikasi |

Ke-30+ skill tersedia sebagai open source di [github.com/zeabur/agent-skills](https://github.com/zeabur/agent-skills) (MIT). Ada skill yang Anda butuhkan tapi belum ada, atau punya ide perbaikan? Kami menyambut PR dari komunitas.

---

## Apa arti Zeabur Agent Skills bagi Anda?

Bentuk tim yang berbeda, titik masuk yang berbeda — dua jalur berikut paralel, bukan tangga upgrade.

### Self-Serve Builder: tim Anda memiliki engineer dan hanya ingin deployment diurus

Anda mungkin seorang developer full-stack solo atau startup AI kecil beranggotakan tiga hingga lima orang — bagaimanapun juga, **seseorang di tim Anda bisa menulis kode, tetapi tidak ada yang sebaiknya menghabiskan waktunya untuk DevOps**.

Anda menjalankan beberapa proyek sekaligus, masing-masing memerlukan siklus "provisioning → konfigurasi → deploy → ikat domain" tersendiri, dan setiap menit yang dihabiskan untuk infrastruktur adalah satu menit yang tidak dihabiskan untuk produk. Agent Skills memungkinkan Anda menyerahkan seluruh proses itu ke AI — satu percakapan per proyek, dan langganan Team Plan mencakup seluruh tim.

Hitung-hitungannya: server Hetzner $9/bulan, domain $8,99/tahun, AI Hub secara pay-as-you-go — total tagihan infrastruktur lengkap untuk sebuah MVP tetap berada nyaman di bawah $15/bulan. Seorang junior DevOps engineer bergaji beberapa ribu per bulan. Jam-jam yang Anda habiskan secara pribadi di dalam dashboard tidak muncul di invoice mana pun, tetapi Anda sudah tahu angka itu tidak kecil.

### Enterprise Client: masalahnya spesifik, tetapi tidak ada engineer di tim

Anda dapat menyebutkan masalahnya dalam satu kalimat — otomatiskan alur layanan pelanggan, gantikan spreadsheet pelaporan internal, ubah data penjualan menjadi dashboard langsung — tetapi tidak ada anggota tim Anda yang menjalankan `npx` atau membaca output terminal. Hingga saat ini, kebutuhan semacam itu memiliki dua jalur: mengantre di belakang IT, atau mengerjakannya secara outsource sebagai proyek bernilai enam digit.

30+ skill di atas? Anda tidak perlu mempelajarinya. Agent Skills tidak hanya mengubah workflow engineering — ia mengubah cara Zeabur menghadirkan layanan Enterprise. Sebulan sekali, Anda menjalani workshop setengah hari bersama seorang Forward Deployed Engineer (FDE — peran asal Palantir, seorang engineer yang menjalankan produk langsung di lingkungan klien). Anda membawa kebutuhannya. FDE menjalankan terminalnya secara live dengan Agent Skills. Produknya sudah berjalan di domain Anda sebelum hari berakhir. Bukan "serahkan spesifikasinya, tunggu tiga bulan" — melainkan versi pertama yang berfungsi dalam setengah hari.

Ini bukan outsourcing proyek — infrastruktur, repo, dan akun semuanya tetap di sisi Anda. Tugas FDE adalah menghubungkan agent ke bahasa bisnis Anda, bukan menulis kode untuk Anda. Setelah satu atau dua siklus, tim operasional Anda akan mengemudikan agent-nya sendiri untuk iterasi harian, sehingga Anda tidak terjebak menunggu seseorang mengubah satu baris kode.

---

## Bagaimana Zeabur Agent Skills membawa Anda dari nol ke produksi dalam satu percakapan?

Salin langsung ini ke Claude Code Anda:

```
Sewakan saya server 2 vCPU / 4 GB di Hetzner Helsinki, lalu lakukan deploy proyek saya saat ini ke sana.
Setelah deployment, aktifkan AI Hub untuk akses API, tambahkan kapabilitas pengiriman email, beli myapp.dev
dan ikat ke service-nya, dan terakhir deploy database PostgreSQL yang terhubung ke aplikasi saya.
```

Claude Code mengeksekusi secara berurutan: menyiapkan server ($9/bulan) → mendeteksi framework dan melakukan deploy → mengaktifkan AI Hub dan mengatur environment variable → membuat Zeabur Email dan menyuntikkan kredensial SMTP → mendaftarkan domain, mengonfigurasi DNS dan SSL → melakukan deploy database dan otomatis menghubungkan `DATABASE_URL`.

**Total biaya:** Server $9/bulan + domain $8,99/tahun. Satu pesan, nol dashboard.

---

## Bagaimana cara memulai Zeabur Agent Skills?

```bash
claude plugin marketplace add zeabur/agent-skills && claude plugin install zeabur@zeabur
```

Setelah terpasang, buka Claude Code dan mulailah berbicara dengan infrastruktur Anda. Demo kapabilitas lengkap dan pustaka contoh tersedia di [zeabur.com/skills](https://zeabur.com/skills).

<BlogSignupCTA
  title="Skills sudah terpasang? Deploy layanan pertama Anda"
  description="Satu percakapan untuk menyewa server, deploy, dan kelola database — Free Plan untuk mulai, Team Plan saat tim Anda tumbuh."
  buttonText="Mulai gratis"
  note="Tanpa kartu kredit."
  secondaryHref="/pricing"
  secondaryText="Perlu skala tim? Lihat paket"
/>
