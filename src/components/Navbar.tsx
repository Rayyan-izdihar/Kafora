import logo from '../assets/logo-kafora.svg'
import { SITUS } from '../config'
import { formatRupiah } from '../utils/format'

interface NavbarProps {
    totalItem: number
    totalHarga: number
}

function Navbar({ totalItem, totalHarga }: NavbarProps) {
    return (
        <nav className="sticky top-0 z-50 bg-coffee py-3">
            <div className="flex mx-auto md:max-w-6xl items-center justify-between px-5 text-base">
                <div className="flex items-center gap-3">
                    <img src={logo} alt={`Logo ${SITUS.singkat}`} className="w-12 h-12" />
                    <span className="text-cream font-extrabold md:text-xl">{SITUS.singkat}</span>
                </div>

                <a href="#pesanan" className="bg-cream rounded-full font-bold text-coffee px-4 py-2">
                    {`${totalItem} item · ${formatRupiah(totalHarga)}`}
                </a>
            </div>
        </nav>
    )
}

export default Navbar
