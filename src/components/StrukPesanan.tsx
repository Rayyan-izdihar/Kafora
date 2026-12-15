import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import type { Struk } from '../types'
import { gerakBoleh, gsap, useGSAP } from '../lib/animasi'
import { formatRupiah, formatWaktu, teksPilihan } from '../utils/format'

interface StrukPesananProps {
    struk: Struk
    onTutup: () => void
}

// Garis putus-putus dengan lekukan di kiri & kanan (seperti sobekan struk)
function Pemisah() {
    return (
        <div className="relative -mx-6 my-6 h-6" aria-hidden="true">
            <div className="absolute inset-x-6 top-1/2 border-t-2 border-dashed border-coffee/30"></div>
            <span className="absolute left-0 top-0 h-6 w-6 -translate-x-1/2 rounded-full bg-cream"></span>
            <span className="absolute right-0 top-0 h-6 w-6 translate-x-1/2 rounded-full bg-cream"></span>
        </div>
    )
}

function StrukPesanan({ struk, onTutup }: StrukPesananProps) {
    const ref = useRef<HTMLDivElement>(null)

    // Geser halaman ke struk supaya pelanggan di HP tidak melewatkannya
    useEffect(() => {
        const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ref.current?.scrollIntoView({ behavior: kurangiGerak ? 'auto' : 'smooth', block: 'nearest' })
    }, [])

    // Struk "keluar" dari atas ke bawah, ikon centang membal, lalu item muncul satu per satu
    useGSAP(() => {
        if (!gerakBoleh()) return

        gsap.timeline({ defaults: { ease: 'power2.out' } })
            .fromTo(
                ref.current,
                { clipPath: 'inset(0% 0% 100% 0%)' },
                { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, clearProps: 'clipPath' },
            )
            .from('[data-struk="ikon"]', { scale: 0, duration: 0.45, ease: 'back.out(2)', clearProps: 'transform' }, 0.15)
            .from('[data-struk="item"]', {
                y: 8,
                opacity: 0,
                duration: 0.3,
                stagger: 0.05,
                clearProps: 'transform,opacity',
            }, 0.35)
    }, { scope: ref })

    return (
        <motion.div
            ref={ref}
            role="status"
            // Masuknya diurus GSAP (efek kertas keluar), jadi Motion hanya mengurus KELUARNYA
            initial={false}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.18 } }}
            className="relative rounded-[2rem] bg-white p-6 text-coffee"
        >
            <div className="text-center">
                <span data-struk="ikon" className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-tan text-coffee">
                    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                </span>

                <h3 className="mt-3 text-xl font-extrabold">Pesanan diterima</h3>
                <p className="mt-3 inline-block rounded-full bg-coffee px-6 py-2 text-2xl font-extrabold text-cream">Meja {struk.meja}</p>
                <p className="mt-3 font-semibold">Atas nama {struk.nama}</p>
                <p className="text-sm font-semibold text-coffee/70">Dipesan {formatWaktu(struk.dibuat)}</p>
            </div>

            <Pemisah />

            <ul className="divide-y divide-coffee/10">
                {struk.item.map((item) => (
                    <li key={item.kunci} data-struk="item" className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                        <span className="grid h-9 min-w-9 shrink-0 place-items-center rounded-full bg-cream px-2 text-sm font-extrabold">
                            {`${item.jumlah}×`}
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="font-extrabold text-ink">{item.nama}</p>
                            {item.pilihan && (
                                <p className="text-sm font-semibold text-coffee/70">{teksPilihan(item.pilihan)}</p>
                            )}
                        </div>
                        <p className="font-bold">{formatRupiah(item.harga * item.jumlah)}</p>
                    </li>
                ))}
            </ul>

            <Pemisah />

            <div className="flex items-center justify-between rounded-[1.25rem] bg-cream p-5 font-extrabold">
                <p>{`Total (${struk.totalItem} item)`}</p>
                <p>{formatRupiah(struk.totalHarga)}</p>
            </div>

            <button
                type="button"
                className="mt-5 w-full rounded-full bg-coffee py-3 text-lg font-bold text-cream transition hover:-translate-y-1 hover:shadow-lg active:scale-95"
                onClick={onTutup}
            >
                Pesan lagi
            </button>
        </motion.div>
    )
}

export default StrukPesanan