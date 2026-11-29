# Fathan System Monitor

Aplikasi desktop untuk memantau status perangkat keras. Proyek ini dibangun dengan Tauri, React, dan Recharts sebagai prototipe antarmuka sistem monitor.

## Fitur

- Navigasi halaman Overview, CPU, Memory, GPU, Storage, Network, Processes, dan Settings
- Tampilan ringkasan perangkat keras
- Grafik penggunaan CPU secara berkala menggunakan Recharts
- Tema terang dan gelap
- Integrasi frontend React dengan perintah backend Rust

> Saat ini sebagian data pada antarmuka masih berupa data statis atau data contoh. Pemantauan perangkat keras secara langsung dari sistem operasi belum sepenuhnya diimplementasikan.

## Teknologi

- [Tauri 2](https://tauri.app/) untuk aplikasi desktop
- [React 19](https://react.dev/) untuk antarmuka pengguna
- [Vite](https://vite.dev/) untuk pengembangan frontend
- [Recharts](https://recharts.org/) untuk visualisasi grafik
- [Rust](https://www.rust-lang.org/) untuk backend aplikasi

## Persyaratan

Pastikan perangkat Anda telah memasang:

- Node.js dan npm
- Rust dan Cargo
- Dependensi pengembangan platform Tauri yang sesuai dengan sistem operasi

Lihat [panduan prasyarat Tauri](https://tauri.app/start/prerequisites/) jika Tauri belum dapat dijalankan.

## Instalasi

1. Kloning repositori ini:

   ```bash
   git clone https://github.com/FathanReal-commits/fathan-system-monitor1.git
   cd fathan-system-monitor1
   ```

2. Pasang dependensi frontend:

   ```bash
   npm install
   ```

## Menjalankan Aplikasi

Jalankan aplikasi dalam mode pengembangan:

```bash
npm run tauri dev
```

Perintah tersebut menjalankan frontend Vite dan membuka jendela aplikasi Tauri.

## Skrip yang Tersedia

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan frontend Vite |
| `npm run build` | Membuat build produksi frontend |
| `npm run preview` | Meninjau build frontend secara lokal |
| `npm run tauri dev` | Menjalankan aplikasi Tauri dalam mode pengembangan |
| `npm run tauri build` | Membuat paket aplikasi desktop |

## Struktur Proyek

```text
.
├── src/                 # Kode frontend React
├── src-tauri/           # Backend Rust dan konfigurasi Tauri
│   ├── src/
│   └── tauri.conf.json
├── public/              # Aset publik
├── package.json
└── vite.config.js
```

## Pengembangan

Komponen antarmuka utama berada di `src/App.jsx`, sementara styling aplikasi berada di `src/App.css`. Perintah Rust dapat ditambahkan pada `src-tauri/src/lib.rs`, kemudian dipanggil dari React dengan `invoke` dari `@tauri-apps/api/core`.

## Roadmap

- Mengambil data CPU, RAM, GPU, penyimpanan, dan jaringan secara langsung
- Menambahkan grafik penggunaan RAM dan perangkat keras lainnya
- Menghubungkan daftar proses dengan proses aktif pada sistem
- Menyempurnakan responsif dan konsistensi antarmuka
