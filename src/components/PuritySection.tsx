import { motion } from "motion/react";
import {
  BadgeCheck,
  Flame,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PROMO } from "@/lib/promo";

const attributeIcons = [Leaf, Sparkles, ShieldCheck, BadgeCheck];

export function PuritySection() {
  return (
    <section
      id="pureza"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-5 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-9 max-w-2xl"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#e4aa3c]">
          Origen y proceso · 01
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#f5efe6] sm:text-5xl">
          Pureza <span className="italic font-normal text-[#e4aa3c]">100%</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a19b91] sm:text-base">
          Una grasa de cocina de origen simple, trabajada con paciencia y sin
          ingredientes que no hacen falta.
        </p>
      </motion.div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PROMO.attributes.map((attribute, index) => {
          const Icon = attributeIcons[index];

          return (
            <motion.article
              key={attribute.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#141619] p-5 transition-colors duration-300 hover:border-[#e4aa3c]/30"
            >
              <span className="absolute right-4 top-4 font-mono text-[9px] tracking-[0.16em] text-white/30">
                {attribute.tag}
              </span>
              <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-2xl border border-[#e4aa3c]/15 bg-[#e4aa3c]/10 text-[#e4aa3c] transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#f5efe6]">
                {attribute.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#e4aa3c]">
                {attribute.subtitle}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#a19b91]">
                {attribute.description}
              </p>
            </motion.article>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.12 }}
        className="mt-8 grid gap-3 rounded-3xl border border-white/10 bg-[#111315] p-5 sm:grid-cols-[1fr_2fr] sm:items-center sm:p-6"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#d4262b]/15 text-[#ff6b6f]">
            <Flame className="h-4 w-4" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a19b91]">
              En la cocina
            </p>
            <h3 className="font-display mt-1 text-lg font-semibold text-[#f5efe6]">
              Hecha para el calor
            </h3>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {PROMO.culinaryHighlights.map((highlight) => (
            <div key={highlight.label} className="border-l border-white/10 pl-4">
              <p className="font-display text-xl font-semibold text-[#e4aa3c]">
                {highlight.metric}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#f5efe6]">
                {highlight.label}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#a19b91]">
                {highlight.detail}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
