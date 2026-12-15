import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gerakBoleh, gsap, ScrollTrigger } from './animasi'

const JARAK_NAVBAR = 96

let lenis: Lenis | null = null

export function mulaiScrollHalus(): () => void {
  // Pengguna yang meminta "kurangi gerak": biarkan scroll bawaan browser
  if (!gerakBoleh()) return () => {}

  lenis = new Lenis({ lerp: 0.1 })

  // 1. Setiap kali Lenis menggeser halaman, beri tahu ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update)

  // 2. Lenis digerakkan oleh jam GSAP (waktu GSAP dalam detik, Lenis memakai milidetik)
  const gerak = (waktu: number) => lenis?.raf(waktu * 1000)
  gsap.ticker.add(gerak)
  gsap.ticker.lagSmoothing(0) // jangan "melompati" frame saat browser sempat tersendat

  // 3. Klik pada tautan seperti href="#menu" diubah jadi luncuran halus
  document.addEventListener('click', klikTautan)

  return () => {
    document.removeEventListener('click', klikTautan)
    gsap.ticker.remove(gerak)
    gsap.ticker.lagSmoothing(500, 33) // kembalikan ke bawaan GSAP
    lenis?.destroy()
    lenis = null
  }
}

function klikTautan(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  if (!(e.target instanceof Element)) return

  const tautan = e.target.closest<HTMLAnchorElement>('a[href^="#"]')
  const id = tautan?.getAttribute('href')?.slice(1)
  const tujuan = id ? document.getElementById(id) : null
  if (!tujuan) return

  e.preventDefault()
  scrollKe(tujuan)
}


export function scrollKe(target: HTMLElement, { offset }: { offset?: number } = {}) {
  const jarak = offset ?? (parseFloat(getComputedStyle(target).scrollMarginTop) || 0)

  if (lenis) {
    lenis.scrollTo(target, { offset: -jarak, duration: 1.2 })
    return
  }

  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - jarak,
    behavior: gerakBoleh() ? 'smooth' : 'auto',
  })
}


export function pastikanTerlihat(target: HTMLElement) {
  const { top, bottom } = target.getBoundingClientRect()
  if (top >= JARAK_NAVBAR - 8 && bottom <= window.innerHeight) return

  scrollKe(target, { offset: JARAK_NAVBAR })
}