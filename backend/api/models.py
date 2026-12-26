from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone
from django.utils.text import slugify


def generate_unique_slug(model_class, text, instance_pk=None):
    base_slug = slugify(text) or "item"
    slug = base_slug
    counter = 2
    queryset = model_class.objects.all()
    if instance_pk:
        queryset = queryset.exclude(pk=instance_pk)
    while queryset.filter(slug=slug).exists():
        slug = f"{base_slug}-{counter}"
        counter += 1
    return slug


class Profil(models.Model):
    class JenisOrganisasi(models.TextChoices):
        PRM = "PRM", "PRM"
        AUM_PENDIDIKAN = "AUM pendidikan", "AUM pendidikan"
        AUM_KESEHATAN = "AUM kesehatan", "AUM kesehatan"
        AUM_SOSIAL = "AUM sosial", "AUM sosial"
        AUM_EKONOMI = "AUM ekonomi", "AUM ekonomi"
        AUM_LAINNYA = "AUM lainnya", "AUM lainnya"

    nama = models.CharField(max_length=200)
    nama_singkat = models.CharField(max_length=50)
    jenis = models.CharField(max_length=30, choices=JenisOrganisasi.choices)
    organisasi_induk = models.CharField(max_length=150, help_text='Contoh: "PCM Kartasura"')
    tagline = models.CharField(max_length=255)
    tentang = models.TextField()
    sejarah = models.TextField()
    visi = models.TextField()
    misi = models.TextField(help_text="Tulis satu misi per baris")
    alamat = models.TextField()
    telepon = models.CharField(max_length=50)
    email = models.EmailField()
    jam_layanan = models.CharField(max_length=150, blank=True, default="")
    gambar_hero = models.ImageField(upload_to="profil/", blank=True, null=True)

    # Tiga angka penting
    angka_1_label = models.CharField(max_length=100)
    angka_1_nilai = models.CharField(max_length=50)
    angka_2_label = models.CharField(max_length=100)
    angka_2_nilai = models.CharField(max_length=50)
    angka_3_label = models.CharField(max_length=100)
    angka_3_nilai = models.CharField(max_length=50)

    class Meta:
        verbose_name = "Profil"
        verbose_name_plural = "Profil"

    def clean(self):
        if not self.pk and Profil.objects.exists():
            raise ValidationError("Hanya boleh ada satu data Profil.")

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=150)
    periode = models.CharField(max_length=50, help_text="Contoh: 2022–2027")
    foto = models.ImageField(upload_to="pengurus/", blank=True, null=True)
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "Pengurus"
        verbose_name_plural = "Pengurus"

    def __str__(self):
        return f"{self.nama} - {self.jabatan}"


class Layanan(models.Model):
    nama = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = models.CharField(max_length=300)
    deskripsi = models.TextField()
    gambar = models.ImageField(upload_to="layanan/", blank=True, null=True)
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "Layanan/Program"
        verbose_name_plural = "Layanan/Program"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(Layanan, self.nama, self.pk)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class BeritaQuerySet(models.QuerySet):
    def terbit(self):
        return self.filter(
            status_terbit=Berita.StatusTerbit.TERBIT,
            tanggal_terbit__lte=timezone.localdate(),
        )


class BeritaManager(models.Manager):
    def get_queryset(self):
        return BeritaQuerySet(self.model, using=self._db)

    def terbit(self):
        return self.get_queryset().terbit()


class Berita(models.Model):
    class StatusTerbit(models.TextChoices):
        DRAF = "draf", "Draf"
        TERBIT = "terbit", "Terbit"

    judul = models.CharField(max_length=255)
    slug = models.SlugField(max_length=270, unique=True, blank=True)
    ringkasan = models.CharField(max_length=350)
    isi = models.TextField()
    gambar_sampul = models.ImageField(upload_to="berita/", blank=True, null=True)
    tanggal_terbit = models.DateField(default=timezone.localdate)
    status_terbit = models.CharField(
        max_length=10,
        choices=StatusTerbit.choices,
        default=StatusTerbit.DRAF,
    )

    objects = BeritaManager()

    class Meta:
        ordering = ["-tanggal_terbit", "-id"]
        verbose_name = "Berita"
        verbose_name_plural = "Berita"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(Berita, self.judul, self.pk)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.judul


class Agenda(models.Model):
    nama_kegiatan = models.CharField(max_length=200)
    waktu_mulai = models.DateTimeField()
    tempat = models.CharField(max_length=200)
    keterangan = models.TextField(blank=True, default="")

    class Meta:
        ordering = ["waktu_mulai"]
        verbose_name = "Agenda"
        verbose_name_plural = "Agenda"

    def __str__(self):
        return self.nama_kegiatan


class PesanMasuk(models.Model):
    nama = models.CharField(max_length=150)
    email = models.EmailField()
    subjek = models.CharField(max_length=200)
    pesan = models.TextField()
    waktu_kirim = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)

    class Meta:
        ordering = ["-waktu_kirim"]
        verbose_name = "Pesan Masuk"
        verbose_name_plural = "Pesan Masuk"

    def __str__(self):
        return f"{self.subjek} - {self.nama}"


class TautanTerkait(models.Model):
    nama = models.CharField(max_length=150)
    url = models.URLField()
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "Tautan Terkait"
        verbose_name_plural = "Tautan Terkait"

    def __str__(self):
        return self.nama