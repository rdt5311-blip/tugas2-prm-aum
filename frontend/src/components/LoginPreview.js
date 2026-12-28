"use client";
import Link from "next/link";
import { useState } from "react";
import { MASJID } from "../lib/masjid";

export default function LoginPreview() {
  const [notice, setNotice] = useState(false);
  return <div className="login-screen">
    <div className="login-card">
      <div className="login-brand"><img src="/muhammadiyah.svg" alt="" /><span>{MASJID.nama}</span></div>
      <span className="eyebrow">Ruang pengurus</span>
      <h1>Masuk pengurus</h1>
      <p>Halaman masuk untuk pengelolaan website masjid.</p>
      <form className="stack-form login-form" onSubmit={event => { event.preventDefault(); setNotice(true); }}>
        <div><label htmlFor="username">Nama pengguna</label><input id="username" autoComplete="username" required placeholder="Masukkan nama pengguna" /></div>
        <div><label htmlFor="password">Kata sandi</label><input id="password" type="password" autoComplete="current-password" required placeholder="Masukkan kata sandi" /></div>
        <button className="admin-login-button" type="submit">Masuk</button>
        {notice && <p className="login-notice" role="status">Formulir ini masih pratinjau dan belum memproses akun.</p>}
      </form>
      <div className="login-links"><Link href="/">← Kembali ke website</Link><Link href="/kelola">Pratinjau dashboard →</Link></div>
    </div>
  </div>;
}

