"use client";
import { useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";

type Pres = { id: string; label: string; price: string; image: string };

export function PresentationCard({ pres }: { pres: Pres }) {
  const [qty, setQty] = useState(1);
  return (
    <article className="rounded-2xl bg-white shadow-sm overflow-hidden">
      <img src={pres.image} alt={pres.label} className="w-full h-44 object-contain bg-gray-100" />
      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold">{pres.label}</h3>
        <p className="text-2xl font-bold text-amber-700 my-2">{pres.price}</p>
        <label className="block text-sm mb-3">
          Cantidad{" "}
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value) || 1)}
            className="w-16 ml-2 border rounded px-2 py-1"
          />
        </label>
        <a
          href={whatsappLink(pres, qty)}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-3 rounded-xl bg-green-500 text-white font-semibold"
        >
          Pedir por WhatsApp
        </a>
      </div>
    </article>
  );
}