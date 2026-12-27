import { notFound } from "next/navigation";
import Link from "next/link";
import { getData, imageUrl } from "../../../lib/api";
import { Notice, PageHeading } from "../../../components/Shared";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data } = await getData("layanan/" + encodeURIComponent(slug) + "/");
  return { title: data?.nama || "Detail layanan", description: data?.ringkasan || "Informasi layanan organisasi." };
}
export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const result = await getData("layanan/" + encodeURIComponent(slug) + "/");
  if (result.missing) notFound();
  const x = result.data;
  if (!x) return <div className="shell inner"><Notice error /></div>;
  const img = imageUrl(x.gambar);
  return <div className="shell inner narrow"><Link href="/layanan" className="text-link">← Semua layanan</Link>
    <PageHeading eyebrow="Detail layanan" title={x.nama}>{x.ringkasan}</PageHeading>
    {img && <img className="detail-image" src={img} alt="" />}<div className="prose-panel"><p className="preserve">{x.deskripsi || "Deskripsi belum tersedia."}</p></div></div>;
}

