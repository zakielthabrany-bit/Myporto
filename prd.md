# Product Requirement Document (PRD) - Website Portofolio ZET
## Metadata Perencanaan
*   **Nama Proyek:** Website Portofolio Kreatif "ZET"
*   **Versi PRD:** 1.0 (AI-Agent Optimized)
*   **Status Proyek:** Ready for AI Dev
*   **Jenis Struktur:** One-Page Scroll (Single Page Application dengan Smooth Scrolling)

---

## 1. Tentang Website yang Mau Dibuat (About)

### 1.1 Deskripsi Singkat
Website ini adalah portofolio interaktif satu halaman (one-page scroll) yang dirancang khusus untuk **ZET**[cite: 1]. Platform ini berfungsi sebagai pameran digital untuk menampilkan karya profesional di bidang **Fotografi, Videografi, Editing, dan Desain Grafis**[cite: 1]. Masalah yang diselesaikan adalah kebutuhan akan ruang pameran visual yang ringkas, cepat dimuat, dan mampu mengonversi pengunjung menjadi klien potensial tanpa navigasi yang membingungkan.

### 1.2 Target Pengguna (User Persona)
*   **Pengguna Utama:** Calon klien, *creative director*, manajer pemasaran, agensi media, atau pemilik bisnis yang membutuhkan jasa produksi visual profesional. Mereka adalah tipe pengguna yang sibuk, menghargai estetika tinggi, dan membutuhkan informasi kapabilitas kreator secara cepat.
*   **Pengguna Pendukung / Admin:** ZET selaku pemilik portofolio yang memerlukan kemudahan dalam memperbarui aset file, mengubah detail kontak, atau memperbarui tautan karya secara mandiri melalui struktur kode yang bersih atau CMS ringan.

### 1.3 Key Value Proposition
*   **One-Page Seamless Navigation:** Seluruh informasi krusial (Karya, Profil, Layanan, Kontak) disusun secara vertikal ke bawah, memberikan pengalaman menjelajah yang mengalir tanpa interupsi *loading* halaman.
*   **High-Fidelity Showcase:** Optimalisasi performa untuk memuat aset gambar resolusi tinggi (Fotografi/Desain) dan pemutaran video (Videografi/Editing) secara instan.
*   **Direct Conversion Flow:** Penempatan tombol aksi (*Call to Action*) yang strategis di sepanjang alur gulir layar untuk mengarahkan pengguna langsung ke saluran komunikasi personal (WhatsApp/Email).

---

## 2. Appflow atau Webflow (User Journey & Routing)

### 2.1 Peta Rute URL (Routing Map)
Karena website menggunakan arsitektur *One-Page Scroll*, rute URL memanfaatkan *Anchor Tags* (`#`) agar navigasi tetap berada di halaman utama namun melompat ke seksi yang tepat:
*   `/` -> **Halaman Utama (Root)** (Memuat seluruh konten website dari atas ke bawah)
*   `/#home` -> **Seksi Hero** (Sambutan visual pertama dan *headline* utama)
*   `/#about` -> **Seksi Profil** (Narasi singkat mengenai latar belakang, keahlian, dan *tools*)
*   `/#portfolio` -> **Seksi Galeri** (Etalase dinamis hasil karya berdasarkan kategori)
*   `/#services` -> **Seksi Layanan** (Detail penawaran jasa: Fotografi, Videografi, Editing, Desain)
*   `/#contact` -> **Seksi Kontak** (Formulir pesan dan tautan sosial media resmi)

### 2.2 Alur Pengguna (User Flow Steps)
1.  **Langkah 1 (Landing & Impression):** Pengunjung membuka URL `/` -> Sistem memuat animasi pembuka (*pre-loader*) -> Pengunjung melihat bagian `/#home` yang menyajikan visual terbaik dari ZET.
2.  **Langkah 2 (Exploration):** Pengunjung menggulir layar ke bawah (*scroll down*) atau mengeklik menu "Portfolio" di navbar -> Layar melakukan pergeseran mulus (*smooth scroll*) ke seksi `/#portfolio` -> Pengunjung memilih tab kategori (misal: "Videografi") -> Galeri menyaring dan menampilkan karya yang relevan secara instan tanpa memuat ulang halaman.
3.  **Langkah 3 (Conversion):** Pengunjung tertarik dengan kualitas karya -> Melanjutkan guliran ke seksi `/#contact` atau klik tombol "Hubungi ZET" -> Pengunjung mengisi form pesan atau memilih ikon WhatsApp -> Diarahkan ke aplikasi chat atau mendapatkan notifikasi pesan berhasil terkirim.

---

## 3. Fitur Utama (Core Features)

### 3.1 Sticky Navigation Bar dengan Active Section Indicator
*   **Deskripsi:** Menu navigasi di bagian atas layar yang posisinya tetap terkunci (*sticky*) saat pengguna menggulir halaman ke bawah. Menu ini memiliki indikator visual yang otomatis berubah mengikuti posisi seksi yang sedang aktif di layar pengguna.
*   **Aturan Logika Bisnis & Validasi (Wajib bagi AI):**
    *   Perpindahan posisi layar saat menu diklik wajib menggunakan animasi *smooth scrolling* (tidak boleh langsung melompat kasar).
    *   Deteksi seksi aktif pada navbar (*scrollspy*) harus memiliki toleransi jarak (*offset*) sebesar tinggi navbar agar pergantian status menu aktif terjadi tepat sebelum seksi mencapai batas atas layar.

### 3.2 Galeri Portofolio Interaktif dengan Sistem Tab Filter
*   **Deskripsi:** Komponen utama yang menampilkan karya-karya terbaik ZET, dibagi menjadi 4 kategori besar: Fotografi, Videografi, Editing, dan Desain Grafis[cite: 1].
*   **Aturan Logika Bisnis & Validasi (Wajib bagi AI):**
    *   Secara default, tab "Semua" harus aktif saat halaman pertama kali dimuat.
    *   Proses pemfilteran karya ketika tab ditekan wajib menggunakan animasi transisi halus (misalnya efek *fade-in* atau pergeseran posisi elemen) dan dilakukan di sisi klien (*client-side filtering*) tanpa memicu *reload* halaman.
    *   Semua file gambar wajib menerapkan metode *lazy loading* dan menggunakan format modern terkompresi (seperti WebP atau AVIF).
    *   Untuk portofolio Videografi dan Editing, dilarang memuat video berukuran besar secara langsung di awal. Gunakan sistem *lightbox player* (jendela pop-up video) yang ditarik dari *embed link* pihak ketiga (YouTube/Vimeo) atau ditangguhkan pemuatannya (*deferred loading*) sampai tombol putar diklik.

### 3.3 Formulir Kontak Terintegrasi
*   **Deskripsi:** Formulir di bagian akhir halaman untuk memfasilitasi pesan masuk dari calon klien potensial secara langsung.
*   **Aturan Logika Bisnis & Validasi (Wajib bagi AI):**
    *   Field Input: Nama (Wajib, minimal 3 karakter), Email (Wajib, harus divalidasi dengan format standar alamat email), dan Pesan (Wajib, minimal 10 karakter).
    *   Sistem tidak boleh mengeksekusi pengiriman data sebelum seluruh validasi di atas terpenuhi dan harus menampilkan pesan galat (*error message*) yang jelas di bawah field yang tidak valid.

---

## 4. Ketentuan UI Responsif (Mobile Responsiveness)

### 4.1 Tata Letak Struktur
*   Tata letak mengadopsi pendekatan susunan seksi vertikal yang bersih, mengutamakan ruang kosong yang cukup (*whitespace*) agar konten visual di dalam portofolio dapat terlihat menonjol tanpa gangguan elemen dekoratif yang berlebihan.

### 4.2 Aturan Responsif
*   **Tampilan Desktop (Lebar Layar >= 768px):** Menu navigasi ditampilkan utuh secara horizontal di kanan atas. Galeri portofolio disusun menggunakan sistem grid multi-kolom (3 hingga 4 kolom gambar/video per baris). Seksi kontak dibagi menjadi dua kolom berdampingan (sisi kiri untuk informasi media sosial, sisi kanan untuk formulir).
*   **Tampilan Mobile (Lebar Layar < 768px):** Menu navigasi horizontal disembunyikan dan dialihkan ke dalam *hamburger menu* atau *floating navigation button* di area bawah layar agar mudah dijangkau satu tangan. Grid portofolio otomatis berubah menjadi susunan 1 atau maksimal 2 kolom vertikal. Ukuran tombol dan area klik disesuaikan minimal sebesar 44x44 piksel demi kenyamanan navigasi sentuh.

---

## 5. Tech Stack & Dependensi (Tech Stack)

### 5.1 Spesifikasi Teknologi Utama
*   **Frontend Framework:** Next.js (App Router) atau React.js (Vite) untuk menjamin kecepatan *rendering* komponen serta manajemen routing satu halaman yang efisien.
*   **Styling Engine:** Tailwind CSS (untuk penyusunan tata letak utilitas yang cepat, konsisten, dan sangat responsif).
*   **Animation Library:** Framer Motion (wajib digunakan untuk menangani transisi animasi tata letak pada filter portofolio, efek *fade-in* per seksi saat di-*scroll*, dan animasi menu).
*   **Media Optimization:** Cloudinary SDK atau Next.js Image Component untuk menangani optimasi pengiriman aset visual secara otomatis berdasarkan perangkat pengguna.
*   **Deployment:** Vercel atau Netlify untuk memastikan kecepatan akses global yang optimal melalui CDN.