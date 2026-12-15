import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuList from './components/MenuList'
import MenuCard from './components/MenuCard'
import RingkasanPesanan from './components/RingkasanPesanan'
import FormPesan from './components/FormPesan'
import StrukPesanan from './components/StrukPesanan'
import RiwayatPesanan from './components/RiwayatPesanan'
import Footer from './components/Footer'

import { mulaiScrollHalus } from './lib/scroll'
import { detailMenu } from './data/menu'
import { useLocalStorage } from './hooks/useLocalStorage'
import { buatKunci, hitungTotal } from './utils/format'
import type { ItemPesanan, Menu, PilihanKategori, PilihanMenu, Struk, Urutan } from './types'

// Riwayat paling banyak menyimpan 20 pesanan terakhir
const BATAS_RIWAYAT = 20

function App() {
    const [kategoriDipilih, setKategori] = useState<PilihanKategori>('Semua')
    const [kataKunci, setKataKunci] = useState('')
    const [urutan, setUrutan] = useState<Urutan>('Bawaan')
    const [pesanan, setPesanan] = useLocalStorage<ItemPesanan[]>('kafora:pesanan', [], Array.isArray)
    const [riwayat, setRiwayat] = useLocalStorage<Struk[]>('kafora:riwayat', [], Array.isArray)
    const [struk, setStruk] = useState<Struk | null>(null)

    useEffect(() => mulaiScrollHalus(), [])

    const { totalItem, totalHarga } = hitungTotal(pesanan)

    const kata = kataKunci.trim().toLowerCase()
    const menuTampil = detailMenu
        .filter((menu) =>
            (kategoriDipilih === 'Semua' || menu.kategori === kategoriDipilih) &&
            menu.nama.toLowerCase().includes(kata)
        )
        .sort((a, b) => {
            if (urutan === 'Termurah') return a.harga - b.harga
            if (urutan === 'Termahal') return b.harga - a.harga
            if (urutan === 'Nama A-Z') return a.nama.localeCompare(b.nama, 'id')
            return 0
        })

    const tambahPesanan = (menu: Menu, pilihan?: PilihanMenu) => {
        const kunci = buatKunci(menu.id, pilihan)

        setPesanan((lama) =>
            lama.some((item) => item.kunci === kunci)
                ? lama.map((item) => (item.kunci === kunci ? { ...item, jumlah: item.jumlah + 1 } : item))
                : [...lama, { ...menu, pilihan, kunci, jumlah: 1 }]
        )
        setStruk(null)
    }

    const ubahJumlah = (kunci: string, selisih: 1 | -1) => {
        setPesanan((lama) =>
            lama
                .map((item) => (item.kunci === kunci ? { ...item, jumlah: item.jumlah + selisih } : item))
                .filter((item) => item.jumlah > 0)
        )
    }

    const kosongkanPesanan = () => setPesanan([])

    const kirimPesanan = (data: { nama: string; meja: string }) => {
        const strukBaru: Struk = {
            nama: data.nama.trim(),
            meja: data.meja.trim(),
            dibuat: Date.now(),
            item: pesanan,
            totalItem,
            totalHarga,
        }

        setRiwayat((lama) => [strukBaru, ...lama].slice(0, BATAS_RIWAYAT))
        setStruk(strukBaru)
        setPesanan([])
    }

    const hapusRiwayat = (dibuat: number) => {
        setRiwayat((lama) => lama.filter((item) => item.dibuat !== dibuat))
        if (struk?.dibuat === dibuat) setStruk(null)
    }

    const hapusSemuaRiwayat = () => {
        setRiwayat([])
        setStruk(null)
    }

    return (
        // reducedMotion="user": Motion ikut mematikan gerak kalau perangkat meminta "kurangi gerak"
        <MotionConfig reducedMotion="user">
            <Navbar totalItem={totalItem} totalHarga={totalHarga} />

            <Hero />

            <main className="mx-auto grid max-w-[95rem] gap-8 px-5 lg:grid-cols-[2.4fr_1fr]">
                <div>
                    <MenuList
                        kategoriDipilih={kategoriDipilih}
                        setKategori={setKategori}
                        kataKunci={kataKunci}
                        setKataKunci={setKataKunci}
                        urutan={urutan}
                        setUrutan={setUrutan}
                    />

                    <MenuCard
                        detailMenu={menuTampil}
                        onTambah={tambahPesanan}
                    />
                </div>

                <aside id="pesanan" className="grid gap-6 mt-20 lg:top-24 lg:self-start">
                    <RingkasanPesanan
                        pesanan={pesanan}
                        totalItem={totalItem}
                        totalHarga={totalHarga}
                        onUbahJumlah={ubahJumlah}
                        onKosongkan={kosongkanPesanan}
                    />

                    {/* mode="wait": struk/form lama keluar dulu, baru yang baru masuk */}
                    <AnimatePresence mode="wait" initial={false}>
                        {struk ? (
                            <StrukPesanan key={struk.dibuat} struk={struk} onTutup={() => setStruk(null)} />
                        ) : (
                            <FormPesan key="form" totalItem={totalItem} onKirim={kirimPesanan} />
                        )}
                    </AnimatePresence>
                </aside>
            </main>

            <RiwayatPesanan
                riwayat={riwayat}
                onLihat={setStruk}
                onHapus={hapusRiwayat}
                onHapusSemua={hapusSemuaRiwayat}
            />

            <Footer />
        </MotionConfig>
    )
}

export default App