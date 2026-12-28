import { getData } from "../../lib/api";
import { MASJID } from "../../lib/masjid";
import { PageHeading } from "../../components/Shared";
import ContactForm from "../../components/ContactForm";
export const metadata = { title: "Kontak Masjid", description: "Kontak dan formulir pesan untuk masjid." };
export const dynamic = "force-dynamic";
export default async function Contact() {
  const { data: p } = await getData("profil/");
  return <div className="shell inner"><PageHeading eyebrow="Hubungi kami" title="Kontak masjid" />
    <div className="contact-grid"><div className="prose-panel"><h2>Informasi kontak</h2>
      <dl><dt>Alamat</dt><dd>{MASJID.alamat}</dd><dt>Telepon</dt><dd>{p?.telepon || "Belum tersedia"}</dd>
      <dt>Email</dt><dd>{p?.email || "Belum tersedia"}</dd><dt>Jam layanan</dt><dd>{p?.jam_layanan || "Belum tersedia"}</dd></dl></div>
      <div className="prose-panel"><h2>Kirim pesan</h2><ContactForm /></div></div></div>;
}

