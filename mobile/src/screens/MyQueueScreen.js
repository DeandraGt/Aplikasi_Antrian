import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';

import { useQueue } from '../useQueue.js';
import { findByNumber, berapaDiDepan, STATUS } from '../queue.js';

import StatusBadge from '../components/StatusBadge.js';
import TombolUtama from '../components/TombolUtama.js';

import { warna, ruang, teks, lengkung } from '../theme.js';

export default function MyQueueScreen() {
  const {
    antrean,
    nomorSaya,
    nomorSayaSiap,
    status,
    muatUlang,
    ingatNomor,
  } = useQueue();

  const [ketikan, setKetikan] = useState('');
  const [galatCari, setGalatCari] = useState('');

  function cari() {
    const dicari = ketikan.trim();

    if (dicari === '') {
      setGalatCari('Masukkan nomor antrean Anda, misalnya A004.');
      return;
    }

    const ketemu = findByNumber(antrean, dicari);

    if (!ketemu) {
      setGalatCari(
        `Nomor ${dicari.toUpperCase()} tidak ada dalam antrean hari ini.`
      );
      return;
    }

    setGalatCari('');
    setKetikan('');
    ingatNomor(ketemu.id);
  }

  if (!nomorSayaSiap) {
    return (
      <View style={gaya.tengah}>
        <Text style={gaya.keterangan}>
          Membaca nomor tersimpan…
        </Text>
      </View>
    );
  }

  if (!nomorSaya) {
    return (
      <KeyboardAvoidingView
        style={gaya.layar}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={gaya.isi}
          keyboardShouldPersistTaps="handled"
        >
          <View style={gaya.kartu}>
            <Text style={gaya.judul}>
              Belum ada nomor di perangkat ini
            </Text>

            <Text style={gaya.keterangan}>
              Ambil nomor baru lewat menu Ambil Nomor — atau, bila nomor
              Anda diambil lewat perangkat lain, ketikkan nomornya di sini.
            </Text>

            <TextInput
              value={ketikan}
              onChangeText={(nilai) => {
                setKetikan(nilai);
                setGalatCari('');
              }}
              placeholder="A004"
              placeholderTextColor={warna.teksLembut}
              autoCapitalize="characters"
              style={gaya.input}
            />

            {galatCari !== '' && (
              <Text style={gaya.galat}>{galatCari}</Text>
            )}

            <TombolUtama
              label="Cari Nomor Saya"
              onPress={cari}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  const posisi = berapaDiDepan(antrean, nomorSaya.id);

  return (
    <ScrollView
      style={gaya.layar}
      contentContainerStyle={gaya.isi}
    >
      <View style={gaya.kartu}>
        <Text style={gaya.judul}>Nomor Antrean Saya</Text>

        <Text style={gaya.nomorBesar}>
          {nomorSaya.queueNumber}
        </Text>

        <StatusBadge status={nomorSaya.status} />

        {nomorSaya.status === STATUS.WAITING && (
          <Text style={gaya.keterangan}>
            {posisi === null
              ? 'Posisi antrean belum tersedia.'
              : posisi === 0
                ? 'Anda berada di urutan berikutnya.'
                : `Masih ada ${posisi} antrean di depan Anda.`}
          </Text>
        )}

        {nomorSaya.status === STATUS.CALLED && (
          <Text style={gaya.keterangan}>
            Silakan menuju loket. Nomor Anda sedang dipanggil.
          </Text>
        )}

        {nomorSaya.status === STATUS.COMPLETED && (
          <Text style={gaya.keterangan}>
            Antrean Anda telah selesai dilayani.
          </Text>
        )}

        <TombolUtama
          label={status === 'memuat' ? 'Memuat…' : 'Perbarui Antrean'}
          onPress={muatUlang}
          mati={status === 'memuat'}
        />
      </View>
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
  judul: {
    color: warna.teks,
    fontSize: teks.sedang,
    fontWeight: '700',
    textAlign: 'center',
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
  input: {
    width: '100%',
    minHeight: 48,
    borderWidth: 1,
    borderColor: warna.garis,
    borderRadius: lengkung,
    paddingHorizontal: ruang.s3,
    color: warna.teks,
    fontSize: teks.dasar,
  },
  galat: {
    color: '#b42318',
    fontSize: teks.kecil,
    textAlign: 'center',
  },
});