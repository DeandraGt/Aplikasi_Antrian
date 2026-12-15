import { View, Text, ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { warna, ruang, teks, lengkung } from '../theme.js';

export default function DataState({ status, galat, kosong, pesanKosong, onMuatUlang, children }) {
  if (status === 'memuat') {
    return (
      <View style={gaya.tengah}>
        <ActivityIndicator size="large" color={warna.utama} />
        <Text style={gaya.keterangan}>Memuat antrean…</Text>
      </View>
    );
  }

  if (status === 'galat') {
    return (
      <View style={gaya.tengah}>
        <Text style={gaya.judulGalat}>Gagal memuat antrean</Text>
        <Text style={gaya.keterangan}>{galat?.message ?? 'Terjadi kesalahan.'}</Text>
        <Pressable
          onPress={onMuatUlang}
          style={({ pressed }) => [gaya.tombol, pressed && gaya.tombolDitekan]}
          accessibilityRole="button"
        >
          <Text style={gaya.tombolTeks}>Coba lagi</Text>
        </Pressable>
      </View>
    );
  }

  if (kosong) {
    return (
      <View style={gaya.tengah}>
        <Text style={gaya.keterangan}>{pesanKosong}</Text>
      </View>
    );
  }

  return children;
}

const gaya = StyleSheet.create({
  tengah: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: ruang.s4,
    gap: ruang.s3,
  },
  keterangan: {
    fontSize: teks.dasar,
    color: warna.teksLembut,
    textAlign: 'center',
  },
  judulGalat: {
    fontSize: teks.sedang,
    fontWeight: '700',
    color: warna.teks,
    textAlign: 'center',
  },
  tombol: {
    backgroundColor: warna.utama,
    borderRadius: lengkung,
    paddingVertical: ruang.s3,
    paddingHorizontal: ruang.s4,
  },
  tombolDitekan: {
    backgroundColor: warna.utamaGelap,
  },
  tombolTeks: {
    fontSize: teks.dasar,
    fontWeight: '700',
    color: '#ffffff',
  },
});