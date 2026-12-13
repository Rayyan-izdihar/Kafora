import { useEffect, useState } from 'react'

export function useLocalStorage<T>(
  kunci: string,
  awal: T,
  cek: (data: unknown) => boolean = () => true,
) {
  const [nilai, setNilai] = useState<T>(() => {
    try {
      const tersimpan = localStorage.getItem(kunci)
      if (tersimpan === null) return awal

      const data: unknown = JSON.parse(tersimpan)
      return cek(data) ? (data as T) : awal
    } catch {
      return awal // storage diblokir atau isinya rusak
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(kunci, JSON.stringify(nilai))
    } catch {}
  }, [kunci, nilai])

  return [nilai, setNilai] as const
}