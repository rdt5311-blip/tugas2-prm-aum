"use client";
import Link from "next/link";
import { useState } from "react";
import { MASJID } from "../lib/masjid";

const sections = [
  ["ringkasan", "Ringkasan", "▦"],
  ["berita", "Kelola berita", "▤"],
  ["pesan", "Pesan masuk", "✉"]
];

export default function AdminDashboard() {
  const [section, setSection] = useState("ringkasan");
  const [news, setNews] = useState([]);
  const [messages] = useState([]);
  const [editor, setEditor] = useState(null);
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const [file, setFile] = useState("");
  function changeSection(next) {
    setSection(next); setEditor(null); setNotice(""); setQuery(""); setMenu(false);
  }
  function openEditor(item = null) {
    setSection("berita"); setNotice(""); setFile("");
    setEditor(item ? { ...item } : { id: null, judul: "", ringkasan: "", isi: "", status_terbit: "draf", tanggal_terbit: new Date().toISOString().slice(0, 10) });
  }
  function save(event) {
    event.preventDefault();
    const entry = { ...editor, id: editor.id || crypto.randomUUID() };
    setNews(prev => editor.id ? prev.map(n => n.id === editor.id ? entry : n) : [entry, ...prev]);
    setEditor(null); setNotice("Berita disimpan dalam pratinjau sesi ini.");
  }
  function selectImage(event) {
    const selected = event.target.files?.[0];
    if (!selected) return;
    const reader = new FileReader();
    reader.onload = () => {
      setEditor(current => current ? { ...current, gambar_sampul: reader.result } : current);
      setFile(selected.name);
    };
    reader.readAsDataURL(selected);
  }
  function deleteNews(id) {
    if (!window.confirm("Hapus berita dari pratinjau?")) return;
    setNews(previous => previous.filter(item => item.id !== id));
    setNotice("Berita dihapus dari pratinjau.");
  }
  const filtered = news.filter(n => n.judul.toLowerCase().includes(query.toLowerCase()));
  const stats = [
    ["Total berita", news.length, "▤", "Berita dalam pratinjau"],
    ["Berita terbit", news.filter(n => n.status_terbit === "terbit").length, "✓", "Status terbit"],
    ["Pesan masuk", messages.length, "✉", "Pesan dari masyarakat"]
  ];
  return <div className="admin-app">
    <aside className={menu ? "admin-sidebar shown" : "admin-sidebar"}>
      <div className="admin-brand"><img src="/muhammadiyah.svg" alt="" /><div><strong>{MASJID.nama}</strong><small>Ruang pengurus</small></div></div>
      <div className="admin-nav-label">Menu utama</div>
      <nav aria-label="Menu pengurus">{sections.map(([key, label, icon]) =>
        <button key={key} className={section === key ? "admin-nav-item selected" : "admin-nav-item"} onClick={() => changeSection(key)}>
          <span aria-hidden="true">{icon}</span>{label}
        </button>)}</nav>
      <div className="admin-side-bottom"><Link href="/">← Kembali ke website</Link></div>
    </aside>
    <div className="admin-workspace">
      <header className="admin-topbar">
        <button className="admin-mobile-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu}>Menu</button>
        <div className="admin-breadcrumb">Dashboard <span>/</span> {sections.find(s => s[0] === section)?.[1]}</div>
        <div className="admin-user"><span className="admin-avatar">P</span><div><strong>Pengurus</strong><small>Pratinjau</small></div></div>
      </header>
      <main className="admin-content">
        <div className="admin-intro"><div><span className="admin-kicker">Ruang pengurus</span>
          <h1>{editor ? (editor.id ? "Ubah berita" : "Tambah berita") : sections.find(s => s[0] === section)?.[1]}</h1>
          <p>{section === "ringkasan" ? "Pantau aktivitas dan kelola konten website dari sini." :
            section === "berita" ? "Kelola berita masjid dan status publikasinya." : "Lihat pesan yang dikirim masyarakat."}</p></div>
          {!editor && section !== "pesan" && <button className="admin-action" onClick={() => openEditor()}>＋ Tambah berita</button>}
        </div>
        <div className="admin-preview-note">Mode pratinjau · Perubahan tersimpan sementara di halaman ini.</div>
        {notice && <p className="admin-feedback" role="status">{notice}</p>}
        {section === "ringkasan" && <>
          <div className="admin-stats">{stats.map(([label, value, icon, hint]) => <article className="admin-stat" key={label}>
            <div className="admin-stat-top"><span>{label}</span><b aria-hidden="true">{icon}</b></div>
            <strong>{value}</strong><small>{hint}</small>
          </article>)}</div>
          <section className="admin-panel"><div className="admin-panel-head"><div><h2>Berita terbaru</h2><p>Daftar berita yang sedang dikelola.</p></div>
            <button className="admin-link-button" onClick={() => changeSection("berita")}>Lihat semua →</button></div>
            <NewsTable news={news.slice(0, 5)} onEdit={openEditor} /></section>
          <section className="admin-panel"><div className="admin-panel-head"><div><h2>Pesan masuk</h2><p>Pesan terbaru dari formulir kontak.</p></div>
            <button className="admin-link-button" onClick={() => changeSection("pesan")}>Buka pesan →</button></div>
            <div className="admin-empty compact"><span>✉</span><p>Belum ada pesan masuk.</p></div></section>
        </>}
        {section === "berita" && (editor ? <section className="admin-panel admin-editor">
          <form onSubmit={save} className="stack-form">
            <div><label htmlFor="judul">Judul berita</label><input id="judul" required value={editor.judul} onChange={e => setEditor({ ...editor, judul: e.target.value })} placeholder="Masukkan judul berita" /></div>
            <div><label htmlFor="ringkasan">Ringkasan</label><textarea id="ringkasan" rows={3} value={editor.ringkasan} onChange={e => setEditor({ ...editor, ringkasan: e.target.value })} /></div>
            <div><label htmlFor="isi">Isi berita</label><textarea id="isi" rows={8} required value={editor.isi} onChange={e => setEditor({ ...editor, isi: e.target.value })} /></div>
            <div><label htmlFor="gambar">Gambar sampul</label><input id="gambar" type="file" accept="image/*" onChange={selectImage} />
              {editor.gambar_sampul && <img className="admin-image-preview" src={editor.gambar_sampul} alt="Pratinjau sampul" />}
              {file && <small>{file} dipilih untuk pratinjau.</small>}</div>
            <div><label htmlFor="tanggal">Tanggal terbit</label><input id="tanggal" type="date" required value={editor.tanggal_terbit} onChange={e => setEditor({ ...editor, tanggal_terbit: e.target.value })} /></div>
            <div><label htmlFor="status">Status</label><select id="status" value={editor.status_terbit} onChange={e => setEditor({ ...editor, status_terbit: e.target.value })}>
              <option value="draf">Draf</option><option value="terbit">Terbit</option></select></div>
            <div className="admin-form-actions"><button className="admin-action">Simpan pratinjau</button>
              <button type="button" className="admin-secondary" onClick={() => setEditor(null)}>Batal</button></div>
          </form></section> : <section className="admin-panel">
            <div className="admin-panel-head"><div><h2>Daftar berita</h2><p>Berita draf dan terbit.</p></div>
              <input className="admin-search" aria-label="Cari berita" placeholder="Cari berita…" value={query} onChange={e => setQuery(e.target.value)} /></div>
            <NewsTable news={filtered} onEdit={openEditor} onDelete={deleteNews} />
          </section>)}
        {section === "pesan" && <section className="admin-panel"><div className="admin-panel-head"><div><h2>Daftar pesan</h2><p>Pesan dari formulir kontak website.</p></div></div>
          <div className="admin-empty"><span>✉</span><strong>Belum ada pesan</strong><p>Pesan akan muncul setelah API dihubungkan.</p></div></section>}
      </main>
    </div>
  </div>;
}

function NewsTable({ news, onEdit, onDelete }) {
  return <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Judul berita</th><th>Status</th><th>Tanggal</th><th>Aksi</th></tr></thead>
    <tbody>{news.length ? news.map(n => <tr key={n.id}><td>{n.judul}</td><td><span className="admin-badge">{n.status_terbit}</span></td>
      <td>{n.tanggal_terbit}</td><td><button className="admin-link-button" onClick={() => onEdit(n)}>Ubah</button>
        {onDelete && <button className="admin-link-button" onClick={() => onDelete(n.id)}>Hapus</button>}</td></tr>) :
      <tr><td colSpan={4}><div className="admin-empty"><span>▤</span><strong>Belum ada berita</strong><p>Tambahkan berita untuk mencoba formulir pengelolaan.</p></div></td></tr>}</tbody>
  </table></div>;
}

