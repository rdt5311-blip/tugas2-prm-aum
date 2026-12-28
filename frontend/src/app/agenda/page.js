import { getData, items } from "../../lib/api";
import { PageHeading, Notice, AgendaList, SectionHeading } from "../../components/Shared";
export const metadata = { title: "Agenda", description: "Agenda mendatang dan kegiatan yang telah terlaksana." };
export const dynamic = "force-dynamic";
export default async function Agenda() {
  const [up, past] = await Promise.all([getData("agenda/?waktu=akan-datang"), getData("agenda/?waktu=selesai")]);
  return <div className="shell inner"><PageHeading eyebrow="Kalender masjid" title="Agenda kegiatan masjid" />
    {[["Akan datang", up], ["Sudah terlaksana", past]].map(([title, result]) => <section className="spaced" key={title}>
      <SectionHeading label="Agenda" title={title} />{items(result.data).length ? <AgendaList entries={items(result.data)} /> : <Notice error={result.error} />}</section>)}</div>;
}

