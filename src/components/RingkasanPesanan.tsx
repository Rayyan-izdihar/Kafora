import type { ItemPesanan } from '../types'
import { formatRupiah, teksPilihan } from '../utils/format'

interface RingkasanPesananProps {
    pesanan: ItemPesanan[]
    totalItem: number
    totalHarga: number
    onUbahJumlah: (kunci: string, selisih: 1 | -1) => void
    onKosongkan: () => void
}

const tombolJumlah = 'w-10 h-10 rounded-full bg-cream text-xl font-extrabold transition hover:bg-tan active:scale-95'

function RingkasanPesanan({ pesanan, totalItem, totalHarga, onUbahJumlah, onKosongkan }: RingkasanPesananProps) {

    return (
        <div className="bg-white rounded-[2rem] text-coffee p-6">
            <h3 className="text-xl font-extrabold mb-4">Ringkasan Pesanan</h3>

            {pesanan.length === 0 ? (
                <div className="bg-cream rounded-[2rem] text-center font-semibold p-5">
                    Belum ada pesanan. Silakan memesan terlebih dahulu.
                </div>
            ) : (
                <div className="space-y-2">
                    <div className="divide-y divide-gray-300">
                        {pesanan.map((item) => (
                            <div key={item.kunci} className="flex items-center justify-between gap-3 py-3">
                                <div>
                                    <p className="text-ink font-extrabold">{item.nama}</p>
                                    {item.pilihan && (
                                        <p className="text-sm font-semibold text-coffee/70">{teksPilihan(item.pilihan)}</p>
                                    )}
                                    <p className="text-sm text-coffee/70">{formatRupiah(item.harga * item.jumlah)}</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        aria-label={`Kurangi ${item.nama}`}
                                        className={tombolJumlah}
                                        onClick={() => onUbahJumlah(item.kunci, -1)}
                                    >
                                        −
                                    </button>
                                    <span className="w-6 text-center font-extrabold">{item.jumlah}</span>
                                    <button
                                        type="button"
                                        aria-label={`Tambah ${item.nama}`}
                                        className={tombolJumlah}
                                        onClick={() => onUbahJumlah(item.kunci, 1)}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-between bg-cream rounded-[1.25rem] font-extrabold p-5">
                        <p>{`Total (${totalItem} item)`}</p>
                        <p>{formatRupiah(totalHarga)}</p>
                    </div>

                   <div className="flex justify-center">
                        <button
                            type="button"
                            className="w-fit cursor-pointer rounded-full mt-2 bg-coffee px-6 py-3 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
                            onClick={() => onKosongkan()}
                        >
                            Kosongkan pesanan
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default RingkasanPesanan