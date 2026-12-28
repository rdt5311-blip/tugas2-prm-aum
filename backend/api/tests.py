from datetime import timedelta
import secrets

from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.test import override_settings
from django.utils import timezone
from rest_framework.test import APITestCase

from .models import Agenda, Berita, PesanMasuk


@override_settings(REST_FRAMEWORK={
    "DEFAULT_AUTHENTICATION_CLASSES": (
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ),
    "DEFAULT_PERMISSION_CLASSES": ("rest_framework.permissions.IsAuthenticatedOrReadOnly",),
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 6,
    "DEFAULT_THROTTLE_RATES": {"pesan": "5/hour"},
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
})
class APIEndpointTests(APITestCase):
    def setUp(self):
        cache.clear()

    def test_profil_returns_404_when_missing(self):
        response = self.client.get("/api/profil/")
        self.assertEqual(response.status_code, 404)

    def test_public_berita_only_contains_published_items_and_paginates_six(self):
        for index in range(7):
            Berita.objects.create(
                judul=f"Berita {index}",
                ringkasan="Ringkas",
                isi="Isi berita",
                status_terbit=Berita.StatusTerbit.TERBIT,
            )
        draf = Berita.objects.create(judul="Draf", ringkasan="Ringkas", isi="Isi")
        masa_depan = Berita.objects.create(
            judul="Masa Depan",
            ringkasan="Ringkas",
            isi="Isi",
            tanggal_terbit=timezone.localdate() + timedelta(days=3),
            status_terbit=Berita.StatusTerbit.TERBIT,
        )

        response = self.client.get("/api/berita/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["count"], 7)
        self.assertEqual(len(response.data["results"]), 6)

        # Detail draf dan masa depan harus 404
        self.assertEqual(self.client.get(f"/api/berita/{draf.slug}/").status_code, 404)
        self.assertEqual(self.client.get(f"/api/berita/{masa_depan.slug}/").status_code, 404)

    def test_berita_search_matches_title(self):
        Berita.objects.create(judul="Kegiatan Bakti", ringkasan="Ringkas", isi="Isi", status_terbit="terbit")
        Berita.objects.create(judul="Kajian", ringkasan="Ringkas", isi="Isi", status_terbit="terbit")
        response = self.client.get("/api/berita/?search=Bakti")
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(response.data["results"][0]["judul"], "Kegiatan Bakti")

    def test_agenda_time_filter_upcoming_and_finished(self):
        Agenda.objects.create(nama_kegiatan="Akan datang", waktu_mulai=timezone.now() + timedelta(days=2), tempat="A")
        Agenda.objects.create(nama_kegiatan="Selesai", waktu_mulai=timezone.now() - timedelta(days=2), tempat="B")
        upcoming = self.client.get("/api/agenda/?waktu=akan-datang")
        finished = self.client.get("/api/agenda/?waktu=selesai")
        self.assertEqual([row["nama_kegiatan"] for row in upcoming.data["results"]], ["Akan datang"])
        self.assertEqual([row["nama_kegiatan"] for row in finished.data["results"]], ["Selesai"])

    def test_agenda_search(self):
        Agenda.objects.create(nama_kegiatan="Rapat Cabang", waktu_mulai=timezone.now(), tempat="Aula", keterangan="")
        Agenda.objects.create(nama_kegiatan="Kajian", waktu_mulai=timezone.now(), tempat="Masjid", keterangan="")
        response = self.client.get("/api/agenda/?search=Cabang")
        self.assertEqual(len(response.data["results"]), 1)
        self.assertEqual(response.data["results"][0]["nama_kegiatan"], "Rapat Cabang")

    def test_pesan_create_and_minimum_message_validation(self):
        valid = self.client.post("/api/pesan/", {"nama": "A", "email": "a@example.com", "subjek": "Halo", "pesan": "Pesan yang cukup panjang."}, format="json")
        invalid = self.client.post("/api/pesan/", {"nama": "A", "email": "a@example.com", "subjek": "Halo", "pesan": "pendek"}, format="json")
        self.assertEqual(valid.status_code, 201)
        self.assertEqual(invalid.status_code, 400)
        self.assertEqual(PesanMasuk.objects.count(), 1)

    def test_pesan_endpoint_is_throttled(self):
        for index in range(5):
            self.client.post("/api/pesan/", {"nama": f"User {index}", "email": f"u{index}@example.com", "subjek": "Halo", "pesan": "Pesan yang cukup panjang."}, format="json")
        response = self.client.post("/api/pesan/", {"nama": "Keenam", "email": "u5@example.com", "subjek": "Halo", "pesan": "Pesan yang cukup panjang."}, format="json")
        self.assertEqual(response.status_code, 429)

    def test_staff_only_manage_messages(self):
        # Tanpa token -> 401
        response = self.client.get("/api/kelola/pesan/")
        self.assertEqual(response.status_code, 401)

        # Non-staf -> 403
        normal_user = get_user_model().objects.create_user(username="user-test", password=secrets.token_urlsafe(32), is_staff=False)
        self.client.force_authenticate(user=normal_user)
        self.assertEqual(self.client.get("/api/kelola/pesan/").status_code, 403)

        # Staf -> 200
        staff_user = get_user_model().objects.create_user(username="staff-test", password=secrets.token_urlsafe(32), is_staff=True)
        self.client.force_authenticate(user=staff_user)
        self.assertEqual(self.client.get("/api/kelola/pesan/").status_code, 200)

    def test_jwt_token_endpoint_and_schema_docs(self):
        password = secrets.token_urlsafe(32)
        get_user_model().objects.create_user(username="jwt-test", password=password)
        self.assertEqual(self.client.post("/api/auth/token/", {"username": "jwt-test", "password": password}, format="json").status_code, 200)
        self.assertEqual(self.client.get("/api/schema/").status_code, 200)
        self.assertEqual(self.client.get("/api/docs/").status_code, 200)