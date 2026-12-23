# Deploy Silly Tavern di Zeabur

> Terapkan Mesin Penceritaan Pribadi Anda dalam Hitungan Menit dengan Silly Tavern dan Zeabur.

<AIHubShutdownNotice />



## Apa itu SillyTavern? Kotak Pasir Bercerita AI Terbaik Anda

SillyTavern adalah antarmuka pengguna yang dirancang untuk memfasilitasi interaksi yang mendalam dan kreatif dengan model bahasa AI. Anggap saja ini bukan sebagai AI itu sendiri, tetapi sebagai panel kontrol yang kaya fitur atau "kedai" tempat Anda dapat bertemu, membuat, dan mengobrol dengan deretan karakter AI yang tak ada habisnya.

AI modern telah menjadi sangat mahir dalam mensimulasikan kepribadian. Anda bisa memberi tahu AI untuk bertindak sebagai instruktur Go dari Jepang abad pertengahan bernama Jubei, dan ia akan mengadopsi persona itu untuk percakapan atau cerita yang imersif. Anda bisa menulis fiksi bersama, berkelahi dengan samurai, atau hanya nongkrong di pub—AI bertindak sebagai mitra kolaboratif Anda, bereaksi terhadap masukan Anda dan membangun dunia bersama Anda.

SillyTavern adalah aplikasi yang membuat interaksi ini mulus dan kuat. Ini adalah proyek sumber terbuka gratis yang lahir dari hasrat terhadap model bahasa, dan telah berkembang menjadi alat terkemuka bagi para penghobi AI dengan lebih dari 200 kontributor.

Pada intinya, SillyTavern menyediakan:

- Antarmuka untuk terhubung dengan berbagai model AI ("otak" dari operasi ini).
- Sistem untuk membuat, mengimpor, dan beralih antar karakter AI dengan mudah.
- Alat untuk mengelola riwayat obrolan Anda, memungkinkan Anda melanjutkan percakapan kapan saja.
- Manajemen prompt di belakang layar untuk memastikan AI tetap dalam karakter dan mengikuti aturan dunia Anda.

Penting untuk diingat bahwa SillyTavern hanyalah antarmuka; Anda perlu menghubungkannya ke backend AI untuk menghasilkan respons. Ini mendukung berbagai layanan, termasuk API berbasis cloud (seperti dari OpenAI), model lokal (melalui KoboldAI, Tabby, dan lainnya), dan bahkan opsi gratis seperti AI Horde untuk obrolan langsung.

### Jantung SillyTavern: Kartu Karakter

Seluruh pengalaman dibangun di sekitar konsep "Kartu Karakter." Kartu karakter adalah kumpulan prompt dan informasi yang mendefinisikan kepribadian, latar belakang, dan perilaku AI. Ini mirip dengan GPT kustom atau bot Poe. Kartu-kartu ini sangat serbaguna dan dapat digunakan untuk membuat:

- **Karakter fiksi** dari buku, film, atau imajinasi Anda sendiri.
- **Simulasi tokoh terkenal.**
- **Asisten khusus** yang disesuaikan untuk tugas-tugas tertentu, seperti pembantu menulis atau ahli pengkodean.
- **Skenario abstrak** atau petualangan interaktif di mana kartu mengatur adegan.

Anda dapat mengunduh kartu yang sudah jadi dari komunitas, menggunakan karakter default, atau membuat sendiri dari awal.

### Cara Membuat Karakter AI Anda Sendiri

Membuat karakter dasar sangatlah sederhana. Platform ini dirancang untuk membantu Anda memulai dengan cepat sambil menawarkan kedalaman untuk kreasi yang lebih canggih. Berikut adalah panduan langkah demi langkah menggunakan contoh karakter, "Amanda":

1. Klik tombol **Manajemen Karakter** dan pilih **Buat Karakter Baru**.
2. Beri **Nama** pada karakter Anda, seperti "Amanda".
3. Secara opsional, unggah potret dengan mengklik **Pilih Avatar**.
4. Di bidang **Deskripsi**, jelaskan kepribadian, penampilan, dan latar belakang karakter. Semakin banyak detail yang Anda berikan, semakin baik AI dapat memerankannya. Contohnya:

*Amanda adalah seorang mahasiswa yang bepergian selama tahun jeda. Tingginya 6 kaki, dan seorang pemain bola voli. Dia memiliki sosok atletis dan rambut cokelat panjang. Dia menyukai periode Victoria di Inggris dan sangat ceria serta ramah.*

1. Di bidang **Pesan Pertama**, tulis kalimat pembuka karakter. Ini mengatur nada percakapan. Contohnya:

***Amanda melambai padamu*** Hai! Apakah kamu juga seorang backpacker?*

1. Klik **Buat Karakter**.

Anda sekarang dapat memulai obrolan baru dengan Amanda. Untuk narasi yang lebih kompleks, Anda bahkan dapat mendefinisikan skenario spesifik dan peran Anda di dalamnya langsung di deskripsi, memberikan AI prompt yang kaya untuk dikembangkan.

### Fitur Utama dan Ekstensibilitas

SillyTavern penuh dengan fitur yang memberi pengguna kontrol terperinci atas interaksi AI mereka:

- **Info Dunia:** Sistem buku pengetahuan untuk menciptakan dunia yang konsisten dengan sejarah, lokasi, dan aturan yang kaya, sehingga Anda tidak perlu mengulang informasi.
- **Obrolan Grup:** Buat ruang di mana beberapa karakter AI dapat berbicara dengan Anda dan satu sama lain, yang mengarah pada percakapan yang dinamis dan tidak terduga.
- **Kustomisasi Kaya:** Ubah warna tema, gambar latar belakang, dan bahkan terapkan CSS kustom untuk menjadikan antarmuka sesuai keinginan Anda.
- **Persona Pengguna:** Tentukan karakter Anda sendiri sehingga AI tahu dengan siapa ia berbicara, menciptakan imersi yang lebih besar.
- **Dukungan RAG:** Izinkan AI untuk merujuk dokumen yang Anda berikan, cocok untuk membahas teks atau informasi tertentu.

Di luar fitur inti ini, kekuatan sejati SillyTavern terletak pada **ekstensinya**. Pengaya ini membuka kemampuan yang sama sekali baru, mengubah pengalaman Anda dari chatbot sederhana menjadi suite kreatif multimedia.

### Tiga Ekstensi Wajib Punya Teratas

Meskipun banyak ekstensi yang tersedia, berikut adalah tiga yang menonjol karena kemampuannya untuk secara dramatis meningkatkan imersi dan fungsionalitas:

1. **Pembuatan Gambar Stable Diffusion / FLUX / DALL-E:** Ini adalah pengubah permainan untuk penceritaan visual. Dengan ekstensi ini, Anda dapat menghasilkan gambar karakter, adegan, dan item Anda langsung di dalam obrolan. Menggambarkan "gang yang suram dan licin karena hujan" dan kemudian melihatnya dihidupkan secara visual menciptakan tingkat imersi yang tak tertandingi. Ini mengubah obrolan Anda menjadi cerita yang hidup dan bergambar.
2. **Teks-ke-Suara (TTS):** Mendengar respons karakter AI Anda diucapkan dengan lantang menambahkan lapisan kepribadian dan kehadiran yang mendalam. Ekstensi ini mendukung berbagai layanan seperti ElevenLabs dan Silero, memungkinkan karakter memiliki suara yang unik. Ini mengubah interaksi dari membaca teks di layar menjadi sesuatu yang terasa jauh lebih dekat dengan percakapan asli, membuat kepribadian AI jauh lebih dapat dipercaya.
3. **Pencarian Web:** Ekstensi yang kuat ini memberi karakter AI Anda akses ke informasi dunia nyata yang terkini. Ini memungkinkan mereka untuk mengambil fakta, membahas peristiwa terkini, atau merujuk pengetahuan eksternal, mencegah mereka dari "berhalusinasi" informasi. Baik Anda membuat skenario historis yang memerlukan akurasi atau obrolan modern, alat ini mendasarkan respons AI pada kenyataan dan memperluas cakupan percakapan yang mungkin secara luas.

---

### **Kedai AI Anda Menanti: Hidupkan Karakter AI dengan Silly Tavern & Penerapan Sekali Klik dari Zeabur**

Dunia kecerdasan buatan bergerak melampaui bot tanya jawab sederhana ke ranah interaksi yang kaya dan dipersonalisasi. Model bahasa AI sekarang dapat mensimulasikan kepribadian, bertindak sebagai mitra kreatif, dan mendukung pengalaman bercerita yang imersif. Di garis depan gerakan ini adalah SillyTavern, antarmuka sumber terbuka yang kuat untuk berinteraksi dengan karakter AI.

Meskipun gagasan untuk menghosting hub obrolan AI pribadi Anda sendiri sangat menarik, rintangan teknis penerapan bisa jadi menakutkan. Di sinilah Zeabur mengubah permainan, menawarkan solusi sekali klik yang membuat peluncuran instance SillyTavern Anda sendiri semudah mengklik tombol.

### Apa itu SillyTavern? Kotak Pasir Bercerita AI Terbaik Anda

SillyTavern bukanlah AI itu sendiri, tetapi panel kontrol yang kaya fitur atau "kedai" tempat Anda dapat bertemu, membuat, dan mengobrol dengan deretan karakter AI yang tak ada habisnya. Ini adalah proyek sumber terbuka gratis yang lahir dari hasrat terhadap model bahasa, dan telah berkembang menjadi alat terkemuka bagi para penghobi AI.

Pikirkan seperti ini: AI modern telah menjadi sangat mahir dalam mensimulasikan kepribadian. Anda bisa memberi tahu AI untuk bertindak sebagai instruktur Go dari Jepang abad pertengahan bernama Jubei, dan ia akan mengadopsi persona itu untuk percakapan yang imersif. Anda bisa menulis fiksi bersama, berkelahi dengan samurai, atau hanya nongkrong di pub—AI bertindak sebagai mitra kolaboratif Anda, membangun dunia bersama Anda.

SillyTavern adalah aplikasi yang membuat interaksi ini mulus dan kuat dengan menyediakan:

- Antarmuka untuk terhubung dengan berbagai model AI ("otak" dari operasi ini).
- Sistem untuk membuat, mengimpor, dan beralih antar karakter AI dengan mudah.
- Alat untuk mengelola riwayat obrolan Anda, memungkinkan Anda melanjutkan percakapan kapan saja.
- Manajemen prompt di belakang layar untuk memastikan AI tetap dalam karakter.

Penting untuk diingat bahwa Anda perlu menghubungkan SillyTavern ke backend AI untuk menghasilkan respons. Ini mendukung berbagai layanan, termasuk API berbasis cloud (seperti OpenAI), model lokal (melalui KoboldAI dan lainnya), dan bahkan opsi gratis seperti AI Horde.

### Jantung SillyTavern: Kartu Karakter
Seluruh pengalaman dibangun di sekitar "Kartu Karakter." Kartu karakter adalah kumpulan prompt yang mendefinisikan kepribadian, latar belakang, dan perilaku AI. Kartu-kartu ini sangat serbaguna dan dapat digunakan untuk membuat karakter fiksi, simulasi tokoh terkenal, asisten khusus, atau petualangan interaktif.

Anda dapat mengunduh kartu yang sudah jadi dari komunitas atau membuat sendiri dari awal. Membuat karakter itu sederhana: cukup beri nama, deskripsi kepribadiannya, dan pesan pertama untuk mengatur nada. Untuk narasi yang lebih kompleks, Anda bahkan dapat mendefinisikan skenario spesifik dan peran Anda sendiri di dalamnya, memberikan AI prompt yang kaya untuk dikembangkan.

### Mengapa Menerapkan SillyTavern di Zeabur?

Meskipun Anda dapat menjalankan SillyTavern di mesin lokal, menerapkannya di Zeabur menawarkan keuntungan yang signifikan:

- **Kesederhanaan:** Lewati penyiapan yang rumit dan konfigurasi teknis. Templat sekali klik Zeabur menangani semuanya untuk Anda.
- **Aksesibilitas:** Akses SillyTavern Anda dari perangkat apa pun dengan browser web, di mana saja di dunia. Tidak perlu membuat komputer rumah Anda tetap menyala.
- **Hemat Biaya:** Model bayar sesuai pemakaian Zeabur dan tingkat gratis yang murah hati menjadikannya solusi yang terjangkau untuk proyek pribadi.
- **Keandalan:** Manfaatkan infrastruktur yang stabil dan terkelola tanpa khawatir tentang pemeliharaan server.

### Menerapkan SillyTavern di Zeabur: Panduan Langkah demi Langkah

Dengan templat sekali klik Zeabur, Anda dapat beralih dari nol menjadi hub obrolan AI yang berfungsi penuh hanya dalam beberapa menit. Ikuti langkah-langkah sederhana ini.

---

**Langkah 1: Temukan Templat SillyTavern**

Pertama, navigasikan ke pasar Zeabur. Di bilah pencarian, ketik "**SillyTavern**" dan pilih templat resmi untuk memulai.

![Step 1](https://cdn.zeabur.com/sillytavern/step%201%20.png)

---

**Langkah 2: Mulai Penerapan**

Di halaman informasi templat, klik tombol ungu "**Deploy**" yang menonjol untuk memulai proses penyiapan.

![Step 2](https://cdn.zeabur.com/sillytavern/step%202.png)

---

**Langkah 3: Pilih Domain Anda**

Sebuah jendela akan muncul meminta Anda untuk mengatur nama domain untuk instance SillyTavern Anda. Pilih nama yang unik, dan Zeabur akan secara otomatis membuat URL publik untuk Anda (misalnya, `your-name.zeabur.app`). Setelah Anda memilih nama, klik "**Confirm**".

![Step 3](https://cdn.zeabur.com/sillytavern/step%203.png)

---

**Langkah 4: Biarkan Zeabur Melakukan Keajaibannya**

Zeabur sekarang akan mengambil alih dan menangani seluruh penerapan untuk Anda. Anda akan melihat layar status yang menunjukkan bahwa layanan Anda sedang dimulai. Proses ini sepenuhnya otomatis dan biasanya memakan waktu kurang dari satu menit.

![Step 4](https://cdn.zeabur.com/sillytavern/step%204.png)

---

**Langkah 5: Akses Layanan dan Kredensial Anda**

Setelah penerapan selesai, Anda akan diarahkan ke dasbor layanan Anda. Anda akan melihat status berubah menjadi "**Running**". Di halaman ini, temukan domain publik Anda untuk mengakses SillyTavern Anda dan nama pengguna default (`user`) serta kata sandi (`password`) untuk mengamankan instance Anda.

![Step 5](https://cdn.zeabur.com/sillytavern/step%205.png)

---

**Langkah 6: Selamat Datang di SillyTavern!**

Klik tautan domain publik Anda. Layar selamat datang SillyTavern akan terbuka di tab baru. Hal pertama yang perlu Anda lakukan adalah membuat persona pengguna untuk memulai obrolan.

![Step 6](https://cdn.zeabur.com/sillytavern/step%206.png)

---

**Langkah 7: Mulai Mengobrol!**

Selesai! SillyTavern pribadi Anda sekarang aktif. Anda dapat mulai berinteraksi dengan asisten default, terhubung ke API AI, dan mulai membuat karakter unik Anda sendiri.

![Step 7](https://cdn.zeabur.com/sillytavern/step%207.png)

<figure className="markdown-image">
  <video
    src="https://cdn.zeabur.com/Silly%20Tavern%20Basic%20Usage%20without%20zoom%20in%20zoom%20out.mp4"
    controls
    playsInline
    preload="metadata"
    className="mt-8 w-full rounded-xl shadow-lg transition-all duration-200 hover:shadow-2xl sm:mt-12 lg:mt-16 lg:hover:scale-105"
  />
  <figcaption>Demo penggunaan dasar Silly Tavern</figcaption>
</figure>

### Buka Lebih Banyak Kekuatan dengan Ekstensi

Di luar fitur intinya, kekuatan sejati SillyTavern terletak pada **ekstensinya**. Pengaya ini membuka kemampuan yang sama sekali baru, mengubah pengalaman Anda dari chatbot sederhana menjadi suite kreatif multimedia. Berikut adalah tiga yang menonjol:

1. **Pembuatan Gambar Stable Diffusion / FLUX / DALL-E:** Pengubah permainan untuk penceritaan visual. Hasilkan gambar karakter dan adegan Anda langsung di dalam obrolan, mengubah percakapan Anda menjadi cerita yang hidup dan bergambar.
2. **Teks-ke-Suara (TTS):** Mendengar respons karakter AI Anda diucapkan dengan lantang menambahkan lapisan kepribadian yang mendalam. Ekstensi ini membuat interaksi terasa jauh lebih dekat dengan percakapan asli.
3. **Pencarian Web:** Beri karakter AI Anda akses ke informasi dunia nyata yang terkini. Ini memungkinkan mereka untuk membahas peristiwa terkini dan merujuk pengetahuan eksternal, memperluas cakupan percakapan yang mungkin secara luas.

### Gerbang Anda Menuju Percakapan AI Tanpa Batas

Dengan menggabungkan kekuatan kreatif SillyTavern dengan penerapan Zeabur yang mudah, siapa pun dapat meluncurkan platform obrolan AI pribadi dan kuat mereka sendiri. Saatnya berhenti hanya membaca tentang masa depan AI dan mulai menciptakan cerita Anda sendiri. Terapkan instance Anda hari ini dan temukan betapa tak terbatasnya imajinasi Anda.
