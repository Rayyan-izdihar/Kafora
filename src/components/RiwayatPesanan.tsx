import { useState } from 'react'
import type { Struk } from '../types'
import { formatRupiah, formatWaktu } from '../utils/format'

interface RiwayatPesananProps {
    riwayat: Struk[]
    onLihat: (struk: Struk) => void
    onHapus: (dibuat: number) => void
    onHapusSemua: () => void
}

const ringkasItem = (struk: Struk): string =>
    struk.item.map((item) => `${item.nama} ×${item.jumlah}`).join(', ')

function RiwayatPesanan({ riwayat, onLihat, onHapus, onHapusSemua }: RiwayatPesananProps) {
    const [konfirmasi, setKonfirmasi] = useState(false)

    return (
        <section id="riwayat" className="mx-auto mt-20 max-w-7xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className="text-3xl font-extrabold text-coffee">Riwayat Pesanan</h2>
                    <p className="mt-1 font-semibold text-coffee/70">
                        Tersimpan di perangkat ini saja. Kamu bisa menghapusnya kapan saja.
                    </p>
                </div>

                {riwayat.length > 0 && (
                    konfirmasi ? (
                        <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-coffee">Hapus semua riwayat?</p>
                            <button
                                type="button"
                                className="cursor-pointer rounded-full bg-coffee px-4 py-2 text-sm font-bold text-cream transition active:scale-95"
                                onClick={() => {
                                    onHapusSemua()
                                    setKonfirmasi(false)
                                }}
                            >
                                Ya, hapus
                            </button>
                            <button
                                type="button"
                                className="cursor-pointer rounded-full bg-white px-4 py-2 text-sm font-bold text-coffee transition hover:bg-tan active:scale-95"
                                onClick={() => setKonfirmasi(false)}
                            >
                                Batal
                            </button>
                        </div>
                    ) : (
                        <button
                            type="button"
                            className="w-fit cursor-pointer rounded-full mt-2 bg-coffee px-6 py-3 text-sm font-bold text-cream transition hover:shadow-lg active:scale-95"
                            onClick={() => setKonfirmasi(true)}
                        >
                            Hapus semua
                        </button>
                    )
                )}
            </div>

            {riwayat.length === 0 ? (
                <p className="mt-6 rounded-3xl bg-white p-6 text-center font-semibold text-coffee">
                    Belum ada riwayat. Pesanan yang sudah kamu kirim akan muncul di sini.
                </p>
            ) : (
                <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {riwayat.map((struk) => (
                        <li key={struk.dibuat} className="flex flex-col rounded-3xl bg-white p-5 text-coffee shadow-sm">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="font-extrabold text-ink">{formatWaktu(struk.dibuat)}</p>
                                    <p className="text-sm font-semibold text-coffee/70">
                                        {`Meja ${struk.meja}, ${struk.totalItem} item`}
                                    </p>
                                </div>
                                <p className="font-extrabold">{formatRupiah(struk.totalHarga)}</p>
                            </div>

                            <p className="mt-3 line-clamp-2 text-sm font-semibold text-ink/70">{ringkasItem(struk)}</p>

                            <div className="mt-auto flex gap-2 pt-4">
                                <button
                                    type="button"
                                    className="rounded-full bg-coffee px-4 py-2 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
                                    onClick={() => onLihat(struk)}
                                >
                                    Lihat struk
                                </button>
                                <button
                                    type="button"
                                    aria-label={`Hapus pesanan ${formatWaktu(struk.dibuat)}`}
                                    className="rounded-full bg-cream px-4 py-2 text-sm font-bold text-coffee transition hover:bg-tan active:scale-95"
                                    onClick={() => onHapus(struk.dibuat)}
                                >
                                    Hapus
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default RiwayatPesanan