import { motion } from "motion/react";
import { Check, Minus, Plus, CookingPot } from "lucide-react";
import { PROMO } from "@/lib/promo";

type Props = {
  selectedIdx: number;
  onSelectSize: (idx: number) => void;
  order: Record<string, number>;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
};

const steps = [
  {
    number: "01",
    title: "Empieza con poco",
    description: "Añade una cucharadita y deja que se funda antes de cocinar.",
  },
  {
    number: "02",
    title: "Calienta gradual",
    description: "Fuego medio y sartén caliente: la manteca se vuelve oro líquido.",
  },
  {
    number: "03",
    title: "Guarda bien cerrada",
    description: "Conserva el envase tapado y protegido de la humedad.",
  },
];

export function UsageGuideSection({
  selectedIdx,
  onSelectSize,
  order,
  onAdd,
  onRemove,
}: Props) {
  return (
    <section
      id="usos"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-5 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-9 grid gap-5 md:grid-cols-[1fr_auto] md:items-end"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#e4aa3c]">
            Una guía práctica · 02
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#f5efe6] sm:text-5xl">
            Guía de <span className="italic font-normal text-[#e4aa3c]">uso</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a19b91] sm:text-base">
            Un ingrediente versátil para cocinar a tu manera. Elige el formato
            que mejor acompaña tu ritmo.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#a19b91]">
          <CookingPot className="h-4 w-4 text-[#e4aa3c]" />
          <span>De lo cotidiano a la cocina profesional</span>
        </div>
      </motion.div>

      <div className="grid gap-3 md:grid-cols-3">
        {PROMO.presentations.map((presentation, index) => {
          const qty = order[presentation.id] || 0;
          const isSelected = selectedIdx === index;

          return (
            <motion.article
              key={presentation.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className={`rounded-3xl border bg-[#141619] p-5 transition-colors duration-300 ${
                isSelected
                  ? "border-[#e4aa3c]/45 shadow-[0_12px_35px_rgba(228,170,60,0.06)]"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a19b91]">
                    {presentation.badge}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-semibold text-[#f5efe6]">
                    {presentation.label}
                  </h3>
                </div>
                <span className="font-display text-xl font-semibold text-[#e4aa3c]">
                  {presentation.price}
                </span>
              </div>

              <p className="mt-4 min-h-[3rem] text-sm leading-relaxed text-[#a19b91]">
                {presentation.useTip}
              </p>
              <p className="mt-2 border-t border-white/10 pt-3 font-mono text-[10px] text-[#a19b91]">
                {presentation.yieldText}
              </p>

              <div className="mt-5 flex items-center gap-2">
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectSize(index)}
                  className={`flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#e4aa3c]/30 bg-[#e4aa3c]/10 text-[#e4aa3c]"
                      : "border-white/10 bg-white/[0.03] text-[#a19b91] hover:border-white/20 hover:text-[#f5efe6]"
                  }`}
                >
                  {isSelected && <Check className="h-3.5 w-3.5" />}
                  {isSelected ? "Medida elegida" : "Elegir medida"}
                </button>
                {qty === 0 ? (
                  <button
                    type="button"
                    onClick={() => onAdd(presentation.id)}
                    aria-label={`Agregar ${presentation.label} al pedido`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e4aa3c] text-[#0c0d0f] transition hover:bg-[#f0ba50] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                ) : (
                  <div className="flex h-10 shrink-0 items-center gap-2 rounded-xl border border-[#e4aa3c]/25 bg-[#e4aa3c]/10 px-1.5">
                    <button
                      type="button"
                      onClick={() => onRemove(presentation.id)}
                      aria-label={`Restar ${presentation.label}`}
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-[#f5efe6] transition hover:bg-white/10 cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-4 text-center font-mono text-xs font-semibold text-[#f5efe6]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdd(presentation.id)}
                      aria-label={`Sumar ${presentation.label}`}
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-[#e4aa3c] transition hover:bg-white/10 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            className="flex gap-3 border-t border-white/10 pt-4"
          >
            <span className="font-mono text-[10px] text-[#e4aa3c]">
              {step.number}
            </span>
            <div>
              <h3 className="text-xs font-semibold text-[#f5efe6]">
                {step.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#a19b91]">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
