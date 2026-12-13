import type { Menu, PilihanKategori, PilihanMenu, Urutan } from '../types'

export const daftarKategori: PilihanKategori[] = ['Semua', 'Kopi', 'Non-Kopi', 'Makanan']

export const daftarUrutan: Urutan[] = ['Bawaan', 'Termurah', 'Termahal', 'Nama A-Z']

export const pilihanAwal: PilihanMenu = { gula: 'Normal', es: 'Tanpa es' }

export const detailMenu: Menu[] = [
  { id: 1, nama: 'Kopi Susu',     kategori: 'Kopi',     harga: 18000, tersedia: true,  deskripsi: 'Espresso dengan susu segar dan gula aren.' },
  { id: 2, nama: 'Americano',     kategori: 'Kopi',     harga: 15000, tersedia: true,  deskripsi: 'Espresso dengan air panas, rasa kuat dan bersih.' },
  { id: 3, nama: 'Cappuccino',    kategori: 'Kopi',     harga: 22000, tersedia: true,  deskripsi: 'Espresso, susu panas, dan busa susu tebal.' },
  { id: 4, nama: 'Matcha Latte',  kategori: 'Non-Kopi', harga: 24000, tersedia: true,  deskripsi: 'Teh hijau matcha dengan susu.' },
  { id: 5, nama: 'Teh Tarik',     kategori: 'Non-Kopi', harga: 14000, tersedia: false, deskripsi: 'Teh susu yang ditarik hingga berbusa.' },
  { id: 6, nama: 'Cokelat Panas', kategori: 'Non-Kopi', harga: 20000, tersedia: true,  deskripsi: 'Cokelat pekat dengan susu hangat.' },
  { id: 7, nama: 'Roti Bakar',    kategori: 'Makanan',  harga: 16000, tersedia: true,  deskripsi: 'Roti tebal dengan selai cokelat dan keju.' },
  { id: 8, nama: 'Pisang Goreng', kategori: 'Makanan',  harga: 12000, tersedia: false, deskripsi: 'Pisang goreng renyah dengan taburan keju.' },
  { id: 9, nama: 'Nasi Goreng',   kategori: 'Makanan',  harga: 25000, tersedia: true,  deskripsi: 'Nasi goreng kampung dengan telur mata sapi.' },
]