import Link from "next/link";
import { getData, items, imageUrl } from "../lib/api";
import { MASJID } from "../lib/masjid";
import { Notice, SectionHeading, ContentCard, AgendaList } from "../components/Shared";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [profile, services, news, agenda] = await Promise.all([
    getData("profil/"), getData("layanan/"), getData("berita/"), getData("agenda/?waktu=akan-datang")
  ]);
  const p = profile.data || {};
  const hero = imageUrl(p.gambar_hero);
  const stats = [1, 2, 3].map(n => ({
    label: p[`angka_${n}_label`],
    nilai: p[`angka_${n}_nilai`]
  }));
  return <>
    <section className="hero"><div className="shell hero-inner">
      <div className="hero-copy"><span className="eyebrow light">Portal informasi masjid</span>
        <h1>{MASJID.nama}</h1>
        <p>{p.tagline || "Informasi profil, layanan, berita, dan agenda Masjid Ar-Rahman dalam satu tempat."}</p>
        <p className="hero-address"><strong>Alamat</strong><br />{MASJID.alamat}</p>
        <div className="hero-actions"><Link className="button primary" href="/profil">Kenali masjid <span>↗</span></Link>
        <Link className="button outline" href="/layanan">Jelajahi layanan</Link></div>
      </div>
      <div className="hero-visual">{hero ? <img src={hero} alt={p.nama ? "Foto " + p.nama : "Foto utama masjid"} /> : <div className="arch-art" aria-hidden="true"><div className="arch-inner"><span>✳</span></div></div>}</div>
    </div></section>
    <div className="shell home-content">
      <section className="stats" aria-label="Angka penting">
        {[0,1,2].map(i => <div key={i}><span className="stat-value">{stats[i]?.nilai ?? "—"}</span><span>{stats[i]?.label || "Angka belum tersedia"}</span></div>)}
      </section>
      <section><SectionHeading label="Program masjid" title="Layanan & program masjid" href="/layanan" />
        {items(services.data).length ? <div className="card-grid">{items(services.data).slice(0,3).map((x,i) => <ContentCard key={x.id || i} item={x} type="layanan" />)}</div> : <Notice error={services.error} />}
      </section>
      <section><SectionHeading label="Kabar terbaru" title="Berita masjid" href="/berita" />
        {items(news.data).length ? <div className="card-grid">{items(news.data).slice(0,3).map((x,i) => <ContentCard key={x.id || i} item={x} type="berita" />)}</div> : <Notice error={news.error} />}
      </section>
      <section><SectionHeading label="Kalender kegiatan" title="Agenda mendatang" href="/agenda" />
        {items(agenda.data).length ? <AgendaList entries={items(agenda.data).slice(0,3)} /> : <Notice error={agenda.error} />}
      </section>
    </div>
  </>;
}

