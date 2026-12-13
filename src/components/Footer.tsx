import logo from '../assets/logo-kafora.svg'
import { SITUS } from '../config'

const tautan = [
    { teks: 'Menu', href: '#menu' },
    { teks: 'Pesanan', href: '#pesanan' },
    { teks: 'Riwayat', href: '#riwayat' },
]

function Footer() {
    return (
        <footer className="mt-20 rounded-t-[3rem] bg-coffee px-5 pb-8 pt-12 text-cream">
            <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                    <img src={logo} alt="" className="h-14 w-14" />
                    <div>
                        <p className="text-xl font-extrabold">{SITUS.singkat}</p>
                        <p className="font-semibold text-cream/80">{SITUS.tagline}</p>
                        <p className="mt-1 text-sm font-semibold text-cream/80">{SITUS.jamBuka}</p>
                        {SITUS.alamat && <p className="text-sm font-semibold text-cream/80">{SITUS.alamat}</p>}
                    </div>
                </div>

                <nav aria-label="Tautan footer" className="flex gap-3">
                    {tautan.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="rounded-full bg-cream px-5 py-2 font-bold text-coffee transition hover:bg-tan active:scale-95"
                        >
                            {item.teks}
                        </a>
                    ))}
                </nav>
            </div>

            <p className="mx-auto mt-10 max-w-6xl border-t border-cream/20 pt-6 text-sm font-semibold text-cream/80">
                &copy; {new Date().getFullYear()} {SITUS.pemilik}. All Rights Reserved.
            </p>
        </footer>
    )
}

export default Footer