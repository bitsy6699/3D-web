PRODUCT REQUIREMENT DOCUMENT (PRD)
## Loehoer Corp - Platform Produk, Jasa & Layanan Terpadu

| **Dokumen** | **Detail** |
|:---|:---|
| **Nama Produk** | Loehoer Corp |
| **Versi Dokumen** | v1.0 |
| **Tanggal** | 26 Mei 2026 |
| **Penulis** | [Nama Anda] |
| **Status** | Draft |

---

## Daftar Isi
1. [Ringkasan Eksekutif](#1-ringkasan-eksekutif)
2. [Visi & Tujuan Produk](#2-visi--tujuan-produk)
3. [Target Pengguna](#3-target-pengguna)
4. [Cakupan Fitur](#4-cakupan-fitur)
5. [User Flow](#5-user-flow)
6. [Aturan Bisnis](#6-aturan-bisnis)
7. [Spesifikasi Teknis](#7-spesifikasi-teknis)
8. [Model Bisnis & Monetisasi](#8-model-bisnis--monetisasi)
9. [Risiko & Mitigasi](#9-risiko--mitigasi)
10. [Tim & Timeline](#10-tim--timeline)
11. [Lampiran](#11-lampiran)

---

## 1. Ringkasan Eksekutif

**Loehoer Corp** adalah platform digital terpadu yang menyediakan tiga lini utama dalam satu ekosistem: **produk fisik**, **jasa/profesional**, dan **layanan digital**. Website ini dirancang sebagai *one-stop destination* bagi pelanggan untuk menemukan, membeli, dan memesan berbagai kebutuhan—dari produk fashion, gadget, jasa fotografi, konsultan bisnis, hingga layanan langganan digital seperti hosting dan desain grafis.

### Latar Belakang
- Konsumen modern menginginkan kemudahan akses ke berbagai jenis kebutuhan dalam satu platform
- Pelaku UMKM, freelancer, dan penyedia jasa kesulitan menemukan platform yang mewadahi produk dan jasa sekaligus
- Tren *super app* dan *ecosystem platform* terus meningkat di Indonesia

### Unique Selling Proposition (USP)
> **"Satu Platform, Segala Kebutuhan"** — Produk, Jasa, dan Layanan Digital dalam satu tempat.

---

## 2. Visi & Tujuan Produk

### 2.1 Visi
Menjadi platform digital terdepan yang menghubungkan penyedia produk, jasa profesional, dan layanan digital dengan pelanggan di seluruh Indonesia.

### 2.2 Tujuan & Metrik Sukses

| **Tujuan** | **Key Result / Metrik** | **Batas Waktu** |
|:---|:---|:---|
| Membangun basis pengguna yang kuat | 25.000 pengguna terdaftar | 6 bulan |
| Mendapatkan mitra penyedia (seller & provider) | 500 mitra aktif | 12 bulan |
| Mencapai transaksi multi-kategori | 1.000 transaksi/bulan | 6 bulan |
| Kepuasan pelanggan tinggi | Rating > 4.5 dari ulasan pengguna | 12 bulan |
| Brand recognition di Indonesia | 100.000 unique visitors/bulan | 12 bulan |

---

## 3. Target Pengguna

### 3.1 Persona Pembeli / Pelanggan

| **Persona** | **Deskripsi** | **Kebutuhan Utama** | **Pain Points** |
|:---|:---|:---|:---|
| **Pekerja Profesional Sibuk** | Karyawan/pebisnis 25-40 tahun, butuh efisiensi | Beli produk kebutuhan sehari-hari, cari jasa profesional (fotografer, konsultan), langganan layanan digital | Tidak punya waktu cari di banyak platform berbeda |
| **UMKM & Pebisnis Kecil** | Pemilik usaha kecil, 22-45 tahun | Cari supplier produk, jasa desain logo, layanan pembuatan website, konsultan pajak | Budget terbatas, butuh penyedia terpercaya |
| **Generasi Muda Digital** | Mahasiswa/fresh graduate, 18-28 tahun | Produk kekinian (fashion, aksesoris), jasa editing foto/video, template desain | Ingin serba instan, harga terjangkau, banyak pilihan |
| **Ibu Rumah Tangga Modern** | Ibu 30-50 tahun, aktif online | Produk rumah tangga, jasa bersih-bersih, jasa les privat anak, produk kecantikan | Butuh rekomendasi terpercaya, bisa bandingkan harga |

### 3.2 Persona Mitra / Penyedia

| **Persona** | **Deskripsi** | **Kebutuhan Utama** |
|:---|:---|:---|
| **Penjual Produk (Seller)** | UMKM/toko online yang menjual barang fisik | Dashboard kelola produk, laporan penjualan, integrasi pengiriman |
| **Penyedia Jasa (Service Provider)** | Freelancer, profesional, agensi kecil | Profil portofolio, sistem booking, manajemen pesanan jasa |
| **Penyedia Layanan Digital** | Developer, desainer, penyedia SaaS | Sistem langganan (*subscription*), pengiriman file digital, lisensi produk digital |

---

## 4. Cakupan Fitur

### 4.1 Modul Katalog & Pencarian (Semua Pengguna)

| **ID** | **Fitur** | **Deskripsi Detail** | **Prioritas** |
|:---|:---|:---|:---|
| F-01 | **Homepage Terpadu** | Banner promo, highlight 3 kategori utama (Produk, Jasa, Layanan Digital), rekomendasi personal, pencarian global | P0 (MVP) |
| F-02 | **Pencarian Multi-Kategori** | Cari produk, jasa, dan layanan digital dalam satu search bar, hasil dikelompokkan per kategori | P0 |
| F-03 | **Filter & Sortir** | Filter: kategori, subkategori, harga, lokasi (untuk jasa), rating; Sortir: terbaru, terlaris, termurah, rating tertinggi | P0 |
| F-04 | **Halaman Detail Item** | Gambar/video, deskripsi, harga, rating & ulasan, profil mitra, FAQ | P0 |

### 4.2 Modul Produk Fisik

| **ID** | **Fitur** | **Deskripsi Detail** | **Prioritas** |
|:---|:---|:---|:---|
| P-01 | **Varian Produk** | Pilih warna, ukuran, tipe dalam satu halaman produk | P0 |
| P-02 | **Stok Real-Time** | Stok berkurang otomatis saat checkout, notifikasi stok habis | P0 |
| P-03 | **Ongkos Kirim Otomatis** | Hitung ongkir berdasarkan lokasi pembeli & kurir (JNE, J&T, SiCepat, dll) | P0 |
| P-04 | **Keranjang Belanja** | Gabung produk dari banyak seller, tampilkan total + ongkir per seller | P0 |
| P-05 | **Wishlist Produk** | Simpan produk favorit untuk dibeli nanti | P2 |

### 4.3 Modul Jasa / Profesional

| **ID** | **Fitur** | **Deskripsi Detail** | **Prioritas** |
|:---|:---|:---|:---|
| J-01 | **Sistem Booking** | Pilih tanggal & jam tersedia, booking slot, konfirmasi otomatis | P0 |
| J-02 | **Form Kebutuhan Custom** | Form input detail kebutuhan sebelum pesan (brief, referensi, requirement) | P0 |
| J-03 | **Portofolio Provider** | Galeri hasil kerja sebelumnya, sertifikasi, pengalaman | P1 |
| J-04 | **Chat dengan Provider** | Tanya-tanya sebelum booking via chat real-time dalam platform | P1 |
| J-05 | **Review & Rating Provider** | Rating bintang 1-5, ulasan detail setelah jasa selesai | P1 |
| J-06 | **Jasa Berlangganan** | Booking jasa rutin mingguan/bulanan (misal: cleaning service) | P2 |

### 4.4 Modul Layanan Digital

| **ID** | **Fitur** | **Deskripsi Detail** | **Prioritas** |
|:---|:---|:---|:---|
| D-01 | **Produk Digital** | Template, e-book, preset, software—langsung download setelah beli | P0 |
| D-02 | **Layanan Berlangganan (SaaS)** | Paket bulanan/tahunan, auto-renewal, riwayat langganan | P1 |
| D-03 | **Kirim File Custom** | Provider upload hasil kerja (desain, source code) langsung ke akun pembeli | P1 |
| D-04 | **Lisensi Digital** | Informasi lisensi penggunaan (personal, komersial, extended) | P2 |

### 4.5 Modul Transaksi & Pembayaran

| **ID** | **Fitur** | **Deskripsi Detail** | **Prioritas** |
|:---|:---|:---|:---|
| T-01 | **Checkout Terpadu** | Checkout gabungan (produk + jasa + digital) dalam satu transaksi | P0 |
| T-02 | **Multi-Payment Gateway** | Bank transfer, e-wallet (GoPay, OVO, DANA, ShopeePay), QRIS, minimarket, kartu kredit/debit | P0 |
| T-03 | **Invoice Digital** | Invoice otomatis setelah pembayaran sukses, bisa diunduh PDF | P1 |
| T-04 | **Kode Promo & Diskon** | Voucher diskon, cashback, promo tanggal tertentu | P1 |
| T-05 | **Sistem Refund** | Pengajuan refund, tracking status, otomatis jika memenuhi syarat | P2 |

### 4.6 Modul Akun & Profil

| **ID** | **Fitur** | **Deskripsi Detail** | **Prioritas** |
|:---|:---|:---|:---|
| A-01 | **Registrasi & Login** | Email/phone + password, Google login, Apple ID | P0 |
| A-02 | **Profil Pengguna** | Foto, nama, alamat, nomor telepon, riwayat transaksi | P0 |
| A-03 | **Multi-Alamat** | Simpan beberapa alamat pengiriman (rumah, kantor, dll) | P1 |
| A-04 | **Notifikasi** | Email, in-app, push notifikasi untuk status pesanan, promo | P1 |
| A-05 | **Pusat Bantuan** | FAQ, live chat support, ticket system | P2 |

### 4.7 Modul Dashboard Mitra (Seller & Provider)

| **ID** | **Fitur** | **Deskripsi Detail** | **Prioritas** |
|:---|:---|:---|:---|
| M-01 | **Registrasi Mitra** | Upload KTP, NPWP (opsional), data bank, verifikasi admin | P0 |
| M-02 | **Manajemen Produk/Jasa/Layanan** | CRUD item, set harga, atur stok (produk) / slot (jasa) | P0 |
| M-03 | **Manajemen Pesanan** | Terima/tolak pesanan, update status, input nomor resi | P0 |
| M-04 | **Dashboard Analitik** | Grafik penjualan, produk terlaris, pendapatan, traffic | P1 |
| M-05 | **Chat dengan Pembeli** | Inbox terpusat untuk komunikasi dengan pelanggan | P1 |
| M-06 | **Pencairan Dana** | Riwayat saldo, jadwal pencairan, rekening tujuan | P2 |

### 4.8 Modul Admin (Super Admin Loehoer Corp)

| **ID** | **Fitur** | **Deskripsi** |
|:---|:---|:---|
| AD-01 | **Manajemen Pengguna & Mitra** | Verifikasi mitra baru, blokir/aktifkan akun |
| AD-02 | **Manajemen Konten** | Banner homepage, kategori, kampanye promo |
| AD-03 | **Manajemen Transaksi** | Monitoring transaksi, penanganan dispute, approval refund |
| AD-04 | **Laporan & Analitik** | Laporan GMV, komisi, pertumbuhan pengguna |

---

## 5. User Flow

### 5.1 Alur Pembelian Produk Fisik

```mermaid
flowchart TD
    A[Homepage] --> B[Pilih Kategori: Produk]
    B --> C[Cari / Filter Produk]
    C --> D[Klik Produk]
    D --> E[Pilih Varian & Jumlah]
    E --> F[Tambah ke Keranjang]
    F --> G[Checkout]
    G --> H[Pilih Alamat & Kurir]
    H --> I[Pilih Metode Bayar]
    I --> J[Bayar]
    J --> K[Pesanan Diproses Seller]
    K --> L[Seller Kirim & Input Resi]
    L --> M[Pesanan Diterima - Selesai]
5.2 Alur Pemesanan Jasa
5.3 Alur Pembelian Layanan Digital
5.4 Alur Mitra Mendaftar & Mulai Berjualan

6. Aturan Bisnis
No
Aturan
Deskripsi Detail
BR-01
Komisi Platform
Produk: 5-10% per transaksi; Jasa: 10-15%; Layanan Digital: 10-20% (tergantung kategori)
BR-02
Pencairan Dana Mitra
Produk: H+2 setelah status "Pesanan Selesai"; Jasa: H+2 setelah "Selesai & Direview"; Digital: H+1 setelah pembelian
BR-03
Refund & Retur Produk
Pembeli bisa ajukan refund maks 2 hari setelah pesanan diterima. Syarat: produk rusak/tidak sesuai deskripsi, wajib sertakan bukti foto/video
BR-04
Refund Jasa
Refund hanya jika provider tidak menyelesaikan sesuai deadline atau hasil tidak sesuai brief. Dispute diselesaikan admin
BR-05
Refund Layanan Digital
Tidak ada refund untuk produk digital yang sudah di-download. SaaS mengikuti kebijakan provider masing-masing
BR-06
Verifikasi Mitra
Semua mitra wajib upload KTP & rekening bank. Verifikasi manual oleh admin maks 2x24 jam
BR-07
Batas Harga & Kualitas
Admin berhak menolak/men-takedown listing dengan harga tidak wajar atau konten melanggar ketentuan
BR-08
Komunikasi
Semua komunikasi antara pembeli & mitra wajib melalui platform. Dilarang bertukar kontak sebelum transaksi
BR-09
Rating & Ulasan
Hanya pembeli yang sudah menyelesaikan transaksi yang bisa memberi rating & ulasan
BR-10
Multi-Cart
Keranjang bisa menampung produk, jasa, dan layanan digital sekaligus, checkout terpisah per jenis karena mekanisme berbeda


7. Spesifikasi Teknis
7.1 Tech Stack
Komponen
Teknologi Rekomendasi
Alasan
Frontend Web
Next.js 14 + TypeScript + Tailwind CSS
SSR/SSG, SEO, performa tinggi, UI modern
Backend API
Node.js (NestJS)
Modular, scalable, type-safe dengan TypeScript
Database Utama
PostgreSQL 16
Relasional untuk transaksi, pengguna, pesanan
Cache & Session
Redis
Caching produk populer, session, rate limiting
Search Engine
Elasticsearch
Pencarian lintas kategori yang cepat & relevan
File Storage
AWS S3 / Cloudinary
Gambar produk, portofolio jasa, file digital
Message Queue
RabbitMQ / BullMQ
Antrean notifikasi, email, proses async
Real-time Chat
WebSocket (Socket.io)
Chat pembeli-mitra
Payment Gateway
Midtrans / Xendit
Multi-channel payment Indonesia
Hosting
AWS / Google Cloud
Auto-scaling, high availability
CDN
Cloudflare
Optimasi asset delivery
Monitoring
Sentry + Grafana + Prometheus
Error tracking & performa

7.2 Arsitektur Sistem
text
[User/Mitra Browser]
    → Cloudflare CDN
    → Next.js Frontend (SSR/SSG)
    → API Gateway (NestJS)
    → Microservices:
        ├── Auth Service (login, register)
        ├── Product Service (produk fisik)
        ├── Service Service (jasa profesional)
        ├── Digital Service (layanan digital)
        ├── Order Service (pesanan & transaksi)
        ├── Payment Service (integrasi gateway)
        ├── Chat Service (WebSocket)
        ├── Notification Service (email, push)
        └── Search Service (Elasticsearch)
    → Databases:
        ├── PostgreSQL (data transaksi)
        ├── Redis (cache)
        └── Elasticsearch (pencarian)
7.3 Keamanan
HTTPS/TLS 1.3 di semua endpoint
Password hashing dengan bcrypt/argon2
JWT token untuk autentikasi API
Rate limiting per endpoint & IP
File upload scanning (malware detection)
OWASP Top 10 security headers
PCI-DSS compliance via payment gateway
Data encryption at rest & in transit
Backup database otomatis harian

8. Model Bisnis & Monetisasi
Sumber Pendapatan
Deskripsi
Estimasi Kontribusi
Komisi Transaksi Produk
5-10% dari harga jual per transaksi
40%
Komisi Jasa
10-15% dari nilai proyek jasa
30%
Komisi Layanan Digital
10-20% dari harga jual
15%
Langganan Mitra Premium
Fitur tambahan: prioritas listing, analytics lanjutan, badge verified
10%
Iklan & Promosi
Featured listing, banner, kampanye promosi untuk mitra
5%


9. Risiko & Mitigasi
Risiko
Dampak
Probabilitas
Mitigasi
Kompetitor besar (Tokopedia, Shopee) punya fitur serupa
Kehilangan market share
Tinggi
Fokus diferensiasi: integrasi produk+jasa+digital dalam satu platform, personalisasi, UX premium
Kualitas jasa tidak sesuai ekspektasi
Komplain, refund, reputasi buruk
Sedang
Sistem rating & review ketat, portofolio wajib, garansi kepuasan dengan mediasi admin
Produk digital dibajak/disalahgunakan
Kerugian provider
Sedang
Watermarking, DRM dasar, limit download, tracking IP
Server down saat traffic tinggi
Kehilangan transaksi
Sedang
Auto-scaling, CDN, load balancing, database read replicas
Mitra fiktif / penipuan
Pembeli dirugikan
Rendah
Verifikasi KTP & rekening wajib, sistem escrow dana, flag transaksi mencurigakan
Sengketa pembeli-mitra
Proses dispute panjang
Sedang
Tim CS khusus, kebijakan dispute jelas, SLA penyelesaian maks 7 hari kerja
Serangan siber / data breach
Kehilangan data, tuntutan hukum
Rendah
Audit keamanan rutin, penetration testing, compliance UU PDP


10. Tim & Timeline
10.1 Tim Pengembang
Role
Jumlah
Tanggung Jawab
Product Manager
1
Product vision, backlog, stakeholder coordination
UI/UX Designer
2
Design system, wireframe, prototype, user research
Frontend Developer
3
Next.js web app, responsive, integrasi API
Backend Developer
3
Microservices, database, payment integration
Mobile Developer
2
React Native/Flutter (future scope)
DevOps Engineer
1
CI/CD, cloud infrastructure, monitoring
QA Engineer
2
Automated & manual testing, performance testing
Tech Lead
1
Arsitektur, code review, technical decisions

10.2 Timeline Rilis
Fase
Durasi
Fitur Utama
MVP
Bulan 1-3
Katalog produk + jasa + digital, registrasi/login, checkout, pembayaran, dashboard mitra dasar, manajemen pesanan
V1.0
Bulan 4-6
Chat real-time, sistem booking jasa, rating & review, wishlist, notifikasi, dashboard analitik mitra
V1.5
Bulan 7-9
Layanan berlangganan (SaaS), multi-alamat, kode promo, pencarian advance dengan Elasticsearch
V2.0
Bulan 10-12
Program loyalitas, rekomendasi AI, langganan mitra premium, mobile app (React Native), iklan & promosi


11. Lampiran
11.1 Kategori Utama Loehoer Corp
🛍️ Produk Fisik
Kategori
Subkategori (Contoh)
Fashion
Pakaian pria, pakaian wanita, aksesoris, sepatu, tas
Elektronik
Gadget, aksesoris HP, laptop, audio, smart home
Rumah Tangga
Furniture, dekorasi, peralatan dapur, perlengkapan mandi
Kesehatan & Kecantikan
Skincare, makeup, suplemen, alat kesehatan
Makanan & Minuman
Makanan ringan, minuman, bahan makanan, kue
Hobi & Olahraga
Alat olahraga, buku, alat musik, mainan

🔧 Jasa Profesional
Kategori
Subkategori (Contoh)
Fotografi & Videografi
Foto wedding, product photography, video editing
Desain & Kreatif
Desain logo, branding, ilustrasi, UI/UX design
Penulisan & Konten
Copywriting, content writing, penerjemah
IT & Programming
Web development, mobile app, database, cybersecurity
Konsultan
Bisnis, keuangan, pajak, hukum, marketing
Perbaikan & Instalasi
Service AC, perbaikan elektronik, instalasi listrik
Pendidikan
Les privat, kursus online, konsultasi akademik
Kebersihan & Kecantikan
Cleaning service, salon, barber, spa

💻 Layanan Digital
Kategori
Subkategori (Contoh)
Template & Aset Digital
Template PPT, CV, undangan, preset Lightroom
Software & Tools
Lisensi software, plugin, tools productivity
E-book & Course
Buku digital, video course, materi pembelajaran
SaaS (Subscription)
Hosting, SEO tools, email marketing, VPN
Musik & Audio
Beat, jingle, sound effect, voice over
NFT & Web3
Aset digital, artwork digital

11.2 Glosarium
Istilah
Definisi
Loehoer Corp
Nama platform terpadu produk, jasa, dan layanan digital
Mitra
Penyedia produk fisik, jasa profesional, atau layanan digital
GMV
Gross Merchandise Value, total nilai transaksi di platform
SaaS
Software as a Service, layanan digital berlangganan
Escrow
Sistem penahanan dana di pihak ketiga (platform) sampai kedua pihak puas
Slot
Ketersediaan waktu/jadwal untuk jasa profesional
MVP
Minimum Viable Product, versi awal dengan fitur esensial

11.3 Referensi Kompetitor (Inspirasi)
Platform
Keunggulan
Yang Dibedakan Loehoer Corp
Tokopedia
Katalog produk besar
Loehoer Corp gabung produk + jasa + digital
Sribulancer
Fokus freelance & jasa
Loehoer Corp punya produk fisik juga
Envato Market
Produk digital lengkap
Loehoer Corp tambah produk fisik & jasa
Shopee
Fitur lengkap, promo banyak
Loehoer Corp fokus integrasi 3 lini bisnis


Dokumen ini telah disetujui oleh:
Nama
Jabatan
Tanda Tangan
Tanggal
[Nama]
CEO / Founder Loehoer Corp
_______________
//____
[Nama]
Product Manager
_______________
//____
[Nama]
Tech Lead
_______________
//____




