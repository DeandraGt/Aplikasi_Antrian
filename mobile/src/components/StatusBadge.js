import { View, Text, StyleSheet } from 'react-native';

import { STATUS, LABEL_STATUS } from '../queue.js';
import { warna, ruang, teks, lengkung } from '../theme.js';

const WARNA_STATUS = {
  [STATUS.WAITING]: warna.menunggu,
  [STATUS.CALLED]: warna.dipanggil,
  [STATUS.COMPLETED]: warna.selesai,
};

export default function StatusBadge({ status }) {
  const warnaStatus = WARNA_STATUS[status] ?? warna.teksLembut;

  return (
    <View style={[gaya.lencana, { borderColor: warnaStatus }]}>
      <Text style={[gaya.teks, { color: warnaStatus }]}>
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
  },
  teks: {
    fontSize: teks.kecil,
    fontWeight: '600',
  },
});