import { Pressable, Text, StyleSheet } from 'react-native';
import { warna, ruang, teks, lengkung } from '../theme.js';

export default function TombolUtama({ label, onPress, mati = false, kedua = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={mati}
      accessibilityRole="button"
      accessibilityState={{ disabled: mati }}
      style={({ pressed }) => [
        gaya.tombol,
        kedua && gaya.kedua,
        pressed && !mati && (kedua ? gaya.keduaDitekan : gaya.ditekan),
        mati && gaya.mati,
      ]}
    >
      <Text style={[gaya.teks, kedua && gaya.teksKedua, mati && gaya.teksMati]}>{label}</Text>
    </Pressable>
  );
}

const gaya = StyleSheet.create({
  tombol: {
    backgroundColor: warna.utama,
    borderWidth: 1,
    borderColor: warna.utama,
    borderRadius: lengkung,
    paddingVertical: ruang.s3,
    paddingHorizontal: ruang.s4,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: ruang.s6,
  },
  kedua: {
    backgroundColor: warna.permukaan,
    borderColor: warna.garis,
  },
  ditekan: {
    backgroundColor: warna.utamaGelap,
  },
  keduaDitekan: {
    backgroundColor: warna.latar,
  },
  mati: {
    backgroundColor: warna.garis,
    borderColor: warna.garis,
  },
  teks: {
    fontSize: teks.dasar,
    fontWeight: '700',
    color: '#ffffff',
  },
  teksKedua: {
    color: warna.utama,
  },
  teksMati: {
    color: warna.teksLembut,
  },
});