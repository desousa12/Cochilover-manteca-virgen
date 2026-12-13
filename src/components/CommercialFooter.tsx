"use client";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, BadgeDollarSign, MapPin } from "lucide-react";
import { PROMO } from "@/lib/promo";
import { InstagramIcon } from "@/components/Icons";

type CommercialFooterProps = {
  rate: number | null;
  rateDate: string | null;
};

function formatBs(usd: number, rate: number): string {
  return new Intl.NumberFormat("es-VE", {
    style: "currency",
    currency: "VES",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(usd * rate);
}

function formatRateDate(date: string): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat("es-VE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function CommercialFooter({ rate, rateDate }: CommercialFooterProps) {
  return (
    <footer id="caracas" className="relative mx-auto max-w-6xl px-5 pt-10 pb-32 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 gap-4 rounded-3xl border border-white/10 bg-[#141619] p-6 sm:p-8 md:grid-cols-3"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#e4aa3c]/10 text-[#e4aa3c]">
            <BadgeDollarSign className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-[#f5efe6]">
              Tasa BCV
            </h3>
            <AnimatePresence mode="wait" initial={false}>
              {rate !== null ? (
                <motion.div
                  key={`rate-${rate}`}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="mt-1 font-mono text-sm font-semibold text-[#e4aa3c]">
                    1 USD = {formatBs(1, rate)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#a19b91]">
                    Referencia oficial
                    {rateDate ? ` · Actualizada ${formatRateDate(rateDate)}` : ""}
                  </p>
                </motion.div>
              ) : (
                <motion.p
                  key="rate-unavailable"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="mt-1 text-xs leading-relaxed text-[#a19b91]"
                >
                  La tasa no está disponible ahora; mostramos los precios solo
                  en USD. Confirma el equivalente al coordinar.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#d4262b]/15 text-[#ff6b6f]">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-[#f5efe6]">
              {PROMO.city}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#a19b91]">
              Producción artesanal desde {PROMO.since}. Coordina tu entrega o
              retiro directamente vía WhatsApp.
            </p>
          </div>
        </div>

        <a
          href={PROMO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0e1012] p-4 transition hover:border-[#e4aa3c]/40"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-[#e4aa3c]">
              <InstagramIcon className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#a19b91]">
                Comunidad
              </span>
              <span className="font-display text-base font-semibold text-[#f5efe6]">
                {PROMO.handle}
              </span>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-[#a19b91] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e4aa3c]" />
        </a>
      </motion.div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#a19b91] sm:flex-row">
        <div className="flex items-center gap-2.5">
          <img
            src="/images/cochilover-logo.jpg"
            alt={PROMO.brand}
            className="h-6 w-6 rounded-full object-cover"
          />
          <span>
            © 2026 {PROMO.brand} · Manteca de Cerdo Virgen
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#a19b91]">
          100% Natural · No Hidrogenada · Sin Aditivos
        </span>
      </div>
    </footer>
  );
}
