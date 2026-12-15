import { useState } from 'react'
import { motion } from 'motion/react'
import type { SyntheticEvent } from 'react'

interface FormPesanProps {
    totalItem: number
    onKirim: (data: { nama: string; meja: string }) => void
}

function FormPesan({ totalItem, onKirim }: FormPesanProps) {
    const [nama, setNama] = useState('')
    const [meja, setMeja] = useState('')
    const [validasiGagal, setValidasiGagal] = useState(false)

    const hasilValidasi = [
        { cek: totalItem !== 0, desc: 'Pesanan masih kosong. Pilih menu terlebih dahulu.' },
        { cek: nama.trim() !== '' && Number.isNaN(Number(nama)), desc: 'Nama wajib diisi & bukan angka.' },
        { cek: meja.trim() !== '' && Number.isInteger(Number(meja)) && Number(meja) >= 1 && Number(meja) <= 50, desc: 'Nomor meja harus berupa angka 1 sampai 50.' },
    ]

    const valid = hasilValidasi.every((hasil) => hasil.cek)

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault()

        setValidasiGagal(!valid)

        if (!valid) return

        onKirim({ nama, meja })
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="bg-coffee rounded-[2rem] text-cream p-6"
        >
            <h3 className="text-xl font-extrabold mb-4">Form Pemesanan</h3>

            <form onSubmit={handleSubmit}>
                <label htmlFor="nama" className="mb-1 block font-semibold">Nama</label>
                <input
                    id="nama"
                    type="text"
                    placeholder="Nama Kamu"
                    className="w-full bg-cream px-5 py-3 rounded-full text-ink placeholder:text-ink/50 focus:outline-none focus:ring-4 focus:ring-tan mb-5"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                />

                <label htmlFor="meja" className="mb-1 block font-semibold">Nomor Meja</label>
                <input
                    id="meja"
                    type="text"
                    inputMode="numeric"
                    placeholder="Contoh: 7"
                    className="w-full bg-cream px-5 py-3 rounded-full text-ink placeholder:text-ink/50 focus:outline-none focus:ring-4 focus:ring-tan"
                    value={meja}
                    onChange={(e) => setMeja(e.target.value)}
                />

                {validasiGagal && !valid && (
                    <div role="alert" className="mt-5 bg-white rounded-[2rem] text-red-500 px-10 py-5">
                        <ul>
                            {hasilValidasi
                                .filter((hasil) => !hasil.cek)
                                .map((hasil) => (
                                    <li key={hasil.desc} className="list-disc pl-5">{hasil.desc}</li>
                                ))}
                        </ul>
                    </div>
                )}

                <button
                    type="submit"
                    className="mt-5 w-full py-3 text-lg rounded-full bg-tan font-bold text-coffee transition hover:-translate-y-1 hover:shadow-lg active:scale-95"
                >
                    Kirim Pesanan
                </button>
            </form>
        </motion.div>
    )
}

export default FormPesan