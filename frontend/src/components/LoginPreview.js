"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MASJID } from "../lib/masjid";

export default function LoginPreview() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setNotice("");

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

      const response = await fetch(`${apiUrl}/auth/token/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.detail || "Nama pengguna atau kata sandi salah."
        );
      }

      localStorage.setItem("access_token", data.access);
      localStorage.setItem("refresh_token", data.refresh);

      router.push("/kelola");
    } catch (error) {
      setNotice(error.message || "Login gagal. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-brand">
          <img src="/muhammadiyah.svg" alt="" />
          <span>{MASJID.nama}</span>
        </div>

        <span className="eyebrow">Ruang pengurus</span>

        <h1>Masuk pengurus</h1>

        <p>Halaman masuk untuk pengelolaan website masjid.</p>

        <form
          className="stack-form login-form"
          onSubmit={handleSubmit}
        >
          <div>
            <label htmlFor="username">Nama pengguna</label>

            <input
              id="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
              placeholder="Masukkan nama pengguna"
            />
          </div>

          <div>
            <label htmlFor="password">Kata sandi</label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
              placeholder="Masukkan kata sandi"
            />
          </div>

          <button
            className="admin-login-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Memproses..." : "Masuk"}
          </button>

          {notice && (
            <p className="login-notice" role="alert">
              {notice}
            </p>
          )}
        </form>

        <div className="login-links">
          <Link href="/">← Kembali ke website</Link>
          <Link href="/kelola">Dashboard →</Link>
        </div>
      </div>
    </div>
  );
}