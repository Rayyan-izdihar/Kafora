import { useRef } from 'react'
import logo from '../assets/logo-kafora.svg'
import { SITUS } from '../config'
import { gerakBoleh, gsap, useGSAP } from '../lib/animasi'
import { formatRupiah } from '../utils/format'

interface NavbarProps {
    totalItem: number
    totalHarga: number
}

function Navbar({ totalItem, totalHarga }: NavbarProps) {
    const badgeRef = useRef<HTMLAnchorElement>(null)
    const itemSebelumnya = useRef(totalItem)

    // Badge berdenyut sekali setiap ada menu yang ditambahkan
    useGSAP(() => {
        if (totalItem > itemSebelumnya.current && gerakBoleh()) {
            gsap.fromTo(
                badgeRef.current,
                { scale: 1 },
                { scale: 1.12, duration: 0.15, ease: 'power2.out', yoyo: true, repeat: 1, overwrite: true, clearProps: 'transform' },
            )
        }

        itemSebelumnya.current = totalItem
    }, { dependencies: [totalItem] })

    return (
        <nav className="sticky top-0 z-50 bg-coffee py-3">
            <div className="flex mx-auto md:max-w-6xl items-center justify-between px-5 text-base">
                <div className="flex items-center gap-3">
                    <img src={logo} alt={`Logo ${SITUS.singkat}`} className="w-12 h-12" />
                    <span className="text-cream font-extrabold md:text-xl">{SITUS.singkat}</span>
                </div>

                <a ref={badgeRef} href="#pesanan" className="bg-cream rounded-full font-bold text-coffee px-4 py-2">
                    {`${totalItem} item · ${formatRupiah(totalHarga)}`}
                </a>
            </div>
        </nav>
    )
}

export default Navbar
