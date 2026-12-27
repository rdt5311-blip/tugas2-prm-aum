"use client";
import { useState } from "react";
export default function ContactForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setErrors({}); setStatus(""); setBusy(true);
    try {
      const base = process.env.NEXT_PUBLIC_API_URL;
      if (!base) throw new Error("API belum dikonfigurasi.");
      const response = await fetch(base.replace(/\/$/, "") + "/pesan/", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data)
      });
      if (response.status === 400) { setErrors(await response.json()); setStatus("Periksa kembali isian formulir."); return; }
      if (!response.ok) throw new Error("Pesan belum terkirim. Silakan coba kembali.");
      form.reset(); setStatus("Pesan berhasil dikirim.");
    } catch (err) { setStatus(err.message || "API tidak dapat diakses."); }
    finally { setBusy(false); }
  }
  return <form className="stack-form" onSubmit={submit}>
    {[["nama","Nama","text"],["email","Email","email"],["subjek","Subjek","text"],["pesan","Pesan","textarea"]].map(([name,label,type]) => <div key={name}>
      <label htmlFor={name}>{label}</label>{type === "textarea" ? <textarea id={name} name={name} rows={5} required /> :
      <input id={name} name={name} type={type} required />}
      {errors[name] && <small className="field-error">{[].concat(errors[name]).join(" ")}</small>}</div>)}
    <button className="button primary" disabled={busy}>{busy ? "Mengirim…" : "Kirim pesan"}</button>
    {status && <p role="status">{status}</p>}
  </form>;
}

