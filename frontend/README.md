# Frontend PRM/AUM

Frontend menggunakan Next.js App Router dan React.

## Menjalankan

```bash
npm ci
```

Salin `.env.example` menjadi `.env.local`. Atur `NEXT_PUBLIC_API_URL` ke URL dasar API, termasuk `/api`. Untuk Docker, isi juga `API_INTERNAL_URL` dengan URL API di jaringan Compose.

```bash
npm run dev
```

Buka http://localhost:3000. Untuk memeriksa build gunakan `npm run build`.

## Halaman

- Beranda, profil dan pengurus
- Layanan beserta detail
- Berita beserta pencarian, halaman, dan detail
- Agenda mendatang dan selesai
- Kontak dan formulir pesan

Halaman membaca data dari endpoint Django sesuai spesifikasi tugas. Jika API belum tersedia, halaman menampilkan pemberitahuan. Nama field yang dipakai mengikuti nama pada spesifikasi, misalnya `gambar_sampul`, `angka_penting` (daftar objek dengan `label` dan `nilai`), dan `waktu_mulai`. Sesuaikan pemetaan jika serializer backend menggunakan nama lain.

Logo Muhammadiyah berasal dari [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Muhammadiyah.svg). Atribusi ditampilkan di footer.

Dashboard pengurus dan login belum tersedia. Backend lokal saat frontend ini dibuat masih berupa kerangka Django.
