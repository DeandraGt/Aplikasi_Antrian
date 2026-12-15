import { View, Text, StyleSheet } from 'react-native';
import { STATUS, LABEL_STATUS } from '../queue.js';
import { warna, ruang, teks, lengkung } from '../theme.js';

const WARNA_STATUS = {
  [STATUS.WAITING]: warna.menunggu,
  [STATUS.CALLED]: warna.dipanggil,
  [STATUS.COMPLETED]: warna.selesai,
};

export default function StatusBadge({ status }) {
  return (
    <View style={[gaya.lencana, { borderColor: WARNA_STATUS[status] }]}>
      <Text style={[gaya.teks, { color: WARNA_STATUS[status] }]}>
        {LABEL_STATUS[status] ?? status}
      </Text>
    </View>
  );
}

const gaya = StyleSheet.create({
  lencana: {
    borderWidth: 1,
    borderRadius: lengkung,
    paddingVertical: ruang.s1,
    paddingHorizontal: ruang.s2,
    /* Tidak ada alignSelf di sini, dan itu disengaja.
       -----------------------------------------------------------------------
       Versi pertama memakai `alignSelf: 'flex-start'` supaya lencana tidak
       melebar mengikuti induknya — di React Native setiap View adalah blok
       flex, jadi tanpa penahan ia meregang selebar induk.

       Tetapi alignSelf pada anak MENGALAHKAN alignItems pada induk. Akibatnya
       lencana menempel ke tepi kiri di dua layar yang isinya justru dipusatkan
       (Nomor Saya dan Ambil Nomor), dan terlihat tidak rapi.

       Sekarang penempatannya diserahkan kepada induk, sebagaimana mestinya:
       kartu dipusatkan (alignItems: 'center') → lencana ikut di tengah. */
  },
  teks: {
    fontSize: teks.kecil,
    fontWeight: '600',
  },
});