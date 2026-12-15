import {
  View,
  Text,
  FlatList,
  RefreshControl,
  StyleSheet,
} from 'react-native';

import { useQueue } from '../useQueue.js';
import { currentCalled, waitingQueues, summary } from '../queue.js';

import StatusBadge from '../components/StatusBadge.js';
import DataState from '../components/DataState.js';
import TombolUtama from '../components/TombolUtama.js';

import { warna, ruang, teks, lengkung } from '../theme.js';

function Ringkasan({ angka, label }) {
  return (
    <View style={gaya.kartuRingkasan}>
      <Text style={gaya.angkaRingkasan}>{angka}</Text>
      <Text style={gaya.labelRingkasan}>{label}</Text>
    </View>
  );
}

export default function QueueHomeScreen({ navigation }) {
  const { status, antrean, galat, muatUlang } = useQueue();

  const dipanggil = currentCalled(antrean);
  const menunggu = waitingQueues(antrean);
  const ringkasan = summary(antrean);

  return (
    <View style={gaya.layar}>
      <DataState
        status={status}
        galat={galat}
        onMuatUlang={muatUlang}
        kosong={antrean.length === 0}
        pesanKosong="Belum ada antrean hari ini. Jadilah yang pertama."
      >
        <FlatList
          data={menunggu}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={gaya.isi}
          refreshControl={
            <RefreshControl
              refreshing={status === 'memuat'}
              onRefresh={muatUlang}
              colors={[warna.utama]}
              tintColor={warna.utama}
            />
          }
          ListHeaderComponent={
            <View style={gaya.kepala}>
              <View style={gaya.kartuSorot}>
                <Text style={gaya.labelSorot}>
                  Sedang dipanggil
                </Text>

                <Text style={gaya.nomorSorot}>
                  {dipanggil ? dipanggil.queueNumber : '—'}
                </Text>

                <Text style={gaya.keteranganSorot}>
                  {dipanggil
                    ? 'Silakan menuju loket.'
                    : 'Belum ada antrean yang dipanggil.'}
                </Text>
              </View>

              <View style={gaya.barisRingkasan}>
                <Ringkasan
                  angka={ringkasan.waiting}
                  label="Menunggu"
                />

                <Ringkasan
                  angka={ringkasan.completed}
                  label="Selesai"
                />

                <Ringkasan
                  angka={ringkasan.total}
                  label="Total"
                />
              </View>

              <TombolUtama
                label="Ambil Nomor Antrean"
                onPress={() => navigation.navigate('Ambil Nomor')}
              />

              <TombolUtama
                label="Nomor Saya"
                kedua
                onPress={() => navigation.navigate('Nomor Saya')}
              />

              <Text style={gaya.judulDaftar}>
                {menunggu.length > 0
                  ? 'Daftar tunggu'
                  : 'Tidak ada yang menunggu'}
              </Text>
            </View>
          }
          renderItem={({ item, index }) => (
            <View style={gaya.baris}>
              <Text style={gaya.urutan}>{index + 1}</Text>
              <Text style={gaya.nomor}>{item.queueNumber}</Text>
              <StatusBadge status={item.status} />
            </View>
          )}
        />
      </DataState>
    </View>
  );
}

const gaya = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: warna.latar,
  },
  isi: {
    padding: ruang.s3,
    paddingBottom: ruang.s5,
  },
  kepala: {
    gap: ruang.s3,
    paddingBottom: ruang.s3,
  },
  kartuSorot: {
    backgroundColor: warna.utama,
    padding: ruang.s4,
    borderRadius: lengkung,
    alignItems: 'center',
    gap: ruang.s2,
  },
  labelSorot: {
    color: warna.permukaan,
    fontSize: teks.dasar,
    fontWeight: '600',
  },
  nomorSorot: {
    color: warna.permukaan,
    fontSize: teks.raksasa,
    fontWeight: '800',
  },
  keteranganSorot: {
    color: warna.permukaan,
    fontSize: teks.kecil,
  },
  barisRingkasan: {
    flexDirection: 'row',
    gap: ruang.s2,
  },
  kartuRingkasan: {
    flex: 1,
    padding: ruang.s3,
    borderRadius: lengkung,
    backgroundColor: warna.permukaan,
    alignItems: 'center',
    gap: ruang.s1,
  },
  angkaRingkasan: {
    color: warna.utama,
    fontSize: teks.besar,
    fontWeight: '800',
  },
  labelRingkasan: {
    color: warna.teksLembut,
    fontSize: teks.kecil,
  },
  judulDaftar: {
    color: warna.teks,
    fontSize: teks.sedang,
    fontWeight: '700',
    marginTop: ruang.s2,
  },
  baris: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ruang.s3,
    padding: ruang.s3,
    marginBottom: ruang.s2,
    borderRadius: lengkung,
    backgroundColor: warna.permukaan,
  },
  urutan: {
    color: warna.teksLembut,
    fontSize: teks.dasar,
    fontWeight: '700',
    width: 24,
  },
  nomor: {
    flex: 1,
    color: warna.teks,
    fontSize: teks.dasar,
    fontWeight: '700',
  },
});