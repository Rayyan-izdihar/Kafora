import { useRef } from 'react'
import logo from '../assets/logo-kafora.svg'
import { SITUS } from '../config'
import { gerakBoleh, gsap, ScrollTrigger, useGSAP } from '../lib/animasi'
import { formatRupiah } from '../utils/format'

interface NavbarProps {
    totalItem: number
    totalHarga: number
}

function Navbar({ totalItem, totalHarga }: NavbarProps) {
    const navRef = useRef<HTMLElement>(null)
    const badgeRef = useRef<HTMLAnchorElement>(null)
    const itemSebelumnya = useRef(totalItem)

    useGSAP(() => {
        if (!gerakBoleh()) return

        gsap.fromTo(
            '[data-progres]',
            { scaleX: 0 },
            {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: document.documentElement,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 0.3,
                },
            },
        )

        ScrollTrigger.create({
            start: 40,
            end: 'max',
            onToggle: (self) => {
                gsap.to(navRef.current, {
                    boxShadow: self.isActive
                        ? '0 8px 20px -10px rgba(59, 42, 36, 0.55)'
                        : '0 0 0 0 rgba(59, 42, 36, 0)',
                    duration: 0.25,
                    overwrite: 'auto',
                })
                gsap.to('[data-logo]', {
                    scale: self.isActive ? 0.85 : 1,
                    transformOrigin: 'left center',
                    duration: 0.25,
                    overwrite: 'auto',
                })
            },
        })
    }, { scope: navRef })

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
        <nav ref={navRef} className="sticky top-0 z-50 bg-coffee py-3">
            <div className="flex mx-auto md:max-w-6xl items-center justify-between px-5 text-base">
                <div className="flex items-center gap-3">
                    <img data-logo src={logo} alt={`Logo ${SITUS.singkat}`} className="w-12 h-12" />
                    <span className="text-cream font-extrabold md:text-xl">{SITUS.singkat}</span>
                </div>

                <a ref={badgeRef} href="#pesanan" className="bg-cream rounded-full font-bold text-coffee px-4 py-2">
                    {`${totalItem} item · ${formatRupiah(totalHarga)}`}
                </a>
            </div>

            {/* Garis progres: lebarnya diatur GSAP, awalnya disembunyikan dengan scaleX(0) */}
            <div
                data-progres
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1 bg-tan"
                style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
            ></div>
        </nav>
    )
}

export default Navbar