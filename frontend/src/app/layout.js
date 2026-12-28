import "./globals.css";
import Header from "../components/Header";
import SiteFrame from "../components/SiteFrame";
import { getData, items } from "../lib/api";
import { MASJID } from "../lib/masjid";

export const metadata = {
  title: { default: "Masjid Ar-Rahman", template: "%s | Masjid Ar-Rahman" },
  description: "Portal informasi profil, layanan, berita dan agenda Masjid Ar-Rahman."
};

export default async function RootLayout({ children }) {
  const [profile, links] = await Promise.all([getData("profil/"), getData("tautan/")]);
  const p = profile.data || {};
  return <html lang="id"><body>
    <SiteFrame header={<Header name={MASJID.nama} />} footer={<footer className="footer"><div className="shell">
      <div className="footer-grid"><div><span className="eyebrow">Portal masjid</span><h2>{MASJID.nama}</h2>
      <p>{MASJID.alamat}</p><p>{[p.telepon, p.email].filter(Boolean).join(" · ") || "Kontak resmi belum tersedia."}</p></div>
      <div><h3>Tautan terkait</h3>{items(links.data).length ? items(links.data).map((l, i) => <p key={l.id || i}><a href={l.url}>{l.nama} ↗</a></p>) : <p>Tautan belum tersedia.</p>}</div></div>
      <div className="footer-bottom"><p>Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework, bukan website resmi Masjid Ar-Rahman.</p>
      <p>Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi CC BY-SA 4.0.</p></div>
    </div></footer>}>{children}</SiteFrame>
  </body></html>;
}

