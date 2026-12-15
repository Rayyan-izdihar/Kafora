import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'
import { pilihanAwal } from '../data/menu'
import { gerakBoleh, gsap, munculSaatScroll, ScrollTrigger, useGSAP, useSudahDimuat } from '../lib/animasi'
import type { Kategori, Menu, PilihanMenu } from '../types'
import { formatRupiah } from '../utils/format'

interface MenuCardProps {
    detailMenu: Menu[]
    onTambah: (menu: Menu, pilihan?: PilihanMenu) => void
}

// Warna ikon dibedakan per kategori: gelap, sedang, terang
const warnaIkon: Record<Kategori, string> = {
    'Kopi': 'bg-coffee text-tan',
    'Non-Kopi': 'bg-tan text-coffee',
    'Makanan': 'bg-cream text-coffee',
}

const svgProps = {
    className: 'h-8 w-8',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
} as const

function IkonKategori({ kategori }: { kategori: Kategori }) {
    if (kategori === 'Kopi') {
        return (
            <svg {...svgProps}>
                <path d="M5 10h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
                <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" />
                <path d="M8 3v3M12 3v3" />
            </svg>
        )
    }

    if (kategori === 'Non-Kopi') {
        return (
            <svg {...svgProps}>
                <path d="M6 4h12l-1.5 15a1 1 0 0 1-1 .9h-7a1 1 0 0 1-1-.9z" />
                <path d="M7 10h10M13 4l2-2" />
            </svg>
        )
    }

    return (
        <svg {...svgProps}>
            <path d="M4 15h16a8 8 0 0 1-16 0z" />
            <path d="M12 6v4M8 7.5l1 2.5M16 7.5l-1 2.5" />
        </svg>
    )
}

interface ChipPilihanProps {
    aktif: boolean
    onUbah: () => void
    children: ReactNode
}

// Tombol saklar: klik untuk nyalakan, klik lagi untuk matikan
function ChipPilihan({ aktif, onUbah, children }: ChipPilihanProps) {
    return (
        <button
            type="button"
            aria-pressed={aktif}
            className="cursor-pointer rounded-full bg-cream px-4 py-2 text-sm font-bold text-coffee transition hover:bg-tan active:scale-95 aria-pressed:bg-coffee aria-pressed:text-cream"
            onClick={onUbah}
        >
            {aktif && <span aria-hidden="true">✓ </span>}
            {children}
        </button>
    )
}

function KartuMenu({ menu, indeks, onTambah }: { menu: Menu; indeks: number; onTambah: MenuCardProps['onTambah'] }) {
    const [pilihan, setPilihan] = useState<PilihanMenu>(pilihanAwal)

    // Hanya minuman yang punya pilihan gula & es
    const punyaPilihan = menu.kategori !== 'Makanan'

    return (
        <motion.div
            // Motion mengurus POSISI dan MASUK/KELUAR kartu (GSAP mengurus pembungkus luarnya)
            layout="position"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: menu.tersedia ? 1 : 0.7, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
            // delay: kartu yang baru masuk muncul berurutan per kolom (kolom 1, 2, lalu 3)
            transition={{ duration: 0.2, delay: (indeks % 3) * 0.05, layout: { type: 'spring', stiffness: 350, damping: 30 } }}
            className="flex h-full flex-col rounded-3xl bg-white p-5 shadow-sm"
        >
            <div className="flex items-start gap-4">
                <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl ${warnaIkon[menu.kategori]}`}>
                    <IkonKategori kategori={menu.kategori} />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-extrabold leading-tight">{menu.nama}</h3>
                        {!menu.tersedia && (
                            <span className="shrink-0 rounded-full bg-gray-200 px-3 py-1 text-xs font-bold text-gray-600">Habis</span>
                        )}
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-coffee/70">{menu.kategori}</p>
                </div>
            </div>

            <p className="mt-3 line-clamp-2 min-h-10 text-sm font-semibold text-ink/70">{menu.deskripsi}</p>

            {punyaPilihan && menu.tersedia && (
                <div className="mt-3 flex flex-wrap gap-2">
                    <ChipPilihan
                        aktif={pilihan.gula === 'Less sugar'}
                        onUbah={() => setPilihan((lama) => ({ ...lama, gula: lama.gula === 'Less sugar' ? 'Normal' : 'Less sugar' }))}
                    >
                        Less sugar
                    </ChipPilihan>
                    <ChipPilihan
                        aktif={pilihan.es === 'Pakai es'}
                        onUbah={() => setPilihan((lama) => ({ ...lama, es: lama.es === 'Pakai es' ? 'Tanpa es' : 'Pakai es' }))}
                    >
                        Pakai es
                    </ChipPilihan>
                </div>
            )}

            <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                <p className="text-lg font-extrabold text-coffee">{formatRupiah(menu.harga)}</p>

                <button
                    type="button"
                    disabled={!menu.tersedia}
                    className={`rounded-full px-6 py-3 font-bold ${menu.tersedia
                        ? 'bg-coffee text-cream transition hover:-translate-y-0.5 hover:shadow-lg active:scale-95'
                        : 'cursor-not-allowed bg-gray-200 text-gray-500'}`}
                    onClick={() => onTambah(menu, punyaPilihan ? pilihan : undefined)}
                >
                    Tambah
                </button>
            </div>
        </motion.div>
    )
}

function MenuCard({ detailMenu, onTambah }: MenuCardProps) {
    const ref = useRef<HTMLDivElement>(null)
    const daftarId = detailMenu.map((menu) => menu.id).join(',')

    const sudahDimuat = useSudahDimuat()

    // GSAP: kartu muncul saat di-scroll. Dijalankan ulang setiap daftar berubah (kategori, cari,
    // urut) supaya posisi pemicu scroll mengikuti posisi kartu yang baru.
    useGSAP(() => {
        ScrollTrigger.refresh()
        if (!gerakBoleh()) return
        munculSaatScroll(gsap.utils.toArray<HTMLElement>('[data-kartu]'), { kolom: 3, langsung: sudahDimuat.current })
    }, { scope: ref, dependencies: [daftarId], revertOnUpdate: true })

    return (
        // relative: wajib untuk mode="popLayout", karena kartu yang keluar "dicabut" dari grid
        // dan diletakkan absolute di tempatnya semula sambil memudar.
        <div ref={ref} className="relative mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence initial={false} mode="popLayout">
                {detailMenu.map((menu, indeks) => (
                    <div key={menu.id} data-kartu className="h-full">
                        <KartuMenu menu={menu} indeks={indeks} onTambah={onTambah} />
                    </div>
                ))}
            </AnimatePresence>

            {detailMenu.length === 0 && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.2 }}
                    className="col-span-full rounded-3xl bg-white p-6 text-center font-semibold text-coffee"
                >
                    Menu tidak ditemukan. Coba kata kunci atau kategori lain.
                </motion.p>
            )}
        </div>
    )
}

export default MenuCard