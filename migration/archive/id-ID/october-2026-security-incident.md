# Insiden keamanan Zeabur Oktober 2026 (laporan awal)

> Penyerang menyusup ke klaster bersama dan Dedicated Server GCP, serta membaca variabel lingkungan yang disimpan di database platform Zeabur. Artikel ini menjelaskan apa yang terjadi, data apa yang terdampak, apa yang telah kami lakukan, dan apa yang perlu Anda lakukan.

**Semua waktu dalam artikel ini menggunakan Waktu Universal Terkoordinasi (UTC). Investigasi masih berjalan, dan artikel ini akan diperbarui sesuai perkembangannya.**

## Ringkasan

- **Apa yang terjadi:** Pada 14–15 Oktober 2026, penyerang memakai kredensial internal Zeabur yang bocor untuk menyusup ke klaster bersama, sebagian Dedicated Server, dan sistem internal Zeabur, hingga akhirnya membaca database platform.
- **Titik masuk yang sudah ditutup:** Token admin klaster, kunci AWS dan GCP, serta node jaringan internal yang dipakai penyerang telah dicabut atau dihapus, dan akses SSH publik ke antarmuka admin dan server telah diblokir. Semua pengguna telah dikeluarkan dari sesi login, dan semua token akses platform telah dicabut. Menurut catatan yang ada, aktivitas terakhir penyerang terjadi pada 15 Oktober pukul 21:05.
- **Siapa yang terdampak:** Terutama **layanan di klaster bersama** dan **Dedicated Server GCP**. Variabel lingkungan yang disimpan di database platform Zeabur juga ikut dibaca; untuk proyek yang setelah Agustus telah mengikuti panduan dan memigrasikan variabel lingkungannya ke Dedicated Server sendiri, variabel tersebut tidak termasuk dalam cakupan pembacaan database platform.
- **Apa yang perlu Anda lakukan:** Data yang sudah bocor masih dapat disalahgunakan. Ganti semua kata sandi dan kunci yang disimpan di Zeabur, meskipun Anda sudah menggantinya setelah insiden Agustus. Langkah-langkahnya ada di [Apa yang perlu Anda lakukan](#user-actions).
- **Akar masalah:** Akar masalah insiden ini ada di Zeabur: kredensial admin berumur panjang disimpan dalam teks biasa dan dapat dipakai dari internet publik. Lihat [Mengapa ini terjadi](#root-causes).
- **Kaitan dengan insiden Agustus:** Rotasi pada Agustus tidak mencakup kredensial yang dipakai kali ini; proyek yang telah memigrasikan variabel lingkungannya sesuai panduan Agustus terhindar dari kebocoran database platform. Lihat [Kaitan dengan insiden Agustus](#august-relation).

**Istilah dalam artikel ini:** "Terkonfirmasi" berarti ada log yang mencatatnya secara langsung; "Dinilai" berarti waktu dan isinya cocok, tetapi tidak ada catatan langsung; "Tidak dapat dikonfirmasi" berarti tidak ada catatan yang dapat diperiksa, dan kami selalu memperlakukannya sebagai sudah bocor; "Hipotesis" berarti penjelasan yang mungkin dan hanya didukung bukti tidak langsung, yang dikumpulkan di [Hipotesis yang belum terbukti](#hypotheses).

<div id="what-happened" />

## Apa yang terjadi

Penyerang menempuh dua jalur, yang akhirnya bertemu di jaringan internal Zeabur.

**Jalur A: klaster bersama dan AWS**

1. Sejak 14 Oktober pukul 01:36, penyerang memakai kunci AWS internal Zeabur, dan sejak pukul 01:40 memakai token admin klaster bersama. Kredensial ini disimpan dalam teks biasa di repositori konfigurasi privat Zeabur. Bagaimana penyerang memperolehnya saat ini **tidak dapat dikonfirmasi**; kami menduga hal ini berkaitan dengan kunci privat GitHub App yang bocor dalam insiden Agustus, lihat [Hipotesis yang belum terbukti](#hypotheses).
2. Antarmuka admin klaster bersama saat itu terbuka ke internet publik, dan token admin tidak memiliki masa berlaku. Karena itu, penyerang dapat mengakses klaster bersama di 9 region dari luar.
3. Sejak pukul 01:51, penyerang membaca sebagian rahasia sistem. Sejak pukul 12:39, cakupannya meluas ke pengaturan dan rahasia semua layanan, termasuk variabel lingkungan. Di region yang memiliki catatan pembacaan lengkap, pembacaan isinya terkonfirmasi; di region lain catatannya tidak ada, dan kami memperlakukannya sebagai sudah bocor.
4. Sejak pukul 13:40, penyerang menjalankan perintah baca di dalam container database milik pengguna. Awalnya beberapa new-api/one-api, lalu sejak pukul 15:41 membaca n8n secara massal, sejak pukul 16:50 membaca sebagian PostgreSQL tabel demi tabel, dan perintah terakhir tercatat pukul 17:04. Secara keseluruhan, penyerang menjalankan perintah di 865 layanan database, tetapi tidak semua perintah berhasil.
5. Penyerang memakai kunci lain di klaster yang hak aksesnya berlebih untuk membaca cadangan sebuah klaster lama (**Dinilai**). Cadangan itu berisi kunci yang dapat membaca layanan pengelolaan rahasia Zeabur.
6. Pada 15 Oktober pukul 14:52 hingga 16:51, penyerang membaca sekitar 53 rahasia produksi (**Terkonfirmasi**). Di antaranya kredensial admin jaringan internal, akun database platform, dan kunci privat GitHub App.

**Jalur B: Dedicated Server GCP**

1. Sejak 14 Oktober pukul 13:40, penyerang login sebagai root ke Dedicated Server yang dikelola Zeabur di GCP, sebanyak 101 server.
2. Konfigurasi inisialisasi server-server ini menyimpan kata sandi root dalam teks biasa. Penyerang memegang sebuah kunci GCP lama yang dapat membaca konfigurasi tersebut. Kami **menilai** penyerang memperoleh kata sandi itu dengan kunci tersebut.
3. Sejak 15 Oktober pukul 14:26, penyerang memakai kunci GCP lama untuk mengubah konfigurasi server dan menambahkan kunci SSH miliknya. Pukul 15:05, penyerang memperoleh lagi sebuah kunci GCP produksi dari layanan pengelolaan rahasia. Setelah kami menonaktifkan kunci lama pukul 17:17, penyerang beralih ke kunci ini pukul 17:28 untuk kembali menambahkan kunci SSH, dan kami juga menonaktifkannya pukul 17:31. Login pertama ke server GCP pada 14 Oktober terjadi lebih awal daripada catatan pembacaan rahasia produksi pertama yang diketahui pada 15 Oktober; yang kedua tidak dapat disebut sebagai titik awal yang pertama.
4. Sebelumnya, pada 1–5 September, sumber yang tidak diketahui sudah login dengan kata sandi root ke kelompok server yang sama, sekitar 98 server pada 5 September saja. Apakah ini penyerang yang sama saat ini **tidak dapat dikonfirmasi**.

**Kedua jalur bertemu**

1. Pada 15 Oktober pukul 15:30, di salah satu server GCP yang disusupi, penyerang memakai kredensial admin jaringan internal yang diperoleh dari Jalur A untuk menggabungkan sebuah node ke jaringan internal Zeabur.
2. Aturan jaringan internal mengizinkan node seperti ini terhubung ke database platform. Pukul 16:10 hingga 16:47, penyerang membaca database platform dengan akun internal baca-saja (**Terkonfirmasi**). Kami mencocokkan catatan koneksi di kedua sisi jaringan internal dengan log database. Ke-29 koneksi database selama periode ini semuanya dapat dikaitkan dengan node tersebut, dan login serta kueri di dalam koneksi itu dapat ditelusuri satu per satu, dengan total 8.903 catatan operasi. 3. Pukul 17:58, kami menghapus node tersebut.

<ConvergingChain
  title="Jalur insiden"
  description="Kedua jalur bertemu di jaringan internal. Di samping setiap panah tertera kredensial atau celah yang dimanfaatkan penyerang pada langkah itu."
  lanes={[
    {
      label: 'Jalur A　Klaster bersama dan AWS',
      steps: [
        {
          zone: 'Titik awal',
          title: 'Sudah memegang kunci AWS dan token admin klaster',
          detail: 'Cara memperolehnya tidak dapat dikonfirmasi',
        },
        {
          via: 'Token admin tanpa masa berlaku, antarmuka admin terbuka ke publik',
          zone: 'Klaster bersama di 9 region',
          title: 'Variabel lingkungan semua layanan, 865 container database',
        },
        {
          via: 'Dinilai: kunci dengan hak akses berlebih membaca cadangan klaster lama',
          zone: 'AWS',
          title: 'Kunci layanan pengelolaan rahasia',
        },
        {
          via: 'Terkonfirmasi: membaca rahasia produksi',
          zone: 'Layanan pengelolaan rahasia Zeabur',
          title: 'Sekitar 53 rahasia produksi',
          detail:
            'Termasuk kredensial admin jaringan internal dan akun database',
        },
      ],
    },
    {
      label: 'Jalur B　Dedicated Server GCP',
      steps: [
        {
          zone: 'Titik awal',
          title: 'Sebuah kunci akun layanan GCP lama',
          detail: 'Sumber kebocoran tidak dapat dikonfirmasi',
        },
        {
          via: 'Dinilai: membaca kata sandi root di konfigurasi inisialisasi',
          zone: 'Dedicated Server GCP',
          title: 'Akses root ke 101 server',
        },
      ],
    },
  ]}
  merge={{
    via: 'Di server yang disusupi, menggabungkan node dengan kredensial admin jaringan internal',
    zone: 'Jaringan internal Zeabur',
    title: 'Sebuah node dengan hak akses produksi',
  }}
  after={[
    {
      via: 'Aturan jaringan internal mengizinkan koneksi, lalu login dengan akun internal baca-saja',
      zone: 'Database platform Zeabur',
      title:
        'Variabel lingkungan, akun, dan data proyek yang disimpan di Zeabur',
    },
  ]}
  caption="Gambar 1: Kali ini penyerang menggabungkan node dari server yang disusupi lewat Jalur B, dengan kredensial jaringan internal yang diperoleh dari Jalur A. Namun, menyusupi server pelanggan bukan syarat yang diperlukan untuk bergabung ke jaringan internal."
/>

**Sebagian kredensial yang dirotasi selama insiden kemudian tetap digunakan tanpa izin.** Cadangan harian klaster Zeabur menyimpan semua rahasia, dan penyerang membaca kunci akses cadangan tersebut pada 15 Oktober pukul 15:04. Kunci baru yang kami pasang pukul 15:40 ikut tersimpan dalam cadangan pukul 16:00; penyerang memakainya pukul 20:30. Kami menghapus kunci akses cadangan pukul 18:51, dan merotasi kembali kredensial yang terdampak pukul 21:47. Bahwa kunci baru tersimpan dalam cadangan lalu dipakai kemudian, keduanya terkonfirmasi; apakah penyerang mengunduh cadangan ini termasuk dinilai. Penyerang mungkin sudah memperoleh cadangan itu sebelum pukul 18:51, jadi pemakaian pukul 20:30 tidak berarti cadangan masih dapat diunduh setelah pukul 18:51.

<div id="what-information" />

## Data apa yang terdampak

| Sistem                                    | Data yang terdampak                                                                          | Cakupan                                                                            | Tingkat kepastian                                        |
| ----------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Database platform                         | Variabel lingkungan layanan yang disimpan di Zeabur (nama dan nilai)                         | 3.218.965 entri                                                                    | Terkonfirmasi                                            |
| Database platform                         | Akun (email, nama pengguna, nomor ponsel, dan lainnya), data proyek, lingkungan, dan layanan | 321.810 akun                                                                       | Terkonfirmasi                                            |
| Database platform                         | API key zSend (teks biasa)                                                                   | 566 kunci, sudah dicabut                                                           | Terkonfirmasi                                            |
| Database platform                         | Token akses platform                                                                         | 11.536 token, hanya nilai hash yang tidak dapat dipulihkan; semuanya sudah dicabut | Terkonfirmasi                                            |
| Klaster bersama                           | Variabel lingkungan dan rahasia semua layanan                                                | 9 region                                                                           | Sebagian terkonfirmasi, sisanya tidak dapat dikonfirmasi |
| Klaster bersama                           | Isi database                                                                                 | 865 layanan database                                                               | Dinilai (lihat penjelasan di bawah)                      |
| Dedicated Server GCP                      | Semua data di server                                                                         | 101 server, 92 pengguna                                                            | Login terkonfirmasi                                      |
| Dedicated Server Hetzner dan DigitalOcean | Hak akses admin server                                                                       | 359 dan 48 server                                                                  | Tidak dapat dikonfirmasi apakah dipakai                  |
| GitHub App                                | Akses ke repositori GitHub yang diotorisasi pengguna                                         | 15/10 15:05 hingga 18:54                                                           | Tidak ditemukan pemakaian                                |
| Cadangan database pengguna                | Cadangan di region Taipei (tpe1) dan Hong Kong (hkg1)                                        | Dua region                                                                         | Tidak dapat dikonfirmasi apakah diunduh                  |

**Database platform.** Pada 15 Oktober pukul 16:10 hingga 16:47, penyerang membaca data dalam tabel di atas. Data akun mencakup informasi di halaman profil, seperti email, nama pengguna, dan nomor ponsel. Penyerang juga mencari API key dan kunci privat di variabel lingkungan dan file konfigurasi. Dilihat dari isi perintah dan perilaku selanjutnya, penyerang terutama mencari API key yang dapat langsung dipakai, khususnya kunci layanan AI: penyerang mencari kunci di database platform, membaca kredensial di n8n dan new-api/one-api secara massal, dan juga mencoba memanggil Amazon Bedrock dengan kunci AWS milik Zeabur. Ini hanya pengamatan atas niat penyerang; penyerang juga membaca data akun, dan kami tetap memperlakukan semua data yang terbaca sebagai sudah bocor. Untuk tabel data autentikasi dua faktor dan passkey, yang dikueri hanya informasi statistiknya, dan tidak ada catatan pembacaan isinya. Kami telah mencabut token akses platform semua pengguna, dan token lama tidak dapat dipakai lagi.

**Variabel lingkungan yang sudah dimigrasikan tidak termasuk dalam cakupan pembacaan database platform.** Setelah insiden Agustus, Zeabur menyediakan panduan dan fitur bagi pengguna Dedicated Server untuk merotasi kredensial, menghapus variabel lingkungan dan file konfigurasi yang disimpan di Zeabur, serta memigrasikannya dengan sekali klik ke server mereka sendiri. Untuk proyek yang sudah selesai bermigrasi, data ini hanya tersimpan di server pengguna dan tidak disimpan Zeabur, sehingga tidak termasuk dalam data database platform yang dibaca kali ini. Untuk proyek yang belum bermigrasi, variabel lingkungan masih tersimpan di Zeabur dan kali ini juga ikut dibaca. Hal ini tidak menutup kemungkinan kebocoran akibat penyusupan host; Dedicated Server GCP yang disusupi tetap perlu mengikuti saran penanganan di bawah.

**Penyamaran akun.** Penyerang membaca kunci yang dipakai untuk menerbitkan kredensial login, dan kami **menilai** penyerang memakainya untuk memalsukan kredensial login. Penyerang baru membaca token akses platform secara massal pukul 16:47, dan token hanya disimpan sebagai nilai hash, sehingga hal itu tidak dapat menjelaskan penyamaran yang sudah dimulai pukul 16:12. Pada 15 Oktober pukul 16:12 hingga 17:19, penyerang memanggil API Zeabur atas nama dua akun untuk membaca daftar akun dan proyek; salah satunya adalah akun karyawan Zeabur. Permintaan ini tidak mengubah sumber daya apa pun. Kami merotasi kunci penandatanganan pukul 20:25, dan semua pengguna telah dikeluarkan dari sesi login.

**Database di klaster bersama.** Penyerang menjalankan perintah baca di dalam container 865 database. Catatan audit hanya mencatat perintah, bukan outputnya, dan sebagian perintah gagal karena error, sehingga berapa banyak data yang benar-benar terbaca dari setiap database tidak dapat dikonfirmasi. Kami menilainya berdasarkan isi perintah:

| Target                               |          Jumlah | Data yang dibaca                                                                 |
| ------------------------------------ | --------------: | -------------------------------------------------------------------------------- |
| n8n yang memakai PostgreSQL          |             736 | Kredensial pihak ketiga, pengguna, proyek, variabel, dan workflow                |
| PostgreSQL (dibaca tabel demi tabel) |             211 | Hingga 50.000 baris per tabel; tidak ada di region Taipei (tpe1)                 |
| new-api/one-api                      |              10 | Kunci layanan AI, token akses, dan pengguna                                      |
| Redis                                |               1 | Entri yang namanya mengandung kata seperti token dan secret                      |
| MongoDB, MariaDB                     | Masing-masing 1 | Taipei (tpe0) tidak memiliki isi perintah, diperlakukan sebagai bocor seluruhnya |

Dari n8n yang memakai PostgreSQL, 602 (dari 607 yang diperiksa) menuliskan kunci enkripsinya di variabel lingkungan, sehingga kredensial pihak ketiga di dalam n8n setara dengan bocor dalam teks biasa. Karena pembacaan data ini terjadi di dalam container, rotasi kata sandi database setelah insiden Agustus tidak memutus jalur akses ini.

Selain itu, setidaknya 2 PostgreSQL di region Tokyo (hnd1) telah disisipi program yang terhubung balik ke luar sejak 14 Oktober pukul 01:51, dan salah satunya masih terhubung balik pada 15 Oktober pukul 16:24. Apakah titik masuknya adalah kata sandi yang bocor pada Agustus saat ini **tidak dapat dikonfirmasi**. Kami telah memberi tahu pengguna terdampak untuk mengganti kredensial segera setelah hal ini ditemukan.

**Dedicated Server GCP.** Investigasi mengonfirmasi bahwa penyerang pernah login dengan hak akses root ke 101 server, terakhir kali pada 15 Oktober pukul 20:36. Di 50 server di antaranya, penyerang juga menambahkan kunci publik SSH yang dikendalikannya untuk membangun akses berkelanjutan. Penyerang juga membuat 5 mesin virtual di proyek GCP Zeabur dan memasang 16 salinan disk server pelanggan ke mesin virtual tersebut.

Berdasarkan cakupan akses tersebut, ke-101 server ini dikategorikan sebagai host terdampak yang mungkin mengalami kebocoran data dan mungkin masih memiliki mekanisme akses tanpa izin. Kami telah memberi tahu pengguna terdampak melalui email dan mengatur ulang kata sandi root server-server tersebut.

**Hetzner dan DigitalOcean.** Token untuk mengelola server pelanggan di kedua penyedia ini tertulis di kode internal dan variabel lingkungan, dan ikut bocor bersama database platform. Pemegang token dapat mereset kata sandi, menginstal ulang sistem, atau menyalin disk. Kami mencabut semua token tersebut pada 16 Oktober pukul 01:09. Kedua penyedia tidak memiliki catatan audit operasi; semua kejadian di akun Hetzner dapat dikaitkan dengan pengguna sendiri atau jadwal sistem, sedangkan DigitalOcean masih dicocokkan.

**Linode dan Tencent Cloud.** Dari 890 server Linode, 847 server yang memiliki catatan tidak menunjukkan login penyerang. Kredensial admin Tencent Cloud tidak memiliki catatan pemakaian.

**GitHub App.** Penyerang membaca kunci privat GitHub App Zeabur pada 15 Oktober pukul 15:05. Pemegang kunci privat dapat mengakses repositori yang diotorisasi pengguna untuk diakses Zeabur. Kami merotasi kunci privat itu pukul 18:54, dan sejauh ini tidak ditemukan pemakaiannya. Kami telah meminta catatan audit lengkap kepada GitHub Support dan belum menerima balasan.

**Sistem internal Zeabur.** Penyerang memakai beberapa kunci AWS milik Zeabur. Sebagian besar permintaan ditolak, tetapi penyerang berhasil mendaftar isi cadangan database pengguna di dua region dan isi unggahan kode sumber; apakah semuanya diunduh **tidak dapat dikonfirmasi**. Penyerang mencoba memanggil Amazon Bedrock, tetapi semuanya gagal dan tidak menimbulkan biaya.

<div id="what-we-did" />

## Apa yang telah kami lakukan

### Selesai

| Waktu (15 Oktober) | Penanganan                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 14:43–15:56        | Antarmuka admin klaster bersama hanya mengizinkan koneksi dari sistem Zeabur                                                               |
| 15:32              | Mencabut token admin klaster yang dipakai penyerang; dirotasi sekali lagi pukul 21:47                                                      |
| 17:17, 17:31       | Menonaktifkan dua kunci GCP yang dipakai penyerang                                                                                         |
| 17:58              | Menghapus node jaringan internal milik penyerang dan mencabut kredensial yang dipakai untuk membuatnya                                     |
| 18:51              | Menghapus kunci akses cadangan klaster                                                                                                     |
| 18:54              | Merotasi kunci privat GitHub App, kunci layanan pembayaran, dan secret GitHub OAuth                                                        |
| 18:55              | Menghapus kata sandi root dari konfigurasi inisialisasi server GCP                                                                         |
| 20:05–21:22        | Menonaktifkan 24 kunci AWS yang bocor atau tidak dapat dipastikan tidak bocor, dan menggantinya dengan kunci baru berhak akses lebih kecil |
| 20:25              | Merotasi kunci penandatanganan login; semua pengguna dikeluarkan dari sesi login                                                           |
| 20:34–20:36        | Menghapus hak akses akun layanan default server GCP; memblokir SSH publik ke server GCP                                                    |
| 20:47              | Mencabut seluruh 566 API key zSend                                                                                                         |
| 21:46              | Klaster khusus yang dikelola Zeabur hanya mengizinkan koneksi dari sistem Zeabur                                                           |
| 16/10 01:09        | Mencabut token Hetzner dan DigitalOcean yang bocor                                                                                         |

Kami juga menonaktifkan kredensial Tencent Cloud, Alibaba Cloud, dan Linode yang tertanam di kode, menghapus kunci SSH penyerang dari server GCP, dan mengamankan catatan audit dari setiap sistem.

Setelah itu, kami juga telah menyelesaikan:

- Mencabut token akses platform semua pengguna.
- Merotasi rahasia produksi lain yang terbaca, termasuk akun dan kata sandi database platform, serta mencabut kredensial lain yang bocor.
- Mengirim email kepada pengguna Dedicated Server GCP dan mereset kata sandi root server.
- Membatasi koneksi ke database platform hanya untuk layanan tertentu.
- Cadangan klaster tidak lagi menyimpan rahasia dalam teks biasa, dan kunci cadangan disimpan terpisah dari rahasia lainnya.
- Menghapus salinan disk, snapshot, dan sumber daya uji yang ditinggalkan penyerang.

### Sedang berjalan

- Menelusuri sumber kebocoran repositori konfigurasi, kunci GCP lama, dan login server pada awal September.
- Menambahkan peringatan untuk: pemakaian hak akses admin yang tidak wajar, eksekusi perintah di dalam container, pembacaan rahasia atau database secara massal, node baru yang bergabung ke jaringan internal, dan pemakaian kunci cloud dari sumber yang tidak dikenal.

### Dampak terhadap layanan

| Fitur                                                | Periode dampak (UTC)                                  | Status saat ini                                      |
| ---------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------- |
| Login                                                | Sejak 15/10 20:25 perlu login ulang                   | Normal                                               |
| zSend dan email sistem (termasuk tautan login)       | 15/10 20:00–22:02                                     | Sudah pulih; kunci zSend perlu dibuat ulang          |
| Login dan deploy GitHub                              | 15/10 18:54–22:49                                     | Sudah pulih                                          |
| Build                                                | 15/10 20:05–22:56; region Tiongkok hingga 16/10 01:44 | Sudah pulih                                          |
| Cadangan database                                    | 15/10 20:33–22:13                                     | Sudah pulih                                          |
| Pengelolaan Dedicated Server GCP                     | 15/10 17:31–20:35                                     | Sudah pulih; hanya dapat memakai SSH berbasis web    |
| Perpanjangan otomatis Dedicated Server               | Tencent Cloud 15/10 22:55–16/10 01:08, gagal 154 kali | Sudah pulih; tagihan dikembalikan sebagai saldo akun |
| Reset kata sandi dan catatan login SSH Tencent Cloud | Sejak 15/10                                           | Sudah pulih                                          |
| Klaster Kubernetes khusus Linode                     | Sejak 15/10                                           | Sudah pulih                                          |

<div id="user-actions" />

## Apa yang perlu Anda lakukan

Tangani sekarang juga, tanpa menunggu email pemberitahuan. Kredensial yang sudah Anda ganti setelah insiden Agustus juga perlu diganti sekali lagi.

### Semua pengguna

1. **Ganti semua kredensial di variabel lingkungan.** Termasuk API key, kunci cloud, kata sandi database, serta kunci penandatanganan dan enkripsi. Cabut dulu kredensial lama di penyedia layanan, lalu buat yang baru dan deploy ulang. Untuk proyek yang setelah Agustus telah memigrasikan variabel lingkungannya ke Dedicated Server sendiri, variabel tersebut tidak termasuk dalam cakupan pembacaan database platform kali ini; jika host itu sendiri disusupi, kredensial yang tersimpan di host tetap perlu diganti.
2. **Login ulang dan buat ulang Access Token.** Semua token akses platform lama telah dicabut. Buat token baru di [halaman pengelolaan Access Token](https://zeabur.com/account/api-keys), dan periksa apakah ada permintaan yang tidak Anda kenali.
3. **Pengguna zSend:** Buat ulang API key zSend.
4. **Pengguna GitHub:** Periksa catatan audit GitHub Anda untuk operasi dari GitHub App Zeabur pada 15 Oktober pukul 15:05 hingga 18:54. Perhatikan hal-hal berikut:
   - clone atau push yang tidak terduga
   - deploy key yang baru ditambahkan
   - webhook yang diubah
5. **Periksa tagihan.** Periksa penggunaan dan tagihan setiap layanan sejak 14 Oktober 2026; pengguna Dedicated Server GCP perlu menelusuri hingga 1 September. 14 Oktober adalah waktu paling awal yang kami ketahui saat ini untuk pemakaian kredensial oleh penyerang, dan tidak berarti kredensial belum bocor sebelumnya; jika ada catatan yang lebih awal, periksa juga.

### Pengguna klaster bersama

1. **Ganti kata sandi di dalam database.** Mengubah variabel lingkungan di Zeabur saja tidak mengubah kata sandi di dalam database. Mengganti kata sandi juga tidak membuat data yang sudah bocor menjadi tidak berlaku; jika database Anda menyimpan hash kata sandi, sesi login, atau token milik pengguna Anda, cabut dan buat ulang semuanya.
2. **n8n:** Ganti kunci enkripsi n8n, dan buat ulang semua kredensial pihak ketiga di dalam n8n.
3. **new-api/one-api:** Cabut kunci layanan AI upstream, dan buat ulang token akses.
4. **PostgreSQL:** Periksa apakah ada role, function, trigger, tugas terjadwal, atau extension yang tidak Anda kenali. Jika ragu, buat database baru dan impor datanya saja.
5. **Region Taipei (tpe1) dan Hong Kong (hkg1):** Perlakukan data di cadangan database sebagai sudah bocor.

### Pengguna Dedicated Server GCP

Perlakukan server sebagai sudah disusupi:

1. **Cadangkan data, lalu bangun ulang server.** Ini cara paling andal untuk menghapus backdoor.
2. **Jika belum dapat membangun ulang, setidaknya:**
   - Hapus kunci di `/root/.ssh/authorized_keys` yang berkomentar `@zeabur-pentest` atau yang tidak Anda kenali.
   - Periksa grup `google-sudoers`, akun sistem, crontab, layanan systemd, dan workload k3s.
   - Ganti kata sandi root, dan nonaktifkan login SSH dengan kata sandi.
3. **Ganti semua kredensial di server**, termasuk kredensial cloud milik Anda sendiri, dan periksa tagihan terkait.
4. **Periksa catatan login berdasarkan [indikator penyusupan](#indicators-of-compromise)**, ditelusuri hingga 1 September 2026.

### Pengguna Dedicated Server Hetzner dan DigitalOcean

Di konsol, periksa apakah kata sandi root direset atau sistem diinstal ulang setelah 14 Oktober, dan pastikan tidak ada metode login yang tidak dikenal sesuai daftar pemeriksaan GCP di atas.

<div id="root-causes" />

## Mengapa ini terjadi

**Pemicu:** Penyerang memegang token admin klaster Zeabur dan beberapa kunci cloud. Kredensial ini disimpan dalam teks biasa di repositori konfigurasi. Bagaimana penyerang memperolehnya saat ini tidak dapat dikonfirmasi; jalur yang paling mungkin dijelaskan di [Hipotesis yang belum terbukti](#hypotheses).

**Faktor yang memperluas dampak:**

- **Siklus hidup token admin dan kontrol akses antarmuka.** Token admin tidak memiliki masa berlaku, tidak pernah dirotasi sejak dibuat pada Januari 2024, dan tidak termasuk dalam rotasi setelah insiden Agustus. Antarmuka admin dapat diakses dari internet publik.
- **Penyimpanan rahasia dan kemajuan perbaikan.** Kunci yang disimpan dalam teks biasa ada di repositori konfigurasi, kode, serta konfigurasi layanan dan job build di klaster bersama. Konfigurasi inisialisasi server GCP juga menyimpan kata sandi root; masalah ini sudah teridentifikasi pada 3 September, tetapi belum selesai diperbaiki sebelum insiden. Perubahan migrasi rahasia yang dimulai pada 3 Oktober belum digabungkan ke branch utama saat insiden terjadi.
- **Isi cadangan dan isolasi kunci.** Cadangan klaster berisi semua rahasia, dan kunci akses cadangan disimpan di lingkungan yang sama dengan rahasia lain, sehingga menjadi jalur tambahan untuk mengakses isi cadangan. Sebagian kredensial yang dirotasi selama insiden juga ikut tersimpan di cadangan berikutnya.
- **Izin akses dan cakupan sumber daya.**
  - Kunci yang hanya perlu membaca satu ruang penyimpanan ternyata dapat membaca seluruh ruang penyimpanan di akun AWS.
  - Akun layanan default di server GCP memiliki izin ubah di tingkat proyek.
  - Aturan jaringan internal mengizinkan node dengan tag tertentu terhubung ke database platform.
  - Akun database internal hanya-baca dapat membaca semua data.
  - Deploy key milik layanan yang sudah dihentikan masih berlaku empat bulan setelah layanan itu dihentikan.
- **Isolasi lingkungan antara layanan internal dan layanan pengguna.** Keduanya berjalan di klaster yang sama, sehingga saat membaca konfigurasi pengguna, penyerang juga dapat memperoleh kredensial layanan internal.
- **Cakupan deteksi dan log audit.** Aktivitas serangan lebih dari 16 jam pada 14 Oktober tidak memicu peringatan; tim mengidentifikasi insiden keesokan harinya setelah menerima laporan pengguna. Karena catatan akses penyimpanan, GCP, dan GitHub tidak lengkap, sebagian akses dan cakupan dampak hingga kini masih tidak dapat dikonfirmasi.

<div id="august-relation" />

## Kaitan dengan insiden Agustus

Ini adalah insiden keamanan kedua Zeabur dalam waktu kurang dari dua bulan. Banyak pengguna telah melakukan penyesuaian sesuai panduan kami setelah Agustus, dan wajar jika mereka bertanya: mengapa insiden ini tetap terjadi meski langkah-langkah itu sudah diambil, dan apakah kedua insiden saling berkaitan.

**Apa yang dilakukan setelah Agustus.** Kami merotasi kunci internal yang saat itu terkonfirmasi bocor, dan menonaktifkan Legacy API Key. Di sisi produk, proyek Dedicated Server dapat memigrasikan variabel lingkungan dan file konfigurasi ke server sendiri, menghapus kredensial SSH yang disimpan Zeabur, dan meninjau catatan login SSH. Dalam pemberitahuan dan pengumuman insiden Agustus, kami juga menyarankan pengguna merotasi kredensial, menghapus variabel lingkungan dan file konfigurasi yang disimpan di Zeabur, serta bermigrasi ke server sendiri.

**Mengapa tetap terjadi.** Rotasi pada Agustus tidak mencakup token admin klaster dan kunci AWS yang disimpan dalam teks biasa di repositori konfigurasi, dan kata sandi root di konfigurasi inisialisasi server GCP juga belum diperbaiki. Kredensial inilah yang dipakai penyerang kali ini. Laporan insiden Agustus menyatakan "menonaktifkan atau merotasi seluruh kunci administratif internal"; pernyataan itu tidak lengkap, dan kami mengoreksinya di sini. Bagaimana penyerang memperoleh kredensial ini saat ini tidak dapat dikonfirmasi; dugaan kami dijelaskan di [Hipotesis yang belum terbukti](#hypotheses).

**Apa yang berhasil.** Untuk proyek yang telah menyelesaikan migrasi sesuai panduan Agustus, variabel lingkungan dan file konfigurasi hanya tersimpan di server milik pengguna sendiri, dan tidak termasuk dalam data database platform yang dibaca kali ini.

## Linimasa

<ActivityTimeline
  legendLabels={{
    attacker: 'Aktivitas penyerang',
    presence: 'Penyerang memiliki akses, tanpa catatan berkelanjutan',
    response: 'Respons kami',
  }}
  title="Aktivitas penyerang dan penanganan kami"
  description="Aktivitas penyerang di setiap sistem dan penanganan kami pada 14–15 Oktober, digambarkan dalam waktu UTC"
  start="2026-10-14T00:00:00Z"
  end="2026-10-16T00:00:00Z"
  ticks={[
    { at: '2026-10-14T00:00:00Z', label: '14/10' },
    { at: '2026-10-14T06:00:00Z', label: '06:00' },
    { at: '2026-10-14T12:00:00Z', label: '12:00' },
    { at: '2026-10-14T18:00:00Z', label: '18:00' },
    { at: '2026-10-15T00:00:00Z', label: '15/10' },
    { at: '2026-10-15T06:00:00Z', label: '06:00' },
    { at: '2026-10-15T12:00:00Z', label: '12:00' },
    { at: '2026-10-15T18:00:00Z', label: '18:00' },
  ]}
  markers={[{ at: '2026-10-15T13:56:00Z', label: 'Investigasi dimulai' }]}
  lanes={[
    {
      label: 'Antarmuka admin klaster bersama',
      spans: [
        { from: '2026-10-14T01:40:00Z', to: '2026-10-14T01:52:00Z' },
        { from: '2026-10-14T12:39:00Z', to: '2026-10-14T13:34:00Z' },
        { from: '2026-10-15T14:17:00Z', to: '2026-10-15T14:48:00Z' },
      ],
      responses: [
        {
          from: '2026-10-15T14:43:00Z',
          to: '2026-10-15T15:56:00Z',
          label: 'Membatasi sumber koneksi ke antarmuka admin',
        },
        {
          from: '2026-10-15T21:46:00Z',
          to: '2026-10-15T21:48:00Z',
          label:
            'Klaster khusus hanya mengizinkan koneksi dari sistem Zeabur; token admin dirotasi lagi',
        },
      ],
    },
    {
      label: 'Container database pengguna',
      spans: [{ from: '2026-10-14T13:40:00Z', to: '2026-10-14T17:04:00Z' }],
    },
    {
      label: 'Kunci dan rahasia AWS',
      spans: [
        { from: '2026-10-14T01:36:00Z', to: '2026-10-14T01:50:00Z' },
        { from: '2026-10-14T14:47:00Z', to: '2026-10-14T17:53:00Z' },
        { from: '2026-10-15T14:36:00Z', to: '2026-10-15T17:04:00Z' },
        { from: '2026-10-15T19:06:00Z', to: '2026-10-15T19:11:00Z' },
        { from: '2026-10-15T19:57:00Z', to: '2026-10-15T20:04:00Z' },
        { from: '2026-10-15T20:30:00Z', to: '2026-10-15T20:34:00Z' },
        { from: '2026-10-15T21:05:00Z', to: '2026-10-15T21:06:00Z' },
      ],
      responses: [
        {
          from: '2026-10-15T18:51:00Z',
          to: '2026-10-15T18:52:00Z',
          label: 'Menghapus kunci akses cadangan klaster',
        },
        {
          from: '2026-10-15T20:05:00Z',
          to: '2026-10-15T21:22:00Z',
          label: 'Menonaktifkan 24 kunci AWS',
        },
      ],
    },
    {
      label: 'Dedicated Server GCP',
      spans: [
        { from: '2026-10-14T13:40:00Z', to: '2026-10-14T13:50:00Z' },
        {
          from: '2026-10-14T13:50:00Z',
          to: '2026-10-15T14:05:00Z',
          faint: true,
        },
        { from: '2026-10-15T14:05:00Z', to: '2026-10-15T17:42:00Z' },
        { from: '2026-10-15T19:50:00Z', to: '2026-10-15T20:53:00Z' },
      ],
      responses: [
        {
          from: '2026-10-15T17:17:00Z',
          to: '2026-10-15T17:18:00Z',
          label: 'Menonaktifkan kunci GCP pertama',
        },
        {
          from: '2026-10-15T17:31:00Z',
          to: '2026-10-15T17:32:00Z',
          label: 'Menonaktifkan kunci GCP kedua',
        },
        {
          from: '2026-10-15T18:55:00Z',
          to: '2026-10-15T18:56:00Z',
          label: 'Menghapus kata sandi root dari konfigurasi inisialisasi',
        },
        {
          from: '2026-10-15T20:34:00Z',
          to: '2026-10-15T20:36:00Z',
          label:
            'Menghapus hak akses akun layanan default, memblokir SSH publik',
        },
      ],
    },
    {
      label: 'Jaringan internal dan database platform',
      spans: [
        {
          from: '2026-10-15T15:30:00Z',
          to: '2026-10-15T17:58:00Z',
          faint: true,
        },
        { from: '2026-10-15T16:10:00Z', to: '2026-10-15T16:47:00Z' },
      ],
      responses: [
        {
          from: '2026-10-15T17:58:00Z',
          to: '2026-10-15T17:59:00Z',
          label: 'Menghapus node jaringan internal milik penyerang',
        },
      ],
    },
    {
      label: 'Akun dan kunci pihak ketiga',
      spans: [
        {
          from: '2026-10-15T16:12:00Z',
          to: '2026-10-15T17:19:00Z',
          label: 'Menyamar sebagai akun untuk memanggil API Zeabur',
        },
      ],
      responses: [
        {
          from: '2026-10-15T18:54:00Z',
          to: '2026-10-15T18:55:00Z',
          label:
            'Merotasi kunci privat GitHub App, kunci layanan pembayaran, dan secret GitHub OAuth',
        },
        {
          from: '2026-10-15T20:25:00Z',
          to: '2026-10-15T20:26:00Z',
          label:
            'Merotasi kunci penandatanganan login; semua pengguna dikeluarkan dari sesi login',
        },
        {
          from: '2026-10-15T20:47:00Z',
          to: '2026-10-15T20:48:00Z',
          label: 'Mencabut seluruh API key zSend',
        },
      ],
    },
  ]}
  caption="Gambar 2: Di setiap sistem, bagian atas adalah aktivitas penyerang dan bagian bawah adalah penanganan kami. Penyerang memakai kredensial yang sah dan jalur akses resmi Zeabur, sehingga akses selama sekitar 36 jam dari pemakaian kredensial pertama yang diketahui (14/10 01:36) hingga investigasi dimulai tidak memicu peringatan. Sekitar 4 jam setelah investigasi dimulai, node jaringan internal milik penyerang telah dihapus."
/>

| Waktu (UTC)             | Kejadian                                                                                                                                 |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 10 Januari 2024         | Token admin klaster bersama dibuat tanpa masa berlaku                                                                                    |
| 20 Januari 2026         | Token admin ditulis dalam teks biasa ke repositori konfigurasi                                                                           |
| 27 Agustus              | Dalam insiden Agustus, kunci privat GitHub App terbaca; kaitannya dengan insiden ini merupakan hipotesis                                 |
| 30 Agustus, 2 September | Repositori konfigurasi diunduh sebagai arsip dengan otorisasi GitHub milik seorang karyawan; siapa pengunduhnya tidak dapat dikonfirmasi |
| 31 Agustus              | Kunci privat GitHub App diganti; kredensial teks biasa di repositori konfigurasi tidak dirotasi                                          |
| 1–5 September           | Sumber yang tidak diketahui login dengan kata sandi root ke sekitar 98 Dedicated Server GCP                                              |
| 3 September             | Ditemukan bahwa konfigurasi inisialisasi server GCP menyimpan kata sandi root; tidak diperbaiki sebelum insiden terjadi                  |
| 10 Oktober 18:27        | IP yang kemudian dipakai untuk menyalahgunakan kredensial pertama kali muncul di catatan akses API Zeabur (tanpa login)                  |
| 13 Oktober 21:27        | IP penyerang mencoba login SSH ke 3 Dedicated Server hingga pukul 23:04, semuanya gagal                                                  |
| 14 Oktober 01:36        | Penyerang pertama kali memakai kunci AWS milik Zeabur                                                                                    |
| 14 Oktober 01:40        | Penyerang pertama kali mengakses klaster bersama dengan token admin                                                                      |
| 14 Oktober 12:39        | Penyerang membaca pengaturan dan rahasia semua layanan di klaster bersama                                                                |
| 14 Oktober 13:40        | Penyerang mulai membaca data di dalam container database; pada saat yang sama mulai login ke Dedicated Server GCP                        |
| 14 Oktober 17:04        | Perintah terakhir di dalam container database                                                                                            |
| 15 Oktober 13:56        | Investigasi dimulai setelah menerima laporan pengguna                                                                                    |
| 15 Oktober 14:43        | Mulai membatasi sumber koneksi ke antarmuka admin klaster bersama                                                                        |
| 15 Oktober 14:52        | Penyerang mulai membaca sekitar 53 rahasia produksi, hingga pukul 16:51                                                                  |
| 15 Oktober 15:02        | Deploy key milik layanan yang sudah dinonaktifkan membaca repositori konfigurasi (hipotesis: penyerang)                                  |
| 15 Oktober 15:30        | Penyerang menggabungkan sebuah node ke jaringan internal Zeabur                                                                          |
| 15 Oktober 15:42        | Penyerang mengunduh cadangan database pengguna dari penyimpanan Zeabur                                                                   |
| 15 Oktober 16:06        | Penyerang mencari API key di data yang diperolehnya, hingga pukul 18:13                                                                  |
| 15 Oktober 16:10        | Penyerang mulai membaca database platform, hingga pukul 16:47                                                                            |
| 15 Oktober 16:12        | Penyerang mulai menyamar sebagai akun untuk memanggil API, hingga pukul 17:19                                                            |
| 15 Oktober 17:58        | Node jaringan internal milik penyerang dihapus                                                                                           |
| 15 Oktober 19:50        | Gelombang kedua login penyerang ke Dedicated Server GCP, hingga pukul 20:36                                                              |
| 15 Oktober 20:25        | Kunci penandatanganan login dirotasi; semua pengguna dikeluarkan dari sesi login                                                         |
| 15 Oktober 20:36        | SSH publik ke Dedicated Server GCP diblokir, dan login penyerang berhenti                                                                |
| 15 Oktober 20:48        | Halaman status diperbarui untuk menyebutkan bahwa database platform dan Dedicated Server juga terdampak                                  |
| 15 Oktober 21:01        | Penyerang mencoba mengakses node klaster bersama, dan ditolak                                                                            |
| 15 Oktober 21:05        | Aktivitas terakhir penyerang yang teramati sejauh ini (AWS)                                                                              |
| 16 Oktober 01:09        | Token Hetzner dan DigitalOcean dicabut                                                                                                   |
| 16 Oktober 01:50        | Kunci OpenAI milik seorang pengguna disalahgunakan, hingga pukul 02:56 (hipotesis: berasal dari kebocoran ini)                           |

<div id="investigation-limits" />

## Hal yang belum jelas dan keterbatasan investigasi

Hal-hal berikut belum dapat dikonfirmasi karena keterbatasan cakupan atau kelengkapan catatan yang ada. Untuk data dan kredensial yang tidak dapat dipastikan bebas dari akses tanpa izin, kami mengambil langkah penanganan dengan asumsi data tersebut mungkin telah bocor.

- **Cara kredensial awal diperoleh.** Log audit GitHub yang tersedia tidak mencakup operasi clone dan hanya mencatat unduhan arsip. Catatan menunjukkan bahwa repositori konfigurasi diunduh melalui otorisasi GitHub milik seorang karyawan pada 30 Agustus dan 2 September, tetapi siapa yang melakukannya belum dapat dikonfirmasi. Kami telah meminta catatan lengkap kepada GitHub. Penilaian kami saat ini ada di [Hipotesis yang belum terbukti](#hypotheses).
- **Cakupan data yang benar-benar dibaca dari database di klaster bersama.** Log audit menyimpan perintah yang dijalankan, tetapi tidak mencatat outputnya, sehingga data yang benar-benar diperoleh tidak dapat dikonfirmasi sepenuhnya.
- **Cakupan unduhan cadangan dan objek penyimpanan.** Bukti di host yang disusupi mengonfirmasi bahwa pada 15 Oktober pukul 15:42 penyerang memperoleh cadangan database pelanggan melalui URL unduhan yang telah ditandatangani sebelumnya. Bukti ini berbeda dari cadangan klaster yang dinilai terkait dengan kebocoran kredensial internal; apakah cadangan klaster tersebut diunduh belum dapat dikonfirmasi. Karena pencatatan akses objek belum diaktifkan saat itu, cakupan unduhan objek lain dan cadangan klaster masih belum dapat dikonfirmasi sepenuhnya.
- **Cakupan pembacaan sumber daya GCP.** Catatan proyek GCP yang tersedia tidak mencakup operasi baca; saat ini hanya operasi tulis yang dapat dikonfirmasi.
- **Penggunaan token Hetzner dan DigitalOcean.** Kedua penyedia tidak menyediakan log audit operasi yang dapat dipakai untuk investigasi ini, sehingga belum dapat dikonfirmasi apakah token tersebut digunakan.
- **Isi spesifik hasil kueri database platform.** Kueri yang dijalankan penyerang, serta jumlah catatan yang dikembalikan oleh 7 kueri utama, sudah dikonfirmasi. Namun, log database tidak mencatat isi yang dikembalikan, dan cara penyerang kemudian menyimpan atau menggunakan data tersebut juga tidak dapat dikonfirmasi.
- **Cakupan aktivitas di sebagian klaster.** Log audit klaster Taipei (tpe0) dan klaster khusus tempat penyerang membuat sumber daya tidak lengkap, sehingga membatasi verifikasi aktivitas terkait.
- **Aktivitas dan dampak sebelum 14 Oktober.** Dalam catatan klaster bersama dan AWS yang tersedia, tidak ada aktivitas yang memakai kredensial sah sebelum 14 Oktober pukul 01:36. Sebagian IP yang kemudian terlibat penyalahgunaan kredensial sudah muncul sejak 10 Oktober di catatan akses API Zeabur tanpa login; namun, IP tersebut mungkin dipakai bersama oleh layanan proxy, sehingga kesamaan IP saja tidak dapat memastikan identitas operatornya. Pada 13 Oktober juga ada percobaan login SSH ke Dedicated Server, dan semuanya gagal. Saat ini belum dapat dikonfirmasi apakah terjadi kebocoran data pada periode tersebut.

<div id="hypotheses" />

## Hipotesis yang belum terbukti

Berikut adalah penjelasan yang saat ini kami anggap paling mungkin. Penjelasan ini didukung bukti tidak langsung, tetapi tidak memiliki catatan langsung, sehingga tidak dapat dikutip sebagai fakta. Kami akan memperbarui atau menariknya setelah memperoleh bukti baru.

**1. Kredensial awal mungkin berasal dari insiden Agustus**

- **Hipotesis:** Penyerang memanfaatkan kunci privat GitHub App yang bocor dalam insiden Agustus untuk memperoleh isi repositori konfigurasi privat Zeabur, termasuk kunci AWS dan token admin klaster yang dipakai pada 14 Oktober.
- **Saat ini tidak ada bukti yang secara langsung membuktikan jalur ini.** Berikut hanya petunjuk tidak langsung yang cocok dari segi waktu dan kemampuan.
- **Apa yang diganti dan apa yang tidak:**
  - **Kunci privat GitHub App: sudah diganti.** Dalam insiden Agustus, kunci privat ini terbaca pada 27 Agustus. Berdasarkan catatan audit GitHub dan waktu versi di layanan pengelolaan rahasia, kunci privat diganti pada 31 Agustus, sehingga periode yang dapat dimanfaatkan sekitar 4 hari. App ini terpasang di organisasi GitHub Zeabur, dan pemegang kunci privatnya dapat membaca semua repositori di organisasi tersebut.
  - **Kredensial teks biasa di repositori konfigurasi: tidak diganti.** Kunci AWS dan token admin klaster yang pertama kali dipakai penyerang pada 14 Oktober sudah ada dalam teks biasa di repositori konfigurasi pada 27 Agustus. Setelah insiden Agustus, kami hanya mengganti kunci privat, tidak mengganti kredensial ini, dan baru menonaktifkannya saat penanganan insiden pada 15 Oktober. Karena itu, meskipun kunci privat sudah diganti, jika seseorang memperoleh isi repositori antara 27 dan 31 Agustus, kredensial di dalamnya masih berlaku hingga Oktober.
- **Petunjuk tidak langsung lainnya:**
  - Sebagian nama rahasia internal yang dicoba dibaca penyerang hanya muncul di repositori internal lain. Penyerang mungkin memegang isi kedua repositori sekaligus, dan ini sesuai dengan hak akses tingkat organisasi milik kunci privat App.
  - Sebelum 14 Oktober pukul 01:36, tidak ada catatan pemakaian kredensial yang valid di klaster bersama dan AWS, dan IP yang kemudian menyalahgunakan kredensial juga tidak pernah login di API Zeabur. Ini sesuai dengan situasi "hanya memegang kredensial dari repositori".
- **Petunjuk yang tidak mendukung:** IP penyerang dalam insiden Agustus dan insiden ini tidak tumpang tindih.
- **Perkembangan pengumpulan bukti:** Kami telah meminta catatan terkait kepada GitHub Support, termasuk token akses yang diterbitkan App ini antara 27 dan 31 Agustus, catatan clone dan unduhan repositori konfigurasi, serta sumber unduhan repositori konfigurasi dengan otorisasi karyawan pada 30 Agustus dan 2 September. Hingga artikel ini diperbarui, kami belum menerima balasan. Sebelum catatan tersebut diperoleh, jalur ini hanyalah hipotesis; unduhan dengan otorisasi karyawan juga tidak dapat dikesampingkan sebagai jalur perolehan lain.

**2. Penyelidikan sebelum 14 Oktober mungkin merupakan pengintaian oleh penyerang yang sama**

- **Hipotesis:** Penyelidikan anonim dan percobaan SSH pada 10–13 Oktober adalah pengintaian oleh penyerang yang sama sebelum memakai kredensial.
- **Bukti yang mendukung:**
  - `103.237.102.191`: mengunjungi Zeabur tanpa login pada 10 Oktober pukul 18:27, dan mengakses klaster bersama dengan token admin pada 14 Oktober.
  - `23.106.46.239`: sejak 12 Oktober pukul 12:52 melakukan banyak percobaan ke API Zeabur tanpa login, pada 13 Oktober mencoba login SSH ke Dedicated Server, dan pada 14 Oktober pukul 01:36 pertama kali memakai kunci AWS yang bocor.
- **Belum terbukti:** Penyerang banyak memakai server proxy, dan satu IP mungkin dipakai bersama oleh orang yang berbeda, sehingga kesamaan IP saja tidak dapat memastikan bahwa pelakunya orang yang sama.

**3. Akses deploy key pada 15 Oktober mungkin dilakukan penyerang**

- **Hipotesis:** Pada 15 Oktober pukul 15:02, deploy key milik layanan yang sudah dinonaktifkan membaca repositori konfigurasi, yang dinilai dilakukan oleh penyerang.
- **Bukti yang mendukung:** Akses ini terjadi selama penyerang membaca rahasia produksi (14:52 hingga 16:51); layanan pemilik kunci itu sudah dinonaktifkan selama empat bulan, sehingga seharusnya tidak ada akses normal.
- **Belum terbukti:** Saat ini tidak ada catatan yang dapat mengaitkan akses ini secara langsung dengan penyerang.

**4. Kunci pengguna yang bocor mungkin sudah disalahgunakan**

- **Hipotesis:** Pada 16 Oktober pukul 01:50 hingga 02:56, API key OpenAI milik seorang pengguna yang disimpan di Zeabur dipakai untuk mengirim sekitar 1.107 permintaan pembuatan gambar. Kami menduga kunci ini berasal dari variabel lingkungan yang bocor dalam insiden ini.
- **Belum terbukti:** Tidak dapat dikesampingkan bahwa kunci ini bocor melalui jalur lain. Inilah juga alasan artikel ini menyarankan semua pengguna mengganti kunci, lihat [Apa yang perlu Anda lakukan](#user-actions).

<div id="indicators-of-compromise" />

## Indikator penyusupan

Jika Anda menemukan indikator berikut di sistem Anda atau di catatan penyedia layanan, perlakukan kredensial terkait sebagai sudah bocor dan hubungi kami. Penyerang banyak memakai server proxy yang berganti-ganti, sehingga tabel di bawah hanya mencantumkan alamat yang representatif.

| Jenis      | Indikator                                                                                     | Muncul di                                                                                                                       |
| ---------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| IP         | `23.106.46.239`                                                                               | Akses klaster, API cloud, login SSH                                                                                             |
| IP         | `102.244.78.57`                                                                               | API cloud, perubahan konfigurasi GCP                                                                                            |
| IP         | `103.237.102.191`                                                                             | Akses klaster, API cloud                                                                                                        |
| IP         | `103.112.139.162`                                                                             | Pemakaian pertama token admin klaster                                                                                           |
| IP         | `45.146.232.28`                                                                               | Verifikasi kunci AWS                                                                                                            |
| IP         | `216.98.11.198`, `45.58.38.175`                                                               | Login SSH ke Dedicated Server                                                                                                   |
| IP         | `52.220.72.188`                                                                               | Alamat tujuan koneksi balik dari PostgreSQL yang disisipi program                                                               |
| IP         | `31.57.201.201`                                                                               | Login dengan kata sandi root ke Dedicated Server GCP pada awal September; kaitannya dengan insiden ini tidak dapat dikonfirmasi |
| Kunci SSH  | Komentar `*@zeabur-pentest`, fingerprint `SHA256:EdBc0uephoOMemIRKK0SRV2TRR45n52tJm1yErVU1iM` | Kunci yang ditambahkan penyerang ke Dedicated Server                                                                            |
| User-Agent | `Boto3/1.43.111` (Linux 6.12.86)                                                              | Klien yang dipakai penyerang dengan kunci AWS                                                                                   |

## Penjelasan istilah

- **Klaster bersama (Shared Cluster):** Klaster Kubernetes tempat layanan banyak pengguna berjalan bersama. Kami telah [mengumumkan penghentiannya](/changelogs/phasing-out-shared-cluster) pada Februari 2026, dan semua layanan yang terdampak di-deploy sebelum pengumuman tersebut.
- **Dedicated Server:** Server yang dikelola Zeabur dan hanya menjalankan layanan milik satu pengguna.
- **Token admin:** Kredensial yang dapat mengelola seluruh klaster; pemegangnya dapat membaca pengaturan semua layanan dan menjalankan perintah di container mana pun.
- **Layanan pengelolaan rahasia:** Layanan AWS yang dipakai Zeabur untuk menyimpan rahasia produksi secara terpusat.
- **Jaringan internal:** Jaringan privat (Tailscale) yang menghubungkan layanan produksi Zeabur; database platform hanya menerima koneksi dari jaringan ini.
- **Database platform:** Database produksi Zeabur yang menyimpan semua akun, proyek, layanan, dan variabel lingkungan.

## Informasi lebih lanjut

Jika Anda membutuhkan bantuan, atau menemukan akses tidak wajar maupun biaya yang tidak dikenal, hubungi kami melalui [Zeabur Support](https://zeabur.com/support). Sebelum menghubungi kami, cabut dulu kredensial terkait, dan berikan hanya informasi yang sudah disamarkan; jangan menempelkan kunci atau kata sandi yang masih berlaku di tiket maupun kanal publik.

Jika API key pihak ketiga atau akun cloud Anda menimbulkan biaya tambahan akibat insiden ini, ajukan permintaan kompensasi melalui tiket dukungan. Kami akan memeriksa catatan penggunaan dan biaya dari penyedia layanan, lalu menjelaskan hasil pemeriksaannya.

Zeabur telah [mengumumkan akan berhenti beroperasi pada 31 Desember 2026](/blogs/zeabur-is-shutting-down); ini adalah keputusan operasional. Sampai saat itu, kami akan terus menangani permintaan dukungan dan kompensasi terkait insiden ini, serta terus memperbarui artikel ini dan [halaman status](https://status.zeabur.com). Kami meminta maaf kepada semua pengguna yang terdampak.

Zeabur Team
