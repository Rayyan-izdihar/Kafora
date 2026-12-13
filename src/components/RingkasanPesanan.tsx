import { useRef } from 'react'
import type { ItemPesanan } from '../types'
import { gerakBoleh, gsap, useGSAP } from '../lib/animasi'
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
    const ref = useRef<HTMLDivElement>(null)
    const jumlahSebelumnya = useRef(new Map<string, number>())
    const ringkasan = pesanan.map((item) => `${item.kunci}:${item.jumlah}`).join(',')

    // Baris baru masuk dengan halus; angka berdenyut saat jumlahnya berubah
    useGSAP(() => {
        const sebelumnya = jumlahSebelumnya.current
        const sekarang = new Map<string, number>()

        gsap.utils.toArray<HTMLElement>('[data-baris]').forEach((baris) => {
            const kunci = baris.dataset.kunci ?? ''
            const jumlah = Number(baris.dataset.jumlah)
            sekarang.set(kunci, jumlah)

            if (!gerakBoleh()) return

            const lama = sebelumnya.get(kunci)

            if (lama === undefined) {
                gsap.from(baris, { opacity: 0, y: -8, duration: 0.3, ease: 'power2.out', clearProps: 'transform,opacity' })
            } else if (lama !== jumlah) {
                gsap.fromTo(
                    baris.querySelector('[data-angka]'),
                    { scale: 1.3 },
                    { scale: 1, duration: 0.3, ease: 'back.out(3)', overwrite: true, clearProps: 'transform' },
                )
            }
        })

        jumlahSebelumnya.current = sekarang
    }, { scope: ref, dependencies: [ringkasan] })

    return (
        <div ref={ref} className="bg-white rounded-[2rem] text-coffee p-6">
            <h3 className="text-xl font-extrabold mb-4">Ringkasan Pesanan</h3>

            {pesanan.length === 0 ? (
                <div className="bg-cream rounded-[2rem] text-center font-semibold p-5">
                    Belum ada pesanan. Silakan memesan terlebih dahulu.
                </div>
            ) : (
                <div className="space-y-2">
                    <div className="divide-y divide-gray-300">
                        {pesanan.map((item) => (
                            <div
                                key={item.kunci}
                                data-baris
                                data-kunci={item.kunci}
                                data-jumlah={item.jumlah}
                                className="flex items-center justify-between gap-3 py-3"
                            >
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
                                    <span data-angka className="w-6 text-center font-extrabold">{item.jumlah}</span>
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
                            className="w-fit cursor-pointer rounded-full mt-2 bg-coffee px-6 py-3 text-sm font-bold text-cream transition hover:shadow-lg active:scale-95"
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
