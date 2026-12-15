# Catatan Pengembang — Klien Mobile (Week 12)

Catatan ini berisi hal-hal yang ditemui saat mengerjakan klien mobile QueueApp dan berada di luar materi utama. Materi kuliah memakai **Expo Go**; emulator Android dan build APK native hanya catatan tambahan.

## 1. Gambaran

- Proyek Expo ada di folder `mobile/` (Expo SDK 58, id aplikasi `com.upb.bd.queue`).
- Tiga layar untuk pengunjung: Antrean Saat Ini, Ambil Nomor, Nomor Saya.
- Aksi petugas (memanggil dan menyelesaikan antrean) tetap di web.
- Mobile memakai REST API yang sama dengan web: `GET /api/queues` dan `POST /api/queues`.
- Mobile berjalan di luar Docker, karena Expo berbicara langsung ke HP lewat Wi-Fi.

## 2. Prasyarat

- Node.js 20 LTS atau lebih baru.
- Layanan Docker menyala dan API menjawab. Periksa dengan `docker compose ps`, lalu:

```powershell
curl.exe -s -o NUL -w "%{http_code}\n" http://localhost:3001/api/queues
```

Hasilnya harus `200`.

- Expo Go di HP, atau emulator Android (bagian 5).

## 3. Menjalankan

```powershell
cd mobile
Copy-Item .env.example .env
```

Isi `EXPO_PUBLIC_API_URL` di `mobile/.env` (bagian 4), lalu jalankan:

```powershell
npx expo start -c
```

Pindai kode QR dengan Expo Go, atau tekan `a` untuk emulator Android.

## 4. Alamat API

`localhost` di HP berarti HP itu sendiri, bukan komputer. Isi `mobile/.env` sesuai perangkat:

| Perangkat | Nilai `EXPO_PUBLIC_API_URL` |
| --- | --- |
| HP sungguhan (satu Wi-Fi dengan komputer) | `http://<IPv4 komputer>:3001/api` |
| Emulator Android | `http://10.0.2.2:3001/api` |

- IP komputer dilihat lewat `ipconfig` (baris `IPv4 Address` pada adapter Wi-Fi).
- Uji dari HP: buka `http://<IPv4 komputer>:3001/api/queues` di peramban HP. Bila tidak terbuka, periksa Windows Firewall untuk port 3001.
- Setiap kali `.env` diubah, jalankan ulang dengan `npx expo start -c`. Tanpa `-c`, alamat lama masih terpakai dari cache.
- CORS tidak berlaku untuk React Native, jadi alamat mobile tidak perlu didaftarkan di `WEB_ORIGIN`.

## 5. Emulator Android (Android Studio)

1. Buka Android Studio, lalu **Device Manager** dan **Create Device**.
2. Pilih perangkat dan image sistem, lalu jalankan emulatornya sampai layar utama tampil.
3. Isi `EXPO_PUBLIC_API_URL=http://10.0.2.2:3001/api` di `mobile/.env`.
4. Dari folder `mobile`, jalankan `npx expo start -c`, lalu tekan `a`.

## 6. Build APK native (opsional)

Tidak diperlukan untuk tugas ini. Bila ingin mencoba, perlu Android SDK dan JDK yang sesuai dengan versi React Native (lihat dokumentasi Expo):

```powershell
cd mobile
npx expo prebuild --platform android
npx expo run:android
```

Perintah `prebuild` membuat folder `android/`. Folder hasil generate itu tidak perlu dimasukkan ke repository.

## 7. Galat yang pernah ditemui

| Gejala | Penyebab | Perbaikan |
| --- | --- | --- |
| `ERESOLVE` saat `npx expo install` | `package.json` berisi versi SDK lama, sedangkan `node_modules` berasal dari SDK yang lebih baru | Buat ulang folder `mobile` dengan `npx create-expo-app@latest mobile --template blank`, jangan ubah versi paket, dan jangan memakai `--force` |
| `curl -s -o /dev/null ...` gagal di PowerShell | `curl` di PowerShell adalah alias `Invoke-WebRequest` | Pakai `curl.exe`, dan `NUL` sebagai ganti `/dev/null` |
| Server `ECONNREFUSED ...:3306` dan `Failed running 'src/server.js'` | Server menyala sebelum MySQL siap setelah Docker dinyalakan ulang | `docker compose restart server`, lalu periksa `docker compose logs server` |
| `git add` berhenti dengan `pathspec ... did not match any files` | Satu path pada perintah belum ada | Periksa `git status --short`, lalu tambahkan hanya berkas yang ada |
| Gagal jaringan di HP | `localhost` di `.env`, atau HP dan komputer beda Wi-Fi | Isi IP komputer di Wi-Fi yang sama |
| Alamat API lama tetap dipakai | Cache Expo | `npx expo start -c` |
| `create-expo-app` ditolak | Node terlalu lama atau tidak ada jaringan | Pakai Node 20 LTS, periksa koneksi, lalu ulangi |
| Badge status menempel ke kiri kartu | `alignSelf` pada gaya badge mengalahkan `alignItems` induk | Hapus `alignSelf` dari gaya badge |