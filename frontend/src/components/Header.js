"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [["/", "Beranda"], ["/profil", "Profil"], ["/layanan", "Layanan"], ["/berita", "Berita"], ["/agenda", "Agenda"], ["/kontak", "Kontak"], ["/kelola", "Pengurus"]];

export default function Header({ name }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="shell header-inner">
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark"><img src="/muhammadiyah.svg" alt="" /></span>
        <span><strong>{name || "Portal PRM / AUM"}</strong><small>Informasi organisasi</small></span>
      </Link>
      <button className="menu-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? "nav open" : "nav"} aria-label="Navigasi utama">
        {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}
          className={(href === "/" ? pathname === "/" : pathname.startsWith(href)) ? "active" : ""}>{label}</Link>)}
      </nav>
    </div>
  </header>;
}

