"use client";
import { usePathname } from "next/navigation";

export default function SiteFrame({ header, footer, children }) {
  const path = usePathname();
  if (path === "/kelola" || path.startsWith("/kelola/")) return children;
  return <>{header}<main>{children}</main>{footer}</>;
}

