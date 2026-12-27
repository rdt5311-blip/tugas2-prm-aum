export async function getData(path) {
  const base = process.env.API_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL;
  if (!base) return { error: true };
  try {
    const response = await fetch(base.replace(/\/$/, "") + "/" + path, {
      cache: "no-store", signal: AbortSignal.timeout(5000)
    });
    if (response.status === 404) return { missing: true };
    if (!response.ok) return { error: true };
    return { data: await response.json() };
  } catch {
    return { error: true };
  }
}

export function items(data) {
  return Array.isArray(data) ? data : data?.results || [];
}

export function imageUrl(value) {
  if (typeof value !== "string" || !value) return null;
  if (/^https?:\/\//.test(value)) return value;
  const base = process.env.NEXT_PUBLIC_API_URL;
  if (!base) return null;
  try { return new URL(value, new URL(base).origin).href; } catch { return null; }
}

export function dateLabel(value) {
  if (!value) return "Tanggal belum tersedia";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Tanggal belum tersedia" :
    new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(date);
}

