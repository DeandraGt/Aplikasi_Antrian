import { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { useQueue } from '../useQueue.js';
import { waitingQueues } from '../queue.js';

import StatusBadge from '../components/StatusBadge.js';
import TombolUtama from '../components/TombolUtama.js';

import { warna, ruang, teks, lengkung } from '../theme.js';

export default function TakeQueueScreen({ navigation }) {
  const {
    antrean,
    nomorSaya,
    nomorSayaSiap,
    pesan,
    sibuk,
    ambilNomor,
  } = useQueue();

  const [baruSaja, setBaruSaja] = useState(null);

  const menunggu = waitingQueues(antrean);

  async function tekanAmbil() {
    const dibuat = await ambilNomor();

    if (dibuat) {
      setBaruSaja(dibuat);
    }
  }

  /* Satu perangkat hanya boleh memiliki satu nomor aktif. */
  const sudahPunya = nomorSaya !== null;

  if (!nomorSayaSiap) {
    return (
      <View style={gaya.tengah}>
        <Text style={gaya.keterangan}>
          Memeriksa nomor antrean tersimpan…
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={gaya.layar}
      contentContainerStyle={gaya.isi}
    >
      {baruSaja ? (
        <View style={gaya.kartuBerhasil}>
          <Text style={gaya.label}>Nomor Anda</Text>

          <Text style={gaya.nomorBesar}>
            {baruSaja.queueNumber}
          </Text>

          <StatusBadge status={baruSaja.status} />

          <Text style={gaya.keterangan}>
            Simpan layar ini, atau buka kapan saja lewat menu Nomor Saya.
          </Text>

          <TombolUtama
            label="Lihat Nomor Saya"
            onPress={() => navigation.navigate('Nomor Saya')}
          />
        </View>
      ) : sudahPunya ? (
        <View style={gaya.kartu}>
          <Text style={gaya.judul}>
            Anda sudah memiliki nomor antrean
          </Text>

          <Text style={gaya.nomorBesar}>
            {nomorSaya.queueNumber}
          </Text>

          <StatusBadge status={nomorSaya.status} />

          <Text style={gaya.keterangan}>
            Anda tidak perlu mengambil nomor baru.
          </Text>

          <TombolUtama
            label="Lihat Nomor Saya"
            onPress={() => navigation.navigate('Nomor Saya')}
          />
        </View>
      ) : (
        <View style={gaya.kartu}>
          <Text style={gaya.judul}>
            Ambil Nomor Antrean
          </Text>

          <Text style={gaya.keterangan}>
            Tekan tombol di bawah untuk mendapatkan nomor antrean baru.
          </Text>

          <Text style={gaya.jumlahMenunggu}>
            {menunggu.length} antrean sedang menunggu
          </Text>

          {pesan !== '' && (
            <Text style={gaya.galat}>{pesan}</Text>
          )}

          <TombolUtama
            label={sibuk ? 'Memproses…' : 'Ambil Nomor Sekarang'}
            onPress={tekanAmbil}
            mati={sibuk}
          />
        </View>
      )}
    </ScrollView>
  );
}

const gaya = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: warna.latar,
  },
  isi: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: ruang.s4,
  },
  tengah: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: ruang.s4,
  },
  kartu: {
    backgroundColor: warna.permukaan,
    padding: ruang.s4,
    borderRadius: lengkung,
    alignItems: 'center',
    gap: ruang.s3,
  },
  kartuBerhasil: {
    backgroundColor: warna.permukaan,
    padding: ruang.s4,
    borderRadius: lengkung,
    borderWidth: 1,
    borderColor: warna.selesai,
    alignItems: 'center',
    gap: ruang.s3,
  },
  judul: {
    color: warna.teks,
    fontSize: teks.sedang,
    fontWeight: '700',
    textAlign: 'center',
  },
  label: {
    color: warna.teksLembut,
    fontSize: teks.dasar,
    fontWeight: '600',
  },
  nomorBesar: {
    color: warna.utama,
    fontSize: teks.raksasa,
    fontWeight: '800',
  },
  keterangan: {
    color: warna.teksLembut,
    fontSize: teks.dasar,
    textAlign: 'center',
  },
  jumlahMenunggu: {
    color: warna.teksLembut,
    fontSize: teks.kecil,
  },
  galat: {
    color: '#b42318',
    fontSize: teks.kecil,
    textAlign: 'center',
  },
});