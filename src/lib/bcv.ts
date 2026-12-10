import { cacheLife } from "next/cache";

type RawBcv = { promedio?: unknown; fechaActualizacion?: unknown };

export async function fetchBcvRaw(): Promise<RawBcv | null> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch("https://ve.dolarapi.com/v1/dolares/oficial");
    if (!res.ok) return null;
    return (await res.json()) as RawBcv;
  } catch {
    return null;
  }
}