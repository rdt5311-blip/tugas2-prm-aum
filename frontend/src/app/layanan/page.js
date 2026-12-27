import { getData, items } from "../../lib/api";
import { PageHeading, Notice, ContentCard } from "../../components/Shared";
export const metadata = { title: "Layanan", description: "Daftar layanan dan program organisasi." };
export const dynamic = "force-dynamic";
export default async function Services() {
  const result = await getData("layanan/");
  return <div className="shell inner"><PageHeading eyebrow="Program organisasi" title="Layanan & program" />
    {items(result.data).length ? <div className="card-grid">{items(result.data).map((x,i) => <ContentCard key={x.id || i} item={x} type="layanan" />)}</div> : <Notice error={result.error} />}</div>;
}

