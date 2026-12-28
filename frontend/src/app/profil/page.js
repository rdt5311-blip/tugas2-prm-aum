import { getData, items, imageUrl } from "../../lib/api";
import { MASJID } from "../../lib/masjid";
import { PageHeading, Notice, SectionHeading } from "../../components/Shared";
export const metadata = { title: "Profil Masjid", description: "Profil, sejarah, visi, misi dan pengurus masjid." };
export const dynamic = "force-dynamic";
export default async function Profile() {
  const [profile, board] = await Promise.all([getData("profil/"), getData("pengurus/")]);
  const p = profile.data;
  const missions = Array.isArray(p?.misi) ? p.misi : (p?.misi || "").split("\n").filter(Boolean);
  return <div className="shell inner"><PageHeading eyebrow="Tentang masjid" title="Profil masjid" />
    {p ? <><div className="prose-panel"><h2>{MASJID.nama}</h2><p>{MASJID.alamat}</p><p>{p.tentang || "Tentang belum tersedia."}</p>
      <h2>Sejarah</h2><p>{p.sejarah || "Sejarah belum tersedia."}</p>
      <h2>Visi</h2><p>{p.visi || "Visi belum tersedia."}</p><h2>Misi</h2>
      {missions.length ? <ol>{missions.map((m,i) => <li key={i}>{m}</li>)}</ol> : <p>Misi belum tersedia.</p>}</div></> :
      <div className="prose-panel"><h2>{MASJID.nama}</h2><p>{MASJID.alamat}</p><Notice>Sejarah, visi, dan misi belum tersedia.</Notice></div>}
    <section className="spaced"><SectionHeading label="Struktur kepengurusan" title="Pengurus masjid" />
      {items(board.data).length ? <div className="card-grid">{items(board.data).map((b,i) => <article className="card" key={b.id || i}>
        {imageUrl(b.foto) ? <img className="card-image" src={imageUrl(b.foto)} alt={b.nama || ""} /> : <div className="card-art">✳</div>}
        <div className="card-body"><h3>{b.nama}</h3><p>{b.jabatan}</p><span className="card-meta">{b.periode}</span></div></article>)}</div> : <Notice error={board.error} />}
    </section></div>;
}

