from rest_framework import serializers
from .models import (
    Agenda,
    Berita,
    Layanan,
    Pengurus,
    PesanMasuk,
    Profil,
    TautanTerkait,
)


class ProfilSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profil
        fields = "__all__"


class PengurusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pengurus
        fields = "__all__"


class LayananSerializer(serializers.ModelSerializer):
    class Meta:
        model = Layanan
        fields = "__all__"


class BeritaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Berita
        fields = "__all__"
        read_only_fields = ("slug",)


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = "__all__"


class TautanTerkaitSerializer(serializers.ModelSerializer):
    class Meta:
        model = TautanTerkait
        fields = "__all__"


class PesanMasukSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = ("id", "nama", "email", "subjek", "pesan", "waktu_kirim", "sudah_dibaca")
        read_only_fields = ("id", "waktu_kirim", "sudah_dibaca")

    def validate_pesan(self, value):
        if len(value.strip()) < 20:
            raise serializers.ValidationError("Pesan minimal harus 20 karakter.")
        return value


class PesanMasukKelolaSerializer(serializers.ModelSerializer):
    """Serializer khusus staf: hanya boleh mengubah status sudah_dibaca."""

    class Meta:
        model = PesanMasuk
        fields = ("id", "nama", "email", "subjek", "pesan", "waktu_kirim", "sudah_dibaca")
        read_only_fields = ("id", "nama", "email", "subjek", "pesan", "waktu_kirim")