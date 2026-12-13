import { useState } from 'react'

import Navbar from './components/Navbar'
import MenuList from './components/MenuList'
import MenuCard from './components/MenuCard'
import RingkasanPesanan from './components/RingkasanPesanan'
import FormPesan from './components/FormPesan'
import StrukPesanan from './components/StrukPesanan'
import RiwayatPesanan from './components/RiwayatPesanan'
import Footer from './components/Footer'

import logo from './assets/logo-kafora.svg'
import { detailMenu } from './data/menu'
import { SITUS } from './config'
import { useLocalStorage } from './hooks/useLocalStorage'
import { buatKunci, hitungTotal } from './utils/format'
import type { ItemPesanan, Menu, PilihanKategori, PilihanMenu, Struk, Urutan } from './types'

const langkahPesan = [
    { judul: 'Pilih menu', isi: 'Telusuri kopi, non-kopi, dan makanan.' },
    { judul: 'Isi nama dan nomor meja', isi: 'Cukup dua kolom, tanpa daftar akun.' },
    { judul: 'Tunggu di meja', isi: 'Pesananmu diantar ke meja.' },
]

// Riwayat paling banyak menyimpan 20 pesanan terakhir
const BATAS_RIWAYAT = 20

function App() {
    const [kategoriDipilih, setKategori] = useState<PilihanKategori>('Semua')
    const [kataKunci, setKataKunci] = useState('')
    const [urutan, setUrutan] = useState<Urutan>('Bawaan')
    const [pesanan, setPesanan] = useLocalStorage<ItemPesanan[]>('kafora:pesanan', [], Array.isArray)
    const [riwayat, setRiwayat] = useLocalStorage<Struk[]>('kafora:riwayat', [], Array.isArray)
    const [struk, setStruk] = useState<Struk | null>(null)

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
        <>
            <Navbar totalItem={totalItem} totalHarga={totalHarga} />

            <section className="relative overflow-hidden rounded-b-[3rem] bg-tan px-5 py-16 lg:py-24">
                <div className="absolute -left-16 top-8 h-40 w-40 rounded-full bg-cream/40"></div>
                <div className="absolute -right-10 bottom-6 h-32 w-32 rounded-full bg-coffee/30"></div>

                <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-coffee sm:text-6xl lg:text-7xl">{SITUS.lengkap}</h1>
                        <p className="mt-4 text-xl font-bold text-ink/80 sm:text-2xl">{SITUS.tagline}</p>
                        <p className="mt-3 max-w-md text-lg font-semibold text-ink/70">Pilih menu, isi nomor mejamu, lalu tunggu pesananmu datang.</p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href="#menu" className="inline-block rounded-full bg-coffee px-8 py-4 font-bold text-cream transition hover:-translate-y-1 hover:shadow-lg active:scale-95">Lihat Menu</a>
                            <a href="#pesanan" className="inline-block rounded-full border-2 border-coffee px-8 py-3.5 font-bold text-coffee transition hover:bg-coffee hover:text-cream active:scale-95">Lihat Pesanan</a>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-sm rotate-2 rounded-[2rem] bg-cream p-7 shadow-xl shadow-coffee/20 transition hover:rotate-0">
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <img src={logo} alt="" className="h-12 w-12" />
                                <p className="text-xl font-extrabold text-coffee">{SITUS.singkat}</p>
                            </div>
                            <p className="rounded-full bg-coffee px-4 py-2 font-bold text-cream">Meja 7</p>
                        </div>

                        <div className="relative my-6 border-t-2 border-dashed border-coffee/30">
                            <span className="absolute -left-10 -top-3 h-6 w-6 rounded-full bg-tan"></span>
                            <span className="absolute -right-10 -top-3 h-6 w-6 rounded-full bg-tan"></span>
                        </div>

                        <ol className="space-y-5">
                            {langkahPesan.map((langkah, i) => (
                                <li key={langkah.judul} className="flex gap-4">
                                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-tan font-extrabold text-coffee">{i + 1}</span>
                                    <div>
                                        <p className="font-extrabold text-ink">{langkah.judul}</p>
                                        <p className="text-sm font-semibold text-coffee/70">{langkah.isi}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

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

                    {struk ? (
                        <StrukPesanan key={struk.dibuat} struk={struk} onTutup={() => setStruk(null)} />
                    ) : (
                        <FormPesan totalItem={totalItem} onKirim={kirimPesanan} />
                    )}
                </aside>
            </main>

            <RiwayatPesanan
                riwayat={riwayat}
                onLihat={setStruk}
                onHapus={hapusRiwayat}
                onHapusSemua={hapusSemuaRiwayat}
            />

            <Footer />
        </>
    )
}

export default App