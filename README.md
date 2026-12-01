# Laporan PKL

Website dokumentasi Praktik Kerja Lapangan (PKL) yang dikembangkan menggunakan Next.js sebagai media untuk menyajikan informasi, pengalaman, kegiatan, dan hasil pembelajaran selama pelaksanaan PKL di **PT Digital Solusi Group**.

Website ini dirancang dengan antarmuka modern, responsif, serta mendukung dua bahasa, yaitu Bahasa Indonesia dan Bahasa Inggris.

## ✨ Fitur

- **Responsive Design** - Tampilan yang menyesuaikan berbagai ukuran layar, mulai dari desktop hingga perangkat mobile.
- **Multi-language** - Mendukung Bahasa Indonesia dan Bahasa Inggris menggunakan sistem internasionalisasi.
- **Dark & Light Mode** - Pilihan tema tampilan yang dapat disesuaikan.
- **Interactive Globe** - Visualisasi globe 3D dengan koneksi antar lokasi.
- **Documentation Gallery** - Galeri foto untuk mendokumentasikan kegiatan selama PKL.
- **Modern UI** - Antarmuka minimalis dengan animasi dan elemen visual interaktif.

## 🛠️ Teknologi

| Teknologi | Kegunaan |
|---|---|
| Next.js 16 | Framework React untuk pengembangan aplikasi web |
| React 19 | Library antarmuka pengguna |
| TypeScript | Type safety dan pengembangan kode |
| Tailwind CSS 4 | Styling dan responsive layout |
| next-intl | Internasionalisasi dan pengelolaan bahasa |
| next-themes | Pengelolaan dark mode dan light mode |
| Three.js | Visualisasi globe 3D |
| Lucide React | Ikon antarmuka |

## 📁 Struktur Project

```text
.
├── app/
│   └── [locale]/
│       ├── page.tsx
│       ├── About-Me/
│       ├── Introduction/
│       ├── Company-Profile/
│       ├── Competence/
│       ├── Benefits/
│       ├── Report/
│       ├── Closing/
│       └── Documentation/
│
├── components/
│   ├── providers/
│   ├── ui/
│   └── widgets/
│
├── il8n/
│   └── getMessages.ts
│
├── messages/
│   ├── id/
│   └── en/
│
├── public/
│   ├── DSG/
│   ├── Profile/
│   └── documentation/
│
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Instalasi dan Menjalankan Project

### 1. Clone Repository

```bash
git clone <repository-url>
```

### 2. Masuk ke Direktori Project

```bash
cd laporan
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Jalankan Development Server

```bash
npm run dev
```

### 5. Buka Website

Akses alamat berikut melalui browser:

```text
http://localhost:3000
```

## 🏗️ Build untuk Production

Untuk membuat build aplikasi:

```bash
npm run build
```

Menjalankan aplikasi dalam mode production:

```bash
npm run start
```

## 🌐 Bahasa

Website ini mendukung dua bahasa:

- `id` - Bahasa Indonesia.
- `en` - English.

Pengelolaan konten bahasa dilakukan melalui file JSON di dalam direktori `messages`.

## 📄 Halaman Website

| Halaman | Deskripsi |
|---|---|
| Beranda | Halaman utama dan pengenalan website |
| Biodata | Informasi pribadi peserta PKL |
| Pendahuluan | Latar belakang, tujuan, dan informasi PKL |
| Profil Iduka | Profil perusahaan tempat pelaksanaan PKL |
| Kompetensi | Kompetensi dan keterampilan yang dipelajari |
| Benefits | Manfaat yang diperoleh selama PKL |
| Laporan Kegiatan | Dokumentasi aktivitas dan pekerjaan |
| Penutup | Kesimpulan, kesan, dan saran |
| Dokumentasi | Galeri foto kegiatan PKL |

## 👨‍💻 Developer

**Prayoga Majasta Mahendra**

Dikembangkan sebagai bagian dari dokumentasi dan laporan pelaksanaan Praktik Kerja Lapangan (PKL) di **PT Digital Solusi Group**.

---

© 2026 Prayoga Majasta Mahendra. All Rights Reserved.