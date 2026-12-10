export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "584120265688";

export type Presentation = {
  id: string;
  label: string;
  shortLabel: string;
  volumeCode: string;
  price: string;
  priceValue: number;
  image: string;
  badge: string;
  yieldText: string;
  idealFor: string;
  useTip: string;
  scale: number;
};

export const PROMO = {
  brand: "Cochilover",
  handle: "@cochilover.caracas",
  instagramUrl: "https://www.instagram.com/cochilover.caracas/",
  city: "Caracas, Venezuela",
  since: "2020",
  rateNote: "Tasa de cambio $ BCV",
  product: "Manteca Virgen",
  subtitle:
    "Manteca de cerdo virgen elaborada sin conservantes ni aditivos químicos, 100% Natural.",
  attributes: [
    {
      title: "100% Natural",
      subtitle: "Origen puro sin mezclas",
      description:
        "Obtenida mediante extracción lenta tradicional que conserva su perfil natural y pureza auténtica.",
      tag: "PURO",
    },
    {
      title: "Sin Aditivos Químicos",
      subtitle: "Cero blanqueadores ni aromas",
      description:
        "Sin antioxidantes sintéticos ni saborizantes artificiales. Solo manteca de cerdo virgen real.",
      tag: "LIMPIO",
    },
    {
      title: "No Hidrogenada",
      subtitle: "Libre de grasas trans",
      description:
        "Mantiene su estructura natural estable al calor sin procesos industriales de hidrogenación.",
      tag: "SALUDABLE",
    },
    {
      title: "Sin Conservantes",
      subtitle: "Estabilidad natural",
      description:
        "Envasada en frío con sellado hermético para preservar frescura, textura cremosa y rendimiento.",
      tag: "FRESCO",
    },
  ],
  culinaryHighlights: [
    {
      metric: "~205°C",
      label: "Alto punto de humo",
      detail: "Ideal para sellar, saltear y freír crujiente sin degradarse ni humear en exceso.",
    },
    {
      metric: "2 Estados",
      label: "Blanca cremosa → Oro líquido",
      detail: "Textura firme en frío que se funde en un aceite dorado limpio y ligero al tocar la sartén.",
    },
    {
      metric: "0% Trans",
      label: "Alternativa noble",
      detail: "Reemplaza aceites vegetales refinados de semillas en tu cocina diaria o repostería.",
    },
  ],
  presentations: [
    {
      id: "500ml",
      label: "500 ml",
      shortLabel: "500 ml",
      volumeCode: "500 ML",
      price: "$5",
      priceValue: 5,
      image: "/images/manteca-500.jpeg",
      badge: "Para empezar",
      yieldText: "Rinde aprox. 30–40 preparaciones",
      idealFor: "Cocina diaria & pruebas",
      useTip: "Perfecto para huevos, arepas asadas, sofritos y salteados de todos los días.",
      scale: 0.88,
    },
    {
      id: "1ltr",
      label: "1 Litro",
      shortLabel: "1 L",
      volumeCode: "1000 ML",
      price: "$9",
      priceValue: 9,
      image: "/images/manteca-1.jpg",
      badge: "Más elegido",
      yieldText: "Rinde aprox. 70–85 preparaciones",
      idealFor: "Hogar frecuente & horneado",
      useTip: "El favorito para frituras doradas, masas quebradas, hallacas, panes y cocina familiar.",
      scale: 0.96,
    },
    {
      id: "4ltr",
      label: "4 Litros",
      shortLabel: "4 L",
      volumeCode: "4000 ML",
      price: "$35",
      priceValue: 35,
      image: "/images/manteca-4.jpg",
      badge: "Formato ahorro",
      yieldText: "Rinde 280+ preparaciones",
      idealFor: "Parrillas, emprendimientos & cocina pro",
      useTip: "Máximo rendimiento para restaurantes, food trucks, eventos y hogares de alto consumo.",
      scale: 1.05,
    },
  ] satisfies Presentation[],
} as const;

export const SLIDES = PROMO.presentations;
