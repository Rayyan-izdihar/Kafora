import type { ItemPesanan, PilihanMenu } from '../types'

export const formatRupiah = (nominal: number): string =>
  `Rp ${nominal.toLocaleString('id-ID')}`

export function hitungTotal(pesanan: ItemPesanan[]) {
  const totalItem = pesanan.reduce((sum, item) => sum + item.jumlah, 0)
  const totalHarga = pesanan.reduce((sum, item) => sum + item.jumlah * item.harga, 0)
  return { totalItem, totalHarga }
}

// Menu yang sama dengan pilihan sama = satu baris. Pilihan beda = baris beda.
export const buatKunci = (id: number, pilihan?: PilihanMenu): string =>
  pilihan ? `${id}|${pilihan.gula}|${pilihan.es}` : `${id}`

export const teksPilihan = (pilihan?: PilihanMenu): string =>
  pilihan ? `${pilihan.gula}, ${pilihan.es}` : ''

export const formatWaktu = (waktu: number): string =>
  new Date(waktu).toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })