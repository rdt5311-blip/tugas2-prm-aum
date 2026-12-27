from django.urls import include, path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .views import (
    AgendaViewSet,
    BeritaPublikViewSet,
    KelolaBeritaViewSet,
    KelolaPesanViewSet,
    LayananViewSet,
    PengurusViewSet,
    PesanMasukCreateViewSet,
    ProfilView,
    TautanTerkaitViewSet,
)

router = DefaultRouter()
router.register(r"pengurus", PengurusViewSet, basename="pengurus")
router.register(r"layanan", LayananViewSet, basename="layanan")
router.register(r"berita", BeritaPublikViewSet, basename="berita")
router.register(r"agenda", AgendaViewSet, basename="agenda")
router.register(r"tautan", TautanTerkaitViewSet, basename="tautan")
router.register(r"pesan", PesanMasukCreateViewSet, basename="pesan")

# Kelola (khusus staf)
router.register(r"kelola/berita", KelolaBeritaViewSet, basename="kelola-berita")
router.register(r"kelola/pesan", KelolaPesanViewSet, basename="kelola-pesan")

urlpatterns = [
    path("profil/", ProfilView.as_view(), name="profil"),
    path("auth/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("auth/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("", include(router.urls)),
]