/* Alamat API. Diatur lewat EXPO_PUBLIC_API_URL pada berkas `.env` di folder
ini; awalan EXPO_PUBLIC_ wajib, karena hanya variabel berawalan itu yang
ikut masuk ke aplikasi yang berjalan di HP.
PENTING, dan ini sumber kebingungan nomor satu pada minggu ini:
localhost di HP berarti HP ITU SENDIRI.
baris 36-53
HP bukan komputer Anda. Alamat http://localhost:3001 di sana menunjuk ke
HP-nya, yang tidak menjalankan apa pun — permintaannya gagal tanpa
penjelasan yang berguna. Yang harus diisi adalah alamat IP komputer Anda di
jaringan Wi-Fi yang sama, misalnya http://192.168.1.10:3001/api.
Cara menemukannya ada di README bagian "Menjalankan mobile client".
Nilai cadangan di bawah hanya berguna untuk emulator Android, yang
memetakan 10.0.2.2 ke komputer induknya. */
const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://10.0.2.2:3001/api";
