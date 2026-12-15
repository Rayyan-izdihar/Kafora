import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// Plugin didaftarkan sekali di sini, komponen cukup mengimpor dari file ini
gsap.registerPlugin(useGSAP, ScrollTrigger)

export { gsap, ScrollTrigger, useGSAP }

// false kalau pengguna meminta "kurangi gerak" di perangkatnya
export const gerakBoleh = (): boolean =>
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

// true setelah komponen terpasang pertama kali (aman untuk StrictMode).
// Dipakai untuk membedakan "pertama dibuka" dari "daftar berubah".
export function useSudahDimuat() {
  const sudah = useRef(false)

  useEffect(() => {
    sudah.current = true
    return () => {
      sudah.current = false
    }
  }, [])

  return sudah
}

// Elemen muncul saat bagian atasnya mencapai 80% tinggi layar
const GARIS_MULAI = 0.8

export function munculSaatScroll(
  elemen: HTMLElement[],
  { jarak = 40, kolom = 3, langsung = false }: { jarak?: number; kolom?: number; langsung?: boolean } = {},
) {
  elemen.forEach((el, i) => {
    // Diukur SEBELUM animasi dipasang, supaya posisi aslinya yang terbaca
    const sudahDiAtasGaris = el.getBoundingClientRect().top < window.innerHeight * GARIS_MULAI

    const tween = gsap.from(el, {
      opacity: 0,
      y: jarak,
      scale: 0.96,
      duration: 0.6,
      ease: 'power3.out',
      // Kartu dalam satu baris muncul berurutan: kiri dulu, lalu yang di sebelahnya
      delay: (i % kolom) * 0.08,
      scrollTrigger: {
        trigger: el,
        start: `top ${GARIS_MULAI * 100}%`,
        toggleActions: 'play none none reverse',
      },
    })

    if (langsung && sudahDiAtasGaris) tween.progress(1)
  })
}