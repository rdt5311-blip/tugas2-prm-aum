import Link from "next/link";
import { getData, items } from "../../lib/api";
import { PageHeading, Notice, ContentCard } from "../../components/Shared";
export const metadata = { title: "Berita Masjid", description: "Berita terbaru dan pencarian kabar masjid." };
export const dynamic = "force-dynamic";
export default async function News({ searchParams }) {
  const query = await searchParams;
  const q = typeof query.q === "string" ? query.q : "";
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const params = new URLSearchParams({ page: String(page), search: q });
  const result = await getData("berita/?" + params);
  const list = items(result.data);
  const href = n => "/berita?" + new URLSearchParams({ page: String(n), ...(q ? { q } : {}) });
  return <div className="shell inner"><PageHeading eyebrow="Kabar terbaru" title="Berita masjid" />
    <form className="search-form" action="/berita"><label className="sr-only" htmlFor="q">Cari berita</label>
      <input id="q" name="q" defaultValue={q} placeholder="Cari judul atau isi berita" /><button className="button primary">Cari</button></form>
    {list.length ? <div className="card-grid">{list.map((x,i) => <ContentCard key={x.id || i} item={x} type="berita" />)}</div> : <Notice error={result.error} />}
    <nav className="pagination" aria-label="Halaman berita">
      {page > 1 && <Link href={href(page-1)}>← Sebelumnya</Link>}<span>Halaman {page}</span>
      {result.data?.next && <Link href={href(page+1)}>Berikutnya →</Link>}
    </nav></div>;
}

