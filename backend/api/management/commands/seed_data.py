from datetime import timedelta

from django.core.management.base import BaseCommand
from django.utils import timezone

from api.models import Agenda, Berita, Layanan, Pengurus, Profil, TautanTerkait


class Command(BaseCommand):
    help = "Isi database dengan contoh konten PRM/AUM secara idempotent."

    def handle(self, *args, **options):
        Profil.objects.get_or_create(
            nama_singkat="PRM",
            defaults={
                "nama": "Pimpinan Ranting Muhammadiyah",
                "jenis": Profil.JenisOrganisasi.PRM,
                "organisasi_induk": "PCM setempat",
                "tagline": "Bersama memajukan umat",
                "tentang": "Profil organisasi Muhammadiyah tingkat ranting.",
                "sejarah": "Informasi sejarah dapat dilengkapi melalui admin.",
                "visi": "Mewujudkan masyarakat Islam yang sebenar-benarnya.",
                "misi": "Menggerakkan dakwah dan pelayanan masyarakat.",
                "alamat": "Alamat organisasi dapat dilengkapi melalui admin.",
               "telepon": "Belum tersedia",
                "email": "info@example.org",
                "angka_1_label": "Program",
                "angka_1_nilai": "0",
                "angka_2_label": "Anggota",
                "angka_2_nilai": "0",
                "angka_3_label": "Tahun",
                "angka_3_nilai": "0",
            },
        )

        Pengurus.objects.get_or_create(
            nama="Pengurus Organisasi", jabatan="Ketua", periode="2022–2027",
            defaults={"urutan": 1},
        )
        Layanan.objects.get_or_create(
            slug="dakwah-dan-pendidikan",
            defaults={
                "nama": "Dakwah dan Pendidikan",
                "ringkasan": "Program dakwah dan pendidikan masyarakat.",
                "deskripsi": "Informasi program dapat diperbarui melalui admin.",
                "urutan": 1,
            },
        )

        today = timezone.localdate()
        for index in range(1, 7):
            Berita.objects.get_or_create(
                slug=f"kabar-organisasi-{index}",
                defaults={
                    "judul": f"Kabar Organisasi {index}",
                    "ringkasan": "Informasi kegiatan dan pelayanan organisasi.",
                    "isi": "Konten berita contoh. Silakan lengkapi melalui admin.",
                    "tanggal_terbit": today - timedelta(days=index - 1),
                    "status_terbit": Berita.StatusTerbit.TERBIT,
                },
            )

        Agenda.objects.get_or_create(
            nama_kegiatan="Pengajian Rutin",
            defaults={
                "waktu_mulai": timezone.now() + timedelta(days=7),
                "tempat": "Aula organisasi",
                "keterangan": "Agenda contoh.",
            },
        )
        TautanTerkait.objects.get_or_create(
            nama="Muhammadiyah",
            defaults={"url": "https://muhammadiyah.or.id/", "urutan": 1},
        )
        self.stdout.write(self.style.SUCCESS("Data contoh berhasil disiapkan."))
