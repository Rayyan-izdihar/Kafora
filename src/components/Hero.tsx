import { useRef } from 'react'
import logo from '../assets/logo-kafora.svg'
import { SITUS } from '../config'
import { gerakBoleh, gsap, useGSAP } from '../lib/animasi'

const langkahPesan = [
    { judul: 'Pilih menu', isi: 'Telusuri kopi, non-kopi, dan makanan.' },
    { judul: 'Isi nama dan nomor meja', isi: 'Cukup dua kolom, tanpa daftar akun.' },
    { judul: 'Tunggu di meja', isi: 'Pesananmu diantar ke meja.' },
]

function Hero() {
    const ref = useRef<HTMLElement>(null)

    // Teks masuk berurutan, lalu kartu langkah memesan menyusul dari kanan
    useGSAP(() => {
        if (!gerakBoleh()) return

        gsap.timeline({ defaults: { ease: 'power2.out' } })
            .from('[data-hero="teks"] > *', {
                y: 16,
                opacity: 0,
                duration: 0.5,
                stagger: 0.08,
                clearProps: 'transform,opacity',
            })
            .from('[data-hero="kartu"]', {
                x: 32,
                opacity: 0,
                duration: 0.6,
                clearProps: 'transform,opacity',
            }, 0.15)

        const pemicuHero = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 2 }

        // Parallax: dua lingkaran bergerak berlawanan arah, kecepatannya beda dari scroll
        gsap.to('[data-hero="bulat-kiri"]', { y: 90, ease: 'none', scrollTrigger: pemicuHero })
        gsap.to('[data-hero="bulat-kanan"]', { y: -60, ease: 'none', scrollTrigger: pemicuHero })

        gsap.to('[data-hero="teks"]', {
            opacity: 0,
            y: -40,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'center top', scrub: 0.5 },
        })
    }, { scope: ref })

    return (
        <section ref={ref} className="relative overflow-hidden rounded-b-[3rem] bg-tan px-5 py-16 lg:py-24">
            <div data-hero="bulat-kiri" className="absolute -left-16 top-8 h-40 w-40 rounded-full bg-cream/40"></div>
            <div data-hero="bulat-kanan" className="absolute -right-10 bottom-6 h-32 w-32 rounded-full bg-coffee/30"></div>

            <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                <div data-hero="teks">
                    <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-coffee sm:text-6xl lg:text-7xl">{SITUS.lengkap}</h1>
                    <p className="mt-4 text-xl font-bold text-ink/80 sm:text-2xl">{SITUS.tagline}</p>
                    <p className="mt-3 max-w-md text-lg font-semibold text-ink/70">Pilih menu, isi nomor mejamu, lalu tunggu pesananmu datang.</p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href="#menu" className="inline-block rounded-full bg-coffee px-8 py-4 font-bold text-cream transition hover:-translate-y-1 hover:shadow-lg active:scale-95">Lihat Menu</a>
                        <a href="#pesanan" className="inline-block rounded-full border-2 border-coffee px-8 py-3.5 font-bold text-coffee transition hover:bg-coffee hover:text-cream active:scale-95">Lihat Pesanan</a>
                    </div>
                </div>

                <div data-hero="kartu" className="mx-auto w-full max-w-sm">
                    <div className="relative rotate-2 rounded-[2rem] bg-cream p-7 shadow-xl shadow-coffee/20 transition duration-200 hover:rotate-0">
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
            </div>
        </section>
    )
}

export default Hero