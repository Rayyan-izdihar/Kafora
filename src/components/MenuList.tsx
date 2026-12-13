
import { daftarKategori, daftarUrutan } from '../data/menu'
import type { PilihanKategori, Urutan } from '../types'

interface MenuListProps {
    kategoriDipilih: PilihanKategori
    setKategori: (kategori: PilihanKategori) => void
    kataKunci: string
    setKataKunci: (kata: string) => void
    urutan: Urutan
    setUrutan: (urutan: Urutan) => void
}

function MenuList({
    kategoriDipilih,
    setKategori,
    kataKunci,
    setKataKunci,
    urutan,
    setUrutan,
}: MenuListProps) {
    return (
        <div id="menu" className="pt-20">
            <h2 className="text-3xl font-extrabold text-coffee">
                Menu
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="flex flex-wrap gap-2">
                    {daftarKategori.map((kategori) => (
                        <button
                            key={kategori}
                            type="button"
                            aria-pressed={kategori === kategoriDipilih}
                            className="cursor-pointer whitespace-nowrap rounded-full bg-white px-5 py-3.5 font-bold text-coffee transition hover:bg-tan active:scale-95 aria-pressed:bg-coffee aria-pressed:text-cream"
                            onClick={() => setKategori(kategori)}
                        >
                            {kategori}
                        </button>
                    ))}
                </div>

                <div className="flex min-w-0 flex-1 flex-wrap gap-2">
                    <input
                        type="search"
                        aria-label="Cari menu"
                        placeholder="Cari menu..."
                        className="min-w-[180px] flex-1 rounded-full bg-white px-5 py-3.5 text-ink placeholder:text-ink/50 focus:outline-none focus:ring-4 focus:ring-tan"
                        value={kataKunci}
                        onChange={(e) => setKataKunci(e.target.value)}
                    />

                    <select
                        aria-label="Urutkan menu"
                        className="min-w-[180px] cursor-pointer rounded-full bg-white px-5 py-3.5 font-bold text-coffee focus:outline-none focus:ring-4 focus:ring-tan"
                        value={urutan}
                        onChange={(e) => setUrutan(e.target.value as Urutan)}
                    >
                        {daftarUrutan.map((item) => (
                            <option key={item} value={item}>
                                {item === 'Bawaan' ? 'Urutan bawaan' : item}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    )
}

export default MenuList
