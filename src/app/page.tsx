import { PROMO } from "@/lib/promo";
import { whatsappLink } from "@/lib/whatsapp";
import { PresentationCard } from "@/components/PresentationCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white text-center px-4 py-8">
        <p className="text-xs uppercase tracking-widest text-amber-700 font-bold">{PROMO.brand}</p>
        <h1 className="text-3xl font-bold mt-2">{PROMO.product}</h1>
        <p className="text-sm text-gray-500 mt-2">{PROMO.attributes.join(" · ")}</p>
        <img src="/hero.jpg" alt="Manteca Virgen Cochilover" className="w-full max-w-sm mx-auto mt-4 rounded-xl" />
        <p className="text-xs text-gray-500 mt-3">Disponible en tonos claro y dorado. Consulta disponibilidad al pedir.</p>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="block w-full max-w-sm mx-auto mt-4 py-3 rounded-xl bg-green-500 text-white font-semibold">
          Pedir por WhatsApp
        </a>
      </header>

      <section className="px-4 py-8 max-w-3xl mx-auto">
        <h2 className="text-xl font-bold text-center mb-4">Presentaciones y precios</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {PROMO.presentations.map((p) => (
            <PresentationCard key={p.id} pres={p} />
          ))}
        </div>
      </section>

      <section className="px-4 py-8 max-w-3xl mx-auto">
        <h2 className="text-xl font-bold text-center mb-4">¿Por qué elegir Manteca Virgen Cochilover?</h2>
        <ul className="grid gap-3">
          {PROMO.attributes.map((a) => (
            <li key={a} className="bg-white rounded-xl p-4">
              <strong>{a}</strong>
              <span className="block text-sm text-gray-500">Calidad garantizada.</span>
            </li>
          ))}
        </ul>
        <h3 className="text-lg font-semibold mt-6 mb-2">¿Cómo pedir?</h3>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>Elige la presentación.</li>
          <li>Indica la cantidad.</li>
          <li>Toca &quot;Pedir por WhatsApp&quot;.</li>
          <li>Te confirmamos y coordinamos entrega.</li>
        </ol>
      </section>

      <section className="px-4 py-8 text-center bg-white">
        <h2 className="text-xl font-bold mb-2">¿Listo para pedir?</h2>
        <p className="text-sm text-gray-500 mb-4">Contáctanos y te atendemos al instante.</p>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 rounded-xl bg-green-500 text-white font-semibold">
          Consultar por WhatsApp
        </a>
      </section>

      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="fixed bottom-4 right-4 w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center font-bold shadow-lg z-10">
        WA
      </a>
    </main>
  );
}