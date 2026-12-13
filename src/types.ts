export type Kategori = 'Kopi' | 'Non-Kopi' | 'Makanan'

// Pilihan di tombol filter: semua kategori + "Semua"
export type PilihanKategori = 'Semua' | Kategori

export type Gula = 'Normal' | 'Less sugar'
export type Es = 'Pakai es' | 'Tanpa es'

// Pilihan khusus minuman (tiap kombinasi jadi baris pesanan sendiri)
export interface PilihanMenu {
  gula: Gula
  es: Es
}

export type Urutan = 'Bawaan' | 'Termurah' | 'Termahal' | 'Nama A-Z'

export interface Menu {
  id: number
  nama: string
  kategori: Kategori
  harga: number
  tersedia: boolean
  deskripsi: string
}

export interface ItemPesanan extends Menu {
  kunci: string          // id menu + pilihan, dipakai untuk membedakan baris
  jumlah: number
  pilihan?: PilihanMenu  // kosong untuk makanan
}

// Data struk setelah pesanan dikirim
export interface Struk {
  nama: string
  meja: string
  dibuat: number
  item: ItemPesanan[]
  totalItem: number
  totalHarga: number
}