# Creando un Bot de IA Personalizado con Silly Tavern en Zeabur

> Una guía paso a paso para desplegar tu propio compañero de rol con IA sin mantenimiento.

<AIHubShutdownNotice />

## Membangun Komunitas Chatbot AI Anda: Panduan Langkah demi Langkah Deploy Silly Tavern di Zeabur

Pernahkah Anda bermimpi memiliki server obrolan pribadi yang penuh dengan karakter AI yang unik? Bayangkan menyusun alur cerita yang rumit, terlibat dalam obrolan grup yang dinamis, atau sekadar mengobrol santai dengan bot yang Anda buat sendiri. Dengan kekuatan Silly Tavern dan kemudahan **Zeabur**, imajinasi itu bisa menjadi kenyataan dalam hitungan detik.

Panduan ini akan membawa Anda melalui seluruh proses, mulai dari membuat API Key AI di [Zeabur AI Hub](https://zeabur.com/ai-hub) hingga membangun obrolan grup yang hidup. Kami akan menggunakan kasus penggunaan nyata untuk mengilustrasikan setiap langkah.

### **Langkah 1: Deploy Instance Silly Tavern Anda di Zeabur**

Langkah pertama adalah membuat instance Silly Tavern Anda aktif dan berjalan.

1. Buka [Halaman Template Zeabur](https://zeabur.com/templates).
2. Cari "Silly Tavern" dan klik Deploy.
3. Selama proses pengaturan, pilih nama domain (contoh: `my-tavern.zeabur.app`).
4. Saat status deployment menunjukkan "Running" (Berjalan), klik nama domain Anda untuk membuka situs web Silly Tavern yang baru.

**[👉 Pengingat Halaman: PENTING! Biarkan tab browser Silly Tavern yang baru dibuka ini tetap aktif. Kita akan kembali ke sini di Langkah 3.]**

### **Langkah 2 & 3: Kunci Percakapan — Mengatur API Key Anda**

Ini adalah langkah yang sangat penting. Chatbot Anda memerlukan "otak", yang berfungsi melalui API Key. Kita akan menggunakan Zeabur AI Hub untuk melakukan ini.

### **Bagian A: Mendapatkan Kunci dari Zeabur**

**[👉 Pengingat Halaman: Biarkan tab Silly Tavern Anda tetap terbuka. Silakan buka "tab browser baru" untuk langkah ini.]**

1. Buka halaman [Zeabur AI Hub](https://zeabur.com/ai-hub).
2. Klik **"Create API Key"** (Buat Kunci API).
3. Beri nama kunci Anda, lalu klik **"Create Key"**.
4. Segera **salin API Key** tersebut dan simpan dengan aman (kunci ini tidak akan ditampilkan lagi).
5. Di halaman yang sama, temukan **Endpoint URL**. Salin salah satu yang paling dekat dengan lokasi Anda (contoh: `https://sfo1.aihub.zeabur.ai/`).

### **Bagian B: Menghubungkan Kunci ke Silly Tavern**

**[👉 Pengingat Halaman: Sekarang, tutup tab Zeabur AI Hub dan beralih kembali ke tab Silly Tavern Anda.]**

1. Di antarmuka Silly Tavern, lihat bilah bagian atas dan temukan **Ikon Koneksi API** (biasanya terlihat seperti **steker 🔌**).
2. Di menu yang terbuka:
    - **API Type (Tipe API):** Pilih **"OpenAI Compatible"**.
    - **API Key (Kunci API):** Tempel (paste) kunci yang baru saja Anda buat.
    - **Custom Endpoint (Endpoint Kustom):** Tempel URL yang telah Anda salin (contoh: `https://sfo1.aihub.zeabur.ai/`).
3. Klik **Connect** (Sambungkan). Lampu hijau atau pesan sukses berarti Anda sudah siap.

### **Langkah 4: Menyesuaikan (Fine-tuning) AI**

Karena otaknya sudah terhubung, mari kita sesuaikan cara berpikirnya.

**[👉 Pengingat Halaman: Tetap di menu API/steker 🔌, atau cari ikon "A" / slider untuk pengaturan pembuatan teks.]**

- **Token Context (Memory / Memori Konteks):** Atur antara **4096 hingga 8192**. Ini menentukan seberapa banyak percakapan yang dapat diingat oleh AI.
- **Max Response Length (Panjang Respon Maksimal):** Atur antara **200 hingga 400 tokens**. Ini mengontrol seberapa panjang AI berbicara dalam satu waktu.
- **Top K (Creativity / Kreativitas):** Atur antara **20 hingga 50**.

### **Langkah 5: Memperkaya Dunia Anda — Mengimpor Karakter**

Tavern (kedai) yang kosong sama sekali tidak menyenangkan! Mari kita cari beberapa karakter.

### **Bagian A: Mencari Kartu Karakter**

**[👉 Pengingat Halaman: Buka "tab baru" dan kunjungi situs web perpustakaan karakter.]**

1. Jelajahi [aicharactercards.com](http://aicharactercards.com/) atau [chub.ai](http://chub.ai/).
2. Temukan karakter yang Anda sukai.
3. Cari tombol **"Copy URL"** (atau klik kanan pada tombol "Download" dan pilih "Copy link address").

### **Bagian B: Mengimpor ke Silly Tavern**

**[👉 Pengingat Halaman: Beralih kembali ke tab Silly Tavern Anda.]**

1. Klik **Ikon Manajemen Karakter** di pojok kanan atas (biasanya terlihat seperti **potret orang 👤** atau kartu ID).
2. Klik tombol **"Import Character"** (terlihat seperti ikon unggah awan atau unduh file).
3. Pilih **"Import from URL"** (Impor dari URL).
4. Tempel tautan yang Anda salin dari situs lain, lalu klik impor.

Karakter Anda sekarang akan muncul dalam daftar!

### **Langkah 6: Biarkan Obrolan Dimulai!**

**[👉 Pengingat Halaman: Klik kartu karakter yang baru saja Anda impor dalam daftar.]**

Dengan karakter yang telah diimpor dan pengaturan yang selesai, semuanya sudah siap. Pilih karakter, ketik sapaan di bilah obrolan di bagian bawah, dan saksikan keajaiban terjadi!

### **Langkah 7: Semakin Ramai Semakin Meriah — Membuat Obrolan Grup**

Ingin melihat bagaimana karakter berinteraksi satu sama lain?

1. **Mulai Grup:**
    - **Opsi A:** Di bilah obrolan bawah, klik **"Menu Hamburger" (ikon tiga garis)** dan pilih **"Turn into a group chat"**.
    - **Opsi B:** Di menu manajemen karakter (👤), klik ikon **"Create Group"**.
2. **Tambahkan Anggota:**
    - **[👉 Pengingat Halaman: Lihat panel sebelah kanan]**. Klik tanda **"+"** di sebelah karakter untuk menambahkannya ke obrolan saat ini.
3. **Kontrol Obrolan:**
    - Anda dapat mengaktifkan **"Allow self-respond"** (Izinkan respon otomatis) di pengaturan grup agar mereka berbicara sendiri, atau memicu mereka untuk berbicara secara manual.

### **Perjalanan Anda Dimulai Di Sini**

Selamat!!

Anda telah membangun pengaturan yang sempurna antara Zeabur, AI Hub, dan database eksternal.

Sekarang, Anda siap membangun cerita Anda sendiri. Selamat mengobrol!
