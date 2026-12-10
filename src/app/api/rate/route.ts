import { fetchBcvRaw } from "@/lib/bcv";

export async function GET() {
  const raw = await fetchBcvRaw();
  const rate = Number(raw?.promedio);
  if (!raw || !Number.isFinite(rate) || rate <= 0) {
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
  return Response.json({ rate, date: raw.fechaActualizacion ?? null });
}