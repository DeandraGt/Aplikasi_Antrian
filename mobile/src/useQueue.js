import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import { ambilDaftarAntrean, buatAntrean } from './api/queueApi.js';
import { findQueue } from './queue.js';
import { muatNomorSaya, simpanNomorSaya } from './storage.js';

const KonteksAntrean = createContext(null);

export function PenyediaAntrean({ children }) {
  const nilai = useNilaiAntrean();
  return <KonteksAntrean.Provider value={nilai}>{children}</KonteksAntrean.Provider>;
}

export function useQueue() {
  const nilai = useContext(KonteksAntrean);
  if (!nilai) {
    throw new Error('useQueue harus dipakai di dalam <PenyediaAntrean>.');
  }
  return nilai;
}

function useNilaiAntrean() {
  const [muatan, setMuatan] = useState({ status: 'memuat', antrean: [], galat: null });

  /* Galat dari aksi terakhir, dan penanda bahwa sebuah aksi masih berjalan.
     Yang kedua dipakai untuk mematikan tombol supaya satu ketukan tidak
     terkirim dua kali — di layar sentuh ini lebih mudah terjadi daripada
     dengan tetikus. */
  const [pesan, setPesan] = useState('');
  const [sibuk, setSibuk] = useState(false);

  const [idSaya, setIdSaya] = useState(null);
  const [nomorSayaSiap, setNomorSayaSiap] = useState(false);

  /* Dibaca sekali saat aplikasi dibuka. */
  useEffect(() => {
    let masihDipakai = true;

    muatNomorSaya().then((id) => {
      if (!masihDipakai) return;
      setIdSaya(id);
      setNomorSayaSiap(true);
    });

    /* Pembersihan: bila komponennya sudah dilepas sebelum pembacaan selesai,
       hasilnya diabaikan. Tanpa ini React memperingatkan tentang pembaruan
       state pada komponen yang sudah tidak ada. */
    return () => {
      masihDipakai = false;
    };
  }, []);

  const muatUlang = useCallback(async () => {
    setMuatan((sebelum) => ({ ...sebelum, status: 'memuat' }));
    try {
      const antrean = await ambilDaftarAntrean();
      setMuatan({ status: 'siap', antrean, galat: null });
    } catch (galat) {
      setMuatan({ status: 'galat', antrean: [], galat });
    }
  }, []);

  useEffect(() => {
    muatUlang();
  }, [muatUlang]);

  /* Setiap aksi: kirim, lalu ambil ulang daftarnya. Yang ditampilkan selalu
     apa yang benar-benar tersimpan di server, bukan tebakan. */
  async function jalankan(aksi) {
    setSibuk(true);
    setPesan('');

    let hasil = null;

    try {
      hasil = await aksi();
    } catch (galat) {
      setPesan(galat.message);
    }

    /* Daftar diambil ulang apa pun hasil aksinya. Gagal menyegarkan tidak
       membatalkan aksi yang sudah terjadi; tombol "Coba lagi" tetap ada. */
    try {
      setMuatan({ status: 'siap', antrean: await ambilDaftarAntrean(), galat: null });
    } catch {
      /* Dibiarkan. */
    }

    setSibuk(false);
    return hasil;
  }

  /* Mengembalikan antrean yang baru dibuat (atau null bila gagal), karena
     TakeQueueScreen memakainya untuk menampilkan nomor yang baru didapat. */
  async function ambilNomor() {
    const dibuat = await jalankan(() => buatAntrean());
    if (!dibuat) return null;
    setIdSaya(dibuat.id);
    simpanNomorSaya(dibuat.id);
    return dibuat;
  }

  /* Dipakai layar Nomor Saya saat pengunjung mengetikkan nomornya sendiri. */
  function ingatNomor(id) {
    setIdSaya(id);
    simpanNomorSaya(id);
  }

  return {
    status: muatan.status,
    antrean: muatan.antrean,
    galat: muatan.galat,
    nomorSaya: idSaya === null ? null : findQueue(muatan.antrean, idSaya),
    nomorSayaSiap,
    pesan,
    sibuk,
    muatUlang,
    ambilNomor,
    ingatNomor,
  };
}