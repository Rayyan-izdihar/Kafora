import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// Plugin didaftarkan sekali di sini, komponen cukup mengimpor dari file ini
gsap.registerPlugin(useGSAP, ScrollTrigger)

export { gsap, ScrollTrigger, useGSAP }

// false kalau pengguna meminta "kurangi gerak" di perangkatnya
export const gerakBoleh = (): boolean =>
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function munculSaatScroll(
  elemen: HTMLElement[],
  { jarak = 40, kolom = 3 }: { jarak?: number; kolom?: number } = {},
) {
  elemen.forEach((el, i) => {
    gsap.from(el, {
      opacity: 0,
      y: jarak,
      scale: 0.96,
      duration: 0.6,
      ease: 'power3.out',
      // Kartu dalam satu baris muncul berurutan: kiri dulu, lalu yang di sebelahnya
      delay: (i % kolom) * 0.08,
      scrollTrigger: {
        trigger: el,          // pemicunya elemen ini sendiri
        start: 'top 80%',     // mulai saat bagian ATAS elemen mencapai 88% tinggi layar
        toggleActions: 'play none none reverse',
      },
    })
  })
}