import { WHATSAPP_NUMBER } from "./promo";

export type OrderItem = { label: string; price: string; qty: number };

export function parsePrice(p: string): number {
  return Number(p.replace(/[^0-9.]/g, "")) || 0;
}

export function whatsappLink(items?: OrderItem[]) {
  if (!items || items.length === 0) {
    const msg =
      "Hola Cochilover, me interesa la Manteca de Cerdo Virgen 100% Natural. ¿Podrían darme información de disponibilidad y entrega?";
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  }
  let msg = "Hola Cochilover, quiero hacer un pedido de Manteca Virgen:";
  let total = 0;
  items.forEach((it) => {
    const price = parsePrice(it.price);
    total += price * it.qty;
    msg += "\n- " + it.label + " x" + it.qty + " (" + it.price + " c/u)";
  });
  msg += "\nTotal referencial: $" + total + " (Tasa BCV).";
  msg += "\n¿Me confirman disponibilidad y entrega en Caracas?";
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
}
