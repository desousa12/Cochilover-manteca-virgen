export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "584120000000";

export const PROMO = {
  brand: "Cochilover",
  product: "Manteca Virgen",
  attributes: ["100% Natural", "No Hidrogenada", "Sin Aditivos"],
  tones: ["Claro", "Dorado"],
  presentations: [
    { id: "500ml", label: "500 ml", price: "$5", image: "/500ml.jpg" },
    { id: "1ltr", label: "1 Litro", price: "$9", image: "/1ltr.jpg" },
    { id: "4ltr", label: "4 Litros", price: "$35", image: "/4ltr.jpg" },
  ],
} as const;