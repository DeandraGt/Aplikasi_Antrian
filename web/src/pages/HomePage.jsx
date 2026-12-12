import { currentCalled, waitingQueues } from '../queue.js';
import Layout from '../components/Layout.jsx';
import DataState from '../components/DataState.jsx';
import QueueDisplay from '../components/QueueDisplay.jsx';
import QueueStatus from '../components/QueueStatus.jsx';
import StatusLegend from '../components/StatusLegend.jsx';

export default function HomePage({ status, galat, antrean, nomorSaya, onMuatUlang }) {
  return (
    <Layout
      judul="Antrean Saat Ini"
      catatan="Minggu 11: daftar ini datang dari API dan tersimpan di MySQL. Buka halaman yang sama di peramban lain — isinya sama persis."
    >
      <DataState status={status} galat={galat} onCobaLagi={onMuatUlang}>
        <QueueDisplay dipanggil={currentCalled(antrean)} menunggu={waitingQueues(antrean)} />
        <QueueStatus antrean={nomorSaya} tautanAmbil />
      </DataState>
      {/* Keterangan status tidak bergantung pada data, jadi ia tetap terbaca
          walaupun antreannya gagal dimuat. */}
      <StatusLegend />
    </Layout>
  );
}