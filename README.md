<div align="center">

<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/header-gelap.svg" />
    <img src="docs/mark-header-terang.svg" alt="Kafora" height="64" />
  </picture>
</h1>

**Pesan sendiri dari meja, tanpa antre.**

Web simulasi pemesanan untuk kedai kopi. Pelanggan memilih menu, mengisi nama dan nomor meja, lalu menunggu pesanan diantar.

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=black" alt="GSAP" />
</p>

<p align="center">
  <a href="#tentang-proyek">Tentang</a> ·
  <a href="#tampilan">Tampilan</a> ·
  <a href="#fitur">Fitur</a> ·
  <a href="#teknologi">Teknologi</a> ·
  <a href="#cara-menjalankan">Instalasi</a> ·
  <a href="#struktur-folder">Struktur</a> ·
  <a href="#menyesuaikan-untuk-kedaimu">Kustomisasi & catatan</a> ·
  <a href="#ide-pengembangan">Pengembangan</a>
</p>

</div>

---

## Tentang proyek

Kafora adalah contoh antarmuka pemesanan mandiri untuk kedai kopi. Pelanggan cukup duduk di meja, memilih menu dari ponsel atau laptop, lalu mengirim pesanan tanpa perlu antre di kasir.

Proyek ini **hanya simulasi dari sisi pelanggan**. Tidak ada server, database, ataupun pembayaran. Semua data tersimpan di browser pengguna.

## Tampilan

<p align="center">
  <img src="docs/beranda.png" alt="Halaman beranda" width="100%" />
  <br />
  <sub><b>Beranda</b></sub>
</p>

| Menu | Riwayat Pesanan |
| :---: | :---: |
| ![Menu](docs/menu.png) | ![Riwayat](docs/riwayat.png) |

<p align="center">
  <img src="docs/struk.png" alt="Struk pesanan" height="450" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="docs/mobile.png" alt="Tampilan di HP" height="450" />
  <br />
  <sub><b>Struk pesanan</b> dan <b>tampilan di HP</b></sub>
</p>

## Fitur

- **Menu per kategori**: Kopi, Non-Kopi, dan Makanan, lengkap dengan deskripsi dan harga.
- **Cari dan urutkan menu**: berdasarkan nama, termurah, atau termahal.
- **Pilihan gula dan es** untuk minuman. Kombinasi berbeda menjadi baris pesanan terpisah, misalnya 1 Americano *less sugar* dan 1 Americano normal.
- **Ringkasan pesanan** dengan tombol tambah, kurangi, dan kosongkan pesanan.
- **Form pemesanan** dengan validasi nama dan nomor meja (1 sampai 50).
- **Struk pesanan** setelah pesanan dikirim.
- **Riwayat pesanan** yang bisa dilihat ulang dan dihapus kapan saja (maksimal 20 pesanan terakhir).
- **Pesanan tidak hilang** saat halaman di-refresh, karena disimpan di `localStorage`.
- **Animasi GSAP** pada hero, kartu menu, keranjang, struk, dan riwayat. Animasi otomatis dilewati jika perangkat memakai pengaturan *kurangi gerak*.
- **Responsif** untuk layar HP sampai desktop.

## Teknologi

| Kebutuhan | Yang dipakai |
| --- | --- |
| Library UI | React |
| Bahasa | TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Animasi | GSAP dan `@gsap/react` |

## Cara menjalankan

Pastikan [Node.js](https://nodejs.org/) sudah terpasang.

```bash
# 1. Ambil kode
git clone https://github.com/Rayyan-izdihar/Kafora.git
cd Kafora

# 2. Pasang dependensi
npm install

# 3. Jalankan mode pengembangan
npm run dev
```

Buka alamat yang muncul di terminal (biasanya `http://localhost:5173`).

### Perintah lain

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Mengecek tipe TypeScript dan membuat versi produksi di folder `dist` |
| `npm run preview` | Melihat hasil build secara lokal |
| `npm run lint` | Mengecek kerapian kode |

## Struktur folder

```
Kafora/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── logo-kafora.svg
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── FormPesan.tsx
│   │   ├── Hero.tsx
│   │   ├── MenuCard.tsx
│   │   ├── MenuList.tsx
│   │   ├── Navbar.tsx
│   │   ├── RingkasanPesanan.tsx
│   │   ├── RiwayatPesanan.tsx
│   │   └── StrukPesanan.tsx
│   ├── data/
│   │   └── menu.ts            # daftar menu
│   ├── hooks/
│   │   └── useLocalStorage.ts # state yang tersimpan di browser
│   ├── lib/
│   │   └── animasi.ts         # pengaturan GSAP
│   ├── utils/
│   │   └── format.ts          # format rupiah, waktu, dan total
│   ├── App.tsx
│   ├── config.ts              # nama, tagline, jam buka, alamat
│   ├── index.css
│   ├── main.tsx
│   ├── types.ts
│   └── vite-env.d.ts
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Menyesuaikan untuk kedaimu

**Nama, tagline, jam buka, dan alamat** ada di `src/config.ts`. Alamat dikosongkan secara bawaan dan baru tampil di footer kalau diisi.

```ts
export const SITUS = {
  singkat: 'Kafora',
  lengkap: 'Kedai Kafora',
  tagline: 'Pesan sendiri dari meja, tanpa antre.',
  jamBuka: 'Buka mulai pukul 08.00 WITA',
  alamat: '', // isi alamat kedai; kosong = tidak ditampilkan
  pemilik: 'Nama Kamu',
}
```

**Daftar menu** ada di `src/data/menu.ts`. Tambahkan atau ubah item sesuai kebutuhan:

```ts
{ id: 10, nama: 'Es Teh', kategori: 'Non-Kopi', harga: 8000, tersedia: true, deskripsi: 'Teh dingin yang segar.' },
```

Kategori yang tersedia: `Kopi`, `Non-Kopi`, dan `Makanan`. Pilihan gula dan es otomatis muncul untuk semua kategori selain `Makanan`.

## Catatan

- Data pesanan dan riwayat disimpan di `localStorage` browser dengan kunci `kafora:pesanan` dan `kafora:riwayat`. Data hilang jika pengguna menghapus data browser atau memakai mode penyamaran.
- Tidak ada halaman kasir atau admin. Bagian itu sengaja dibiarkan terbuka untuk dikembangkan.

## Ide pengembangan

- Halaman kasir atau dapur untuk melihat pesanan yang masuk
- Backend dan database supaya pesanan benar-benar sampai ke kedai
- Pembayaran (QRIS atau tunai) dan status pesanan
- Pembeda menu favorit atau menu baru
- Mode gelap

## Pembuat

Dibuat oleh [Muhammad Rayyan Izdihar](https://github.com/Rayyan-izdihar).