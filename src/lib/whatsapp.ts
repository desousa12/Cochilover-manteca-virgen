import { WHATSAPP_NUMBER } from "./promo";

export function whatsappLink(pres?: { label: string; price: string } | null, qty?: number) {
  let msg = "Hola, me interesa la Manteca Virgen Cochilover.";
  if (pres) {
    msg = "Hola, quiero pedir Manteca Virgen Cochilover.";
    msg += " Presentación: " + pres.label + " (" + pres.price + ").";
    if (qty && qty > 1) msg += " Cantidad: " + qty + ".";
    msg += " ¿Disponibilidad y entrega?";
  } else {
    msg += " ¿Podrían darme información?";
  }
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
}