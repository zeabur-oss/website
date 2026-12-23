# Zeabur OSS: tetap pakai Zeabur di server Anda sendiri

> Gratis, cara pakainya sama dengan Zeabur, plus zero trust dan enkripsi bawaan. Berikan satu kalimat ke asisten AI, dan layanan Anda akan dipindahkan.

**TL;DR:** Buka asisten AI yang bisa bekerja di komputer Anda, seperti Claude Code atau Codex, lalu tempelkan kalimat ini:

```text
Baca https://oss.zeabur.com/docs/zeabur/get-started/from-zeabur-com.md dan pindahkan layanan saya dari Zeabur ke server saya sendiri, dikelola dengan Zeabur OSS.
```

Asisten AI lebih dulu mendata layanan Anda di Zeabur, memilihkan server, dan memberi tahu biayanya per bulan. Setelah itu ia memasang Zeabur OSS lalu memindahkan layanan dan data Anda. Sebelum langkah yang memakan biaya atau mengubah sesuatu, seperti menyewa server atau mengganti domain, ia akan bertanya dulu kepada Anda.

<Note label="Cek tenggat waktu Anda terlebih dahulu">
  Sesuai [pengumuman penghentian layanan](/id-ID/blogs/zeabur-is-shutting-down): mulai 1 Desember, server dedicated dimatikan sesuai tanggal kedaluwarsa masing-masing. Layanan di shared cluster ditangguhkan mulai 1 Desember, tetapi Anda masih bisa menjalankannya kembali secara manual untuk mencadangkan data. Pada 31 Desember semua layanan berhenti. Susun jadwal berdasarkan tanggal kedaluwarsa Anda sendiri, jangan menunggu sampai hari terakhir.
</Note>

---

## Mengapa ada Zeabur OSS?

Layanan Zeabur akan berakhir, tetapi kami tidak ingin Anda kehilangan cara kerja yang sudah dikenal. Harapan Zeabur OSS sederhana: tetap men-deploy layanan dengan cara Zeabur di server Anda sendiri.

Saat menjalankan Zeabur sendiri, mungkin Anda khawatir: apakah jadi lebih mudah diretas? Karena itu kami merancang ulang cara Zeabur OSS melindungi Anda:

- **Tanpa kunci utama**: platform pada umumnya memegang satu kunci yang bisa membuka semua layanan. Kalau kunci itu dicuri, layanan semua orang ikut terbuka. Zeabur OSS tidak punya kunci seperti itu. Zeabur OSS hanya bisa memakai pass yang Anda dapat saat masuk, untuk melakukan hal yang memang boleh Anda lakukan, dan pass itu cepat kedaluwarsa. Cara kerja "tidak langsung percaya siapa pun dan memeriksa setiap langkah" ini disebut zero trust.
- **Kata sandi dan API key dienkripsi secara bawaan**: kata sandi dan API key yang Anda simpan di variabel rahasia dienkripsi otomatis saat disimpan di server Anda. Anggota tim yang tidak punya izin tidak bisa melihat nilainya.
- **Dasbor terlindungi sejak awal**: kami ingin platform Anda aman sejak hari pertama. Admin masuk dengan dua faktor: passkey, yaitu sidik jari, wajah, atau buka kunci ponsel, atau kata sandi ditambah kode sekali pakai dari aplikasi autentikator di ponsel. Kalaupun kata sandi bocor, orang lain tetap tidak bisa masuk.
- **Data tetap di tangan Anda**: layanan dan data ada di server Anda sendiri, dan Anda yang memilih region dan penyedianya.

![Perbandingan platform pada umumnya dan Zeabur OSS: platform pada umumnya memegang satu kunci utama yang membuka semua layanan. Zeabur OSS tidak punya kunci utama, dan setiap orang memegang pass sendiri yang hanya membuka proyeknya sendiri](/images/blogs/migrate-to-zeabur-oss/keys-id-ID.svg)

Untuk tahu lebih banyak, baca [Building a zero-trust PaaS](https://oss.zeabur.com/blog/zero-trust-platform/?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=zero-trust).

Zeabur OSS juga mengelola layanan dengan format yang umum dipakai di industri, jadi bukan hanya Zeabur yang bisa memahaminya. Asisten AI bisa membaca bagaimana layanan Anda diatur dan menyesuaikannya. Karena itu pemindahan, penyelesaian masalah, dan perawatan sehari-hari bisa diserahkan kepada asisten AI, tanpa menunggu kami membuat fitur baru untuk setiap hal.

Kami juga menulis panduan pindahan untuk asisten AI, yaitu tautan pada kalimat di atas. Setelah membacanya, asisten AI tahu cara memindahkan proyek Zeabur Anda ke server Anda, dengan sebisa mungkin mempertahankan cara pakai yang biasa Anda lakukan.

Kami sendiri juga mengikuti panduan ini untuk memindahkan layanan yang masih kami jalankan di Zeabur ke Zeabur OSS satu per satu, dan semuanya berjalan lancar.

---

## Apa itu Zeabur OSS?

[Zeabur OSS](https://github.com/zeabur-oss/zeabur?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=github) adalah Zeabur yang bisa Anda pasang di server sendiri. Proyek, layanan, domain, variabel lingkungan, dan template bekerja sama seperti di Zeabur. Bedanya, server Anda sewa sendiri, dan Anda yang menentukan penyedia serta paketnya.

![Proyek di Zeabur OSS: my-apps menjalankan ghost, n8n, dan wordpress dengan database MySQL, semuanya sehat](/images/blogs/migrate-to-zeabur-oss/project-en-US.webp)

| | Zeabur | Zeabur OSS |
| --- | --- | --- |
| Cara deploy | Dari GitHub, template, atau folder yang diunggah | Sama |
| Domain, variabel, log, kembali ke versi sebelumnya | Di halaman layanan | Sama |
| Tempat layanan berada | Server Zeabur | Server yang Anda sewa sendiri |
| Biaya | Dibayar ke Zeabur | Zeabur OSS sendiri gratis. Sewa server dibayar ke penyedia yang Anda pilih |
| Siapa yang merawat | Zeabur | Pembaruan, pencadangan, dan perawatan server menjadi tugas Anda atau tim Anda |
| Login anggota tim | Akun Zeabur | Setiap orang masuk dengan passkey atau kata sandi miliknya sendiri dan hanya melihat proyek yang diberikan kepadanya. Admin wajib dua faktor secara bawaan |

![Halaman layanan di Zeabur OSS: ringkasan n8n, dengan tab untuk log, deployment, jaringan, dan variabel](/images/blogs/migrate-to-zeabur-oss/service-en-US.webp)

Selain fitur yang sudah dikenal, halaman utama mengumpulkan semua hal yang perlu ditangani dari seluruh proyek dalam satu halaman. Saat sebuah layanan terus mati, halaman ini menjelaskan penyebabnya dengan bahasa sehari-hari dan apa yang perlu dilakukan. Anda juga diberi tahu bila database tidak punya salinan cadangan, atau memori maupun ruang di server hampir habis.

![Beranda Zeabur OSS: disk yang hampir penuh, tugas yang gagal, dan layanan yang terus crash dalam satu daftar, dijelaskan dengan bahasa sederhana](/images/blogs/migrate-to-zeabur-oss/home-en-US.webp)

Proyek tidak berpindah sendiri. Setiap layanan dan datanya harus dipindahkan satu kali, bisa oleh asisten AI atau Anda sendiri.

---

## Bagaimana pemindahan berlangsung?

![Alur pemindahan dari Zeabur ke Zeabur OSS: mendata proyek serta mencadangkan data dan variabel lingkungan di Zeabur. Di server sendiri, memasang Zeabur OSS, membangun ulang layanan dan template, memulihkan data lalu menguji, dan terakhir mengganti domain](/images/blogs/migrate-to-zeabur-oss/flow-id-ID.svg)

Dua langkah pertama dilakukan di Zeabur, empat langkah berikutnya di server Anda sendiri. Sebelum Anda mengganti domain, layanan di Zeabur tidak disentuh, jadi Anda bisa berhenti kapan saja.

Ada dua hal yang perlu diketahui sebelum pindah:

- Alamat `.zeabur.app` dari Zeabur tidak bisa dibawa. Setelah pindah, gunakan domain Anda sendiri.
- Cadangan harian Zeabur tidak ikut berpindah. Setelah selesai pindah, atur ulang pencadangan di Zeabur OSS.

---

## Ceritakan situasi Anda kepada asisten AI: n8n sebagai contoh

Misalkan Anda men-deploy n8n dari template Zeabur, dalam proyek bernama n8n di shared cluster (misalnya AWS Taipei).

Menempelkan kalimat pertama saja sudah cukup untuk memindahkan, tetapi kalau Anda menambahkan beberapa baris tentang situasi Anda, asisten AI tidak perlu bertanya kembali satu per satu:

```text
Baca https://oss.zeabur.com/docs/zeabur/get-started/from-zeabur-com.md dan pindahkan layanan saya dari Zeabur ke server saya sendiri, dikelola dengan Zeabur OSS.
Kali ini pindahkan hanya proyek n8n. Proyek ini berjalan di shared cluster.
Saya belum punya server. Tolong rekomendasikan satu, dan beri tahu dulu paket, wilayah, dan harga bulanannya.
Tanggal kedaluwarsa saya 1 Desember, dan saya ingin mengganti domain setelah pukul 11 malam.
```

Setiap baris menjawab hal yang akan ditanyakan asisten AI sebelum mulai:

- **Layanan mana yang dipindahkan:** jika Anda hanya menulis n8n, asisten AI tidak akan menyentuh proyek Anda yang lain.
- **Berada di mana:** dengan menyebut shared cluster, asisten AI tahu cara membaca layanan Anda. Setelah 1 Desember, layanan di shared cluster ditangguhkan, jadi jalankan kembali secara manual sebelum mencadangkan data.
- **Server:** jika Anda sudah menyewa server, sertakan data koneksi yang diberikan penyedia. Jika belum, asisten AI mendaftar paket dan harga lebih dulu dan tidak menyewa apa pun sampai Anda setuju.
- **Tenggat dan jendela downtime:** asisten AI menyusun jadwal berdasarkan tanggal kedaluwarsa Anda, dan bertanya sekali lagi sebelum mengganti domain.

Setelah itu, asisten AI memilih cara yang sesuai untuk membangun ulang setiap layanan dan memulihkan datanya, tergantung jenis layanannya. Semua itu sudah tertulis di panduan pindahan yang ia baca, jadi Anda tidak perlu menjelaskannya.

---

## Ingin melakukannya sendiri?

Jika Anda ingin memindahkan sendiri, atau ingin tahu apa yang dilakukan asisten AI di setiap langkah, lihat dokumen [Dari Zeabur](https://oss.zeabur.com/docs/zeabur/get-started/from-zeabur-com/?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=docs). Untuk mencadangkan data Anda dari Zeabur lebih dulu, lihat [Keluar dari Zeabur](/id-ID/blogs/migrate-from-zeabur).

---

## Bagaimana jika ada masalah?

Pertama, minta asisten AI merangkum kondisi saat ini dan pesan kesalahannya. Untuk masalah Zeabur OSS, temui kami di [Discord](https://zeabur.com/dc). Untuk layanan di Zeabur, ekspor data, atau penagihan, tetap hubungi [Zeabur Support](https://zeabur.com/support).

Layanan Zeabur akan berakhir, tetapi cara men-deploy yang sudah Anda kenal bisa tetap bersama Anda di server sendiri. Silakan mencobanya, dan terus beri kami saran.
