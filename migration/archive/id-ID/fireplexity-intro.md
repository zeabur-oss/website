# Fireplexity: Jawaban Sumber Terbuka untuk Pencarian Berbasis AI

> Terapkan dan sesuaikan mesin jawaban AI Anda sendiri dengan Fireplexity dan Zeabur.

### Fireplexity: Jawaban Sumber Terbuka untuk Pencarian Berbasis AI

Bosan menyaring tautan tanpa henti untuk menemukan jawaban sederhana? Fireplexity hadir untuk mengubahnya. Sebagai "mesin jawaban" sumber terbuka, ia memberikan jawaban langsung yang diringkas untuk pertanyaan Anda, lengkap dengan kutipan dari sumbernya. Ini adalah alternatif yang kuat untuk alat seperti Perplexity AI, dengan perbedaan utama: Anda dapat menghostingnya sendiri, memberi Anda kendali penuh atas data Anda dan cara kerjanya.

Dibuat oleh tim di belakang layanan web scraping Firecrawl, Fireplexity dirancang untuk pengembang dan siapa saja yang ingin membuat pengalaman pencarian AI khusus.

**Fitur Inti:**

- **Sumber Terbuka dan Self-Hosted:** Anda mendapatkan seluruh basis kode, memungkinkan kustomisasi lengkap dan kebebasan untuk menjalankannya di server Anda sendiri.
- **Pencarian Web Real-Time:** Menggunakan API Firecrawl, Fireplexity mengikis web secara real-time untuk memberikan informasi terkini yang tersedia.
- **Jawaban yang Disintesis AI dengan Kutipan:** Ia menggunakan model AI seperti GPT-4o-mini untuk menghasilkan jawaban yang jelas, dengan setiap informasi ditautkan kembali ke sumbernya untuk verifikasi yang mudah. Anda bahkan dapat menukar model lain yang kompatibel dengan OpenAI.
- **Cepat dan Mudah Dikerahkan:** Dengan tumpukan teknologi modern, Anda dapat membuat dan menjalankan mesin jawaban Anda sendiri dalam hitungan menit.

**Apa yang Dapat Anda Lakukan Dengannya?**

Kemungkinannya sangat luas. Anda dapat membangun pencarian internal yang kuat untuk basis pengetahuan perusahaan Anda, membuat alat penelitian khusus untuk bidang tertentu, atau bahkan mengembangkan mesin pencari khusus untuk komunitas Anda. Singkatnya, Fireplexity memberi Anda kekuatan untuk membangun pengalaman pencarian cerdas dan disesuaikan Anda sendiri.

## Cara Menerapkan Fireplexity di Zeabur: Panduan Lengkap

Zeabur adalah platform ramah pengembang yang memungkinkan Anda menerapkan aplikasi dengan sedikit usaha. Dalam panduan ini, saya akan memandu Anda menerapkan templat Fireplexity di Zeabur dalam langkah-langkah sederhana.

### Prasyarat

- Akun Zeabur
- Kunci API Groq
- Kunci API Firecrawl

### Langkah 1: Memulai dengan Zeabur

Pertama, buat akun di Zeabur jika Anda belum memilikinya. Zeabur menawarkan antarmuka yang ramah pengguna di mana Anda dapat menerapkan berbagai aplikasi tanpa berurusan dengan konfigurasi yang rumit.

### Langkah 2: Terapkan Templat Fireplexity

- Temukan templat Fireplexity di pasar templat Zeabur
- Ketuk tombol "Deploy" untuk memulai proses penerapan
- Ikuti petunjuk di layar untuk melanjutkan penerapan

![Screenshot 2025-09-09 at 9.09.55 AM.png](attachment:b0aa5880-a4aa-4bdc-bc7a-acaad64697ea:Screenshot_2025-09-09_at_9.09.55_AM.png)

### Langkah 3: Siapkan Kunci API Groq

Anda perlu menyiapkan kunci API Groq Anda agar Fireplexity berfungsi dengan baik:

- Buka https://console.groq.com/home dan daftar untuk sebuah akun
  ![Screenshot 2025-09-08 at 3.36.46 PM.png](attachment:adc99549-5d46-4070-af6c-c4b436151ae9:Screenshot_2025-09-08_at_3.36.46_PM.png)
- Setelah masuk, buat kunci API Groq Anda sendiri melalui dasbor
  ![Screenshot 2025-09-08 at 3.38.19 PM.png](attachment:9a29efbb-9b0d-4b60-9d56-32f6d405a82a:Screenshot_2025-09-08_at_3.38.19_PM.png)
- Salin kunci API karena Anda akan membutuhkannya selama penyiapan Fireplexity di Zeabur

### Langkah 4: Siapkan Kunci API Firecrawl

Demikian pula, Anda perlu menyiapkan kunci API Firecrawl:

- Buat akun baru di Firecrawl melalui halaman pendaftaran mereka
  ![Screenshot 2025-09-08 at 3.32.57 PM.png](attachment:d14f6f25-016d-4ea8-9242-69e505b3c55c:Screenshot_2025-09-08_at_3.32.57_PM.png)
- Navigasikan ke panel kiri dasbor pengguna Anda dan temukan tombol "API keys"
  ![Screenshot 2025-09-08 at 3.33.13 PM.png](attachment:16fd3325-fb81-40e7-815e-725d61840b28:Screenshot_2025-09-08_at_3.33.13_PM.png)
- Hasilkan dan salin kunci API Firecrawl Anda
  ![Screenshot 2025-09-08 at 3.33.18 PM.png](attachment:7fc1753f-a7fd-43d5-b25d-8de38c18ff13:Screenshot_2025-09-08_at_3.33.18_PM.png)

### Langkah 5: Konfigurasikan Penerapan Anda

Setelah mendapatkan kedua kunci API:

- Kembali ke penyiapan penerapan Zeabur Anda
- Masukkan kunci API Groq dan Firecrawl saat diminta
- Konfigurasikan pengaturan tambahan apa pun sesuai kebutuhan untuk kasus penggunaan spesifik Anda
  ![Screenshot 2025-09-08 at 3.30.47 PM.png](attachment:b4501226-b4eb-4212-83c7-64e7ddfe1618:Screenshot_2025-09-08_at_3.30.47_PM.png)

### Langkah 6: Selesaikan Penerapan

Setelah semua konfigurasi diatur:

- Selesaikan proses penerapan
  ![Screenshot 2025-09-08 at 3.41.29 PM.png](attachment:26e0b51d-51a8-4042-8b79-23a13c489227:Screenshot_2025-09-08_at_3.41.29_PM.png)
- Zeabur akan secara otomatis menangani proses penerapan, termasuk membangun dan menghosting instance Fireplexity Anda
- Tunggu hingga penerapan selesai - ini biasanya hanya memakan waktu beberapa menit
  ![Screenshot 2025-09-08 at 9.54.36 PM.png](attachment:e9867b18-0dd6-4c49-9da4-a176ddb594e0:Screenshot_2025-09-08_at_9.54.36_PM.png)

### Langkah 7: Akses Instance Fireplexity Anda

Setelah penerapan berhasil:

- Zeabur akan memberi Anda URL untuk mengakses instance Fireplexity Anda

![Screenshot 2025-09-08 at 9.54.28 PM.png](attachment:cd479b9a-3681-4251-b378-628206f13f83:Screenshot_2025-09-08_at_9.54.28_PM.png)

- Anda dapat secara opsional mengonfigurasi domain khusus melalui sistem manajemen domain Zeabur

![Screenshot 2025-09-09 at 9.20.20 AM.png](attachment:2fdeaca1-4ee8-4c0a-98fe-6fee5bf87b73:Screenshot_2025-09-09_at_9.20.20_AM.png)

### Langkah 8: Mulai Menggunakan Fireplexity

- Sekarang Anda dapat mengakses Fireplexity melalui [Zeabur.com](http://Zeabur.com)

![Screenshot 2025-09-08 at 9.54.46 PM.png](attachment:c9abd76b-4e16-42cf-85a4-8e5050a97df5:Screenshot_2025-09-08_at_9.54.46_PM.png)

- Anda dapat mencari konten menggunakan API Firecrawl untuk web scraping dan melihat hasil yang dihasilkan oleh Groq

![Screenshot 2025-09-08 at 9.55.32 PM.png](attachment:c4adac7e-01d9-4709-815c-14f18eb572e5:Screenshot_2025-09-08_at_9.55.32_PM.png)

### Manfaat Menerapkan di Zeabur

Zeabur menawarkan beberapa keuntungan untuk penerapan Fireplexity Anda:

- Penskalaan otomatis berdasarkan permintaan
- CI/CD bawaan tanpa konfigurasi yang rumit
- Model harga bayar hanya untuk yang Anda gunakan
- Manajemen domain yang sederhana
//./?>   .,,..                                  t6fcrc ftf - Manajemen file melalui GUI konsol web

**Pengalaman Pengembang**

- Dasbor intuitif untuk mengelola proyek dan layanan
- Log penerapan dan pemantauan status real-time
- Pembuatan domain otomatis untuk aplikasi web
- Dukungan untuk beberapa bahasa pemrograman (Node.js, Python, Go, PHP, Rust, .NET, dan lainnya)

**Infrastruktur Fleksibel**

- Kluster bersama dengan model harga bayar sesuai penggunaan
- Opsi untuk menghubungkan server khusus Anda sendiri untuk harga tetap
- Wilayah global tersedia untuk kinerja optimal

**Harga Hemat Biaya**

- Paket pengembang: $5/bulan + biaya berbasis penggunaan untuk sumber daya bersama
- Server khusus: Harga bulanan tetap untuk biaya yang dapat diprediksi
- Bayar hanya untuk yang benar-benar Anda gunakan

**Pustaka Templat yang Kaya**

- Templat yang telah dikonfigurasi sebelumnya untuk layanan populer (database, alat yang dihosting sendiri)
- Penerapan cepat layanan seperti PostgreSQL, MySQL, n8n, Supabase, dan lainnya
- Tidak perlu mengonfigurasi pengaturan yang rumit secara manual

**Skalabilitas & Keandalan**

- Penskalaan otomatis berdasarkan permintaan
- Pemantauan dan pemeriksaan kesehatan bawaan
- Manajemen infrastruktur profesional

**Kesederhanaan & Kecepatan**

- Terapkan langsung dari repositori GitHub atau kode sumber yang diunggah
- Deteksi kerangka kerja otomatis dan pembuatan Dockerfile
- Penerapan sekali klik dengan konfigurasi minimal yang diperlukan

Baik Anda menerapkan situs web statis sederhana, aplikasi tumpukan penuh yang kompleks, atau memerlukan layanan pendukung seperti database, Zeabur merampingkan seluruh proses penerapan sehingga Anda dapat fokus membangun daripada mengelola infrastruktur.

Dengan langkah-langkah ini, Anda seharusnya memiliki instance Fireplexity yang berfungsi penuh yang berjalan di platform Zeabur. Seluruh proses dirancang agar mudah, memungkinkan Anda untuk fokus menggunakan Fireplexity daripada mengelola infrastruktur penerapannya.
