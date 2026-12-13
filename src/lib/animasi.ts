import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// Plugin didaftarkan sekali di sini, komponen cukup mengimpor dari file ini
gsap.registerPlugin(useGSAP, ScrollTrigger)

export { gsap, ScrollTrigger, useGSAP }

// false kalau pengguna meminta "kurangi gerak" di perangkatnya
export const gerakBoleh = (): boolean =>
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Elemen disembunyikan dulu, lalu muncul bertahap saat masuk layar
export function munculSaatScroll(elemen: HTMLElement[], jarak = 16) {
  if (elemen.length === 0) return

  gsap.set(elemen, { opacity: 0, y: jarak })

  ScrollTrigger.batch(elemen, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: 'power2.out',
        stagger: 0.04,
        overwrite: true,
        clearProps: 'transform,opacity',
      }),
  })
}
