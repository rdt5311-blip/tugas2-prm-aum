import { notFound } from "next/navigation";
import Link from "next/link";
import { getData, items, imageUrl, dateLabel } from "../../../lib/api";
import { Notice, PageHeading, SectionHeading, ContentCard } from "../../../components/Shared";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data } = await getData("berita/" + encodeURIComponent(slug) + "/");
  return { title: data?.judul || "Detail berita", description: data?.ringkasan || "Berita organisasi." };
}
export default async function NewsDetail({ params }) {
  const { slug } = await params;
  const [result, news] = await Promise.all([getData("berita/" + encodeURIComponent(slug) + "/"), getData("berita/")]);
  if (result.missing) notFound();
  const x = result.data;
  if (!x) return <div className="shell inner"><Notice error /></div>;
  const img = imageUrl(x.gambar_sampul);
  const related = items(news.data).filter(n => n.slug !== slug).slice(0,3);
  return <div className="shell inner"><article className="narrow"><Link href="/berita" className="text-link">← Semua berita</Link>
    <PageHeading eyebrow={dateLabel(x.tanggal_terbit)} title={x.judul}>{x.ringkasan}</PageHeading>
    {img && <img className="detail-image" src={img} alt="" />}<div className="prose-panel preserve">{x.isi}</div></article>
    {related.length > 0 && <section className="spaced"><SectionHeading label="Baca juga" title="Berita lainnya" />
      <div className="card-grid">{related.map((n,i) => <ContentCard key={n.id || i} item={n} type="berita" />)}</div></section>}</div>;
}

