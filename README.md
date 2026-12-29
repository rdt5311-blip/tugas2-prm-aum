# Website Masjid Ar-Rahman

Website informasi Masjid Ar-Rahman untuk tugas mata kuliah Pemrograman Web berbasis Framework. Website menampilkan profil masjid, layanan dan program, berita, agenda, serta formulir kontak.

**Alamat** Jl. Banaran II No.III, Banaran, Pabelan, Kec. Kartasura, Kabupaten Sukoharjo, Jawa Tengah 57169.

**Website** [Masjid Ar-Rahman](https://tugas2-prm-aum.vercel.app/)

## Teknologi

- Frontend menggunakan Next.js App Router, React, dan CSS.
- Backend menggunakan Django dan Django REST Framework.
- Database pengembangan menggunakan SQLite. PostgreSQL melalui Neon digunakan untuk deployment sesuai informasi pemilik proyek.
- Pengelolaan dependensi menggunakan uv untuk backend dan npm untuk frontend.

## Arsitektur

```text
Browser → Next.js → Django REST API → PostgreSQL / Neon
```

Frontend membaca data profil, pengurus, layanan, berita, agenda, dan tautan dari API. Formulir kontak mengirim pesan ke API. Website frontend tersedia di Vercel.

## Struktur proyek

```text
backend/
  api/                  # Model, serializer, view, URL, dan test
  config/               # Konfigurasi proyek Django
  manage.py
  pyproject.toml
  uv.lock
frontend/
  src/app/              # Halaman Next.js
  src/components/       # Komponen tampilan
  src/lib/              # Pembacaan API dan identitas masjid
  public/               # Aset gambar
  package.json
  package-lock.json
```

## Halaman website

| Halaman | Fungsi |
| --- | --- |
| `/` | Beranda, identitas masjid, layanan, berita, dan agenda |
| `/profil` | Sejarah, visi, misi, dan pengurus |
| `/layanan` | Daftar layanan dan program masjid |
| `/layanan/[slug]` | Detail layanan |
| `/berita` | Daftar berita dengan pencarian dan pagination |
| `/berita/[slug]` | Detail berita |
| `/agenda` | Agenda mendatang dan yang sudah terlaksana |
| `/kontak` | Informasi kontak dan formulir pesan |
| `/masuk` | Pratinjau formulir login pengurus |
| `/kelola` | Pratinjau dashboard berita dan pesan |

Dashboard saat ini menyimpan perubahan berita sementara di memori halaman. Login dan penyimpanan dashboard ke backend belum terhubung.

## Menjalankan secara lokal

Jalankan backend dan frontend di dua terminal. Backend memerlukan Python sesuai `backend/.python-version`, uv, dan konfigurasi lingkungan Django yang diperlukan proyek.

Terminal backend dari folder utama proyek

```powershell
cd backend
uv sync
uv run python manage.py migrate
uv run python manage.py runserver 8000
```

Terminal frontend dari folder utama proyek

```powershell
cd frontend
npm ci
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Dokumentasi API lokal tersedia di [http://localhost:8000/api/docs/](http://localhost:8000/api/docs/) ketika backend berjalan.

Frontend membaca URL API dari `NEXT_PUBLIC_API_URL`. Contoh URL lokal tersedia di `frontend/.env.example`. Untuk deployment, gunakan URL publik backend yang sesuai. Konfigurasi lokal disimpan di `.env.local`.

## Pemeriksaan

```powershell
cd frontend
npm run build
npm run lint
```

Dari folder backend, jalankan test dengan `uv run python manage.py test`.

## Identitas dan sumber

Nama dan alamat masjid pada tampilan diberikan oleh pemilik proyek. Identitas awal disimpan di `frontend/src/lib/masjid.js`. Data sejarah, visi, misi, pengurus, dan program perlu dilengkapi berdasarkan informasi resmi dari pengurus masjid.

Logo Muhammadiyah berasal dari [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Muhammadiyah.svg). Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi CC BY-SA 4.0.

Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework, bukan website resmi Masjid Ar-Rahman.

