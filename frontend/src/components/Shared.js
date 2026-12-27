import Link from "next/link";
import { dateLabel, imageUrl } from "../lib/api";

export function Notice({ error, children }) {
  return <div className="notice" role={error ? "status" : undefined}>
    {children || (error ? "Data belum dapat dimuat. Silakan coba kembali." : "Data belum tersedia.")}
  </div>;
}

export function PageHeading({ eyebrow, title, children }) {
  return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{children && <p>{children}</p>}</div>;
}

export function SectionHeading({ label, title, href, link }) {
  return <div className="section-heading"><div><span className="eyebrow">{label}</span><h2>{title}</h2></div>
    {href && <Link className="text-link" href={href}>{link || "Lihat semua"} <span aria-hidden="true">↗</span></Link>}</div>;
}

export function ContentCard({ item, type }) {
  const title = item.judul || item.nama;
  const href = "/" + type + "/" + encodeURIComponent(item.slug || "");
  const img = imageUrl(item.gambar_sampul || item.gambar || item.foto);
  return <article className="card">
    {img ? <img className="card-image" src={img} alt="" /> : <div className="card-art" aria-hidden="true"><span>✳</span></div>}
    <div className="card-body">
      {type === "berita" && <span className="card-meta">{dateLabel(item.tanggal_terbit)}</span>}
      <h3>{item.slug ? <Link href={href}>{title}</Link> : title}</h3>
      <p>{item.ringkasan || "Ringkasan belum tersedia."}</p>
      {item.slug && <Link href={href} className="text-link">Selengkapnya ↗</Link>}
    </div>
  </article>;
}

export function AgendaList({ entries }) {
  return <div className="agenda-list">{entries.map((entry, index) => <article className="agenda-item" key={entry.id || index}>
    <div className="agenda-icon" aria-hidden="true">▦</div>
    <div><span className="card-meta">{dateLabel(entry.waktu_mulai)}</span><h3>{entry.nama_kegiatan || entry.nama}</h3>
      <p>{entry.tempat || "Tempat belum tersedia"}</p>{entry.keterangan && <p>{entry.keterangan}</p>}</div>
  </article>)}</div>;
}

