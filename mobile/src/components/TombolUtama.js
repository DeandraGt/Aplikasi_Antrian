import { Pressable, Text, StyleSheet } from "react-native";
import { warna, ruang, teks, lengkung } from "../theme.js";
export default function TombolUtama({
  label,
  onPress,
  mati = false,
  kedua = false,
}) {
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
      <Text style={[gaya.teks, kedua && gaya.teksKedua, mati && gaya.teksMati]}>
        {label}
      </Text>
    </Pressable>
  );
}
