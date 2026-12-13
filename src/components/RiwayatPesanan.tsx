import { useRef, useState } from 'react'
import type { Struk } from '../types'
import { gerakBoleh, gsap, munculSaatScroll, useGSAP } from '../lib/animasi'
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
    const ref = useRef<HTMLElement>(null)
    const dibuatTeratas = riwayat[0]?.dibuat
    const teratasSebelumnya = useRef(dibuatTeratas)

    // Judul dan kartu yang sudah ada muncul saat bagian ini masuk layar
    useGSAP(() => {
        if (!gerakBoleh()) return
        munculSaatScroll(gsap.utils.toArray<HTMLElement>('[data-riwayat-judul], [data-riwayat]'))
    }, { scope: ref })

    // Pesanan yang baru dikirim masuk di urutan paling atas
    useGSAP(() => {
        const sebelumnya = teratasSebelumnya.current
        const barusanDitambah = dibuatTeratas !== undefined && (sebelumnya === undefined || dibuatTeratas > sebelumnya)

        if (barusanDitambah && gerakBoleh()) {
            gsap.from(gsap.utils.toArray<HTMLElement>('[data-riwayat]')[0], {
                opacity: 0,
                scale: 0.95,
                y: -8,
                duration: 0.35,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
            })
        }

        teratasSebelumnya.current = dibuatTeratas
    }, { scope: ref, dependencies: [dibuatTeratas] })

    const { contextSafe } = useGSAP({ scope: ref })

    // Hapus: kartu memudar dulu (lebih cepat dari saat muncul), baru dihapus dari daftar
    const hapusSatu = contextSafe((kartu: HTMLElement | null, dibuat: number) => {
        if (!kartu || !gerakBoleh()) {
            onHapus(dibuat)
            return
        }
        if (gsap.isTweening(kartu)) return

        gsap.to(kartu, {
            opacity: 0,
            scale: 0.95,
            duration: 0.2,
            ease: 'power2.in',
            onComplete: () => onHapus(dibuat),
        })
    })

    const hapusSemua = contextSafe(() => {
        const semuaKartu = gsap.utils.toArray<HTMLElement>('[data-riwayat]')

        if (semuaKartu.length === 0 || !gerakBoleh()) {
            onHapusSemua()
            return
        }

        gsap.to(semuaKartu, {
            opacity: 0,
            y: -8,
            duration: 0.2,
            ease: 'power2.in',
            stagger: 0.03,
            onComplete: onHapusSemua,
        })
    })

    return (
        <section ref={ref} id="riwayat" className="mx-auto mt-20 max-w-7xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div data-riwayat-judul>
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
                                    hapusSemua()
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
                        <li key={struk.dibuat} data-riwayat className="flex flex-col rounded-3xl bg-white p-5 text-coffee shadow-sm">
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
                                    className="cursor-pointer rounded-full bg-coffee px-4 py-2 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
                                    onClick={() => onLihat(struk)}
                                >
                                    Lihat struk
                                </button>
                                <button
                                    type="button"
                                    aria-label={`Hapus pesanan ${formatWaktu(struk.dibuat)}`}
                                    className="cursor-pointer rounded-full bg-cream px-4 py-2 text-sm font-bold text-coffee transition hover:bg-tan active:scale-95"
                                    onClick={(e) => hapusSatu(e.currentTarget.closest('li'), struk.dibuat)}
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
