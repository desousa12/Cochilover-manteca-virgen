"use client";
import { AnimatePresence, motion } from "motion/react";
import { ChevronUp, MessageCircle, Minus, Plus, Trash2 } from "lucide-react";
import { PROMO } from "@/lib/promo";
import { parsePrice, whatsappLink, type OrderItem } from "@/lib/whatsapp";

function formatBs(usd: number, rate: number | null): string | null {
  if (rate === null) return null;
  return new Intl.NumberFormat("es-VE", {
    style: "currency",
    currency: "VES",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(usd * rate);
}

type OrderDockProps = {
  order: Record<string, number>;
  items: OrderItem[];
  total: number;
  totalQty: number;
  expanded: boolean;
  setExpanded: (v: boolean) => void;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  rate: number | null;
};

export function OrderDock({
  order,
  items,
  total,
  totalQty,
  expanded,
  setExpanded,
  onAdd,
  onRemove,
  onClear,
  rate,
}: OrderDockProps) {
  if (items.length === 0) {
    return (
      <motion.a
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar por WhatsApp"
        className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full border border-white/15 bg-[#15171b]/90 px-4 py-3 text-xs font-semibold text-[#f5efe6] shadow-[0_14px_35px_rgba(0,0,0,0.6)] backdrop-blur-xl transition hover:border-[#e4aa3c]/50"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366]/20 text-[#25D366]">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">Consultar por WhatsApp</span>
      </motion.a>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 mx-auto max-w-xl px-4">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="pointer-events-auto mb-2.5 overflow-hidden rounded-3xl border border-white/15 bg-[#15171b]/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#f5efe6]">
                  Tu pedido Cochilover
                </h3>
                <p className="font-mono text-[11px] text-[#a19b91]">
                  Referencial en divisas o {PROMO.rateNote}
                </p>
              </div>
              <button
                type="button"
                onClick={onClear}
                className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs text-[#a19b91] transition hover:bg-white/10 hover:text-[#ff6b6f] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Vaciar</span>
              </button>
            </div>

            <ul className="mt-3 space-y-2.5">
              {PROMO.presentations
                .filter((p) => (order[p.id] || 0) > 0)
                .map((p) => {
                  const qty = order[p.id];
                  const sub = parsePrice(p.price) * qty;
                  const subtotalBs = formatBs(sub, rate);
                  return (
                    <li
                      key={p.id}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0e1012] px-3.5 py-2.5"
                    >
                      <div>
                        <span className="block text-sm font-semibold text-[#f5efe6]">
                          {p.label}
                        </span>
                        <span className="font-mono text-xs text-[#a19b91]">
                          {p.price} c/u ·{" "}
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                              key={`${p.id}-${qty}-${rate ?? "usd"}-subtotal`}
                              initial={{ opacity: 0, y: 3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -3 }}
                              transition={{ duration: 0.18 }}
                            >
                              Subtotal ${sub}
                              {subtotalBs ? ` · ${subtotalBs}` : ""}
                            </motion.span>
                          </AnimatePresence>
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onRemove(p.id)}
                          aria-label={`Restar ${p.label}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[#f5efe6] hover:bg-white/20 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center font-mono text-sm font-bold text-[#f5efe6]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAdd(p.id)}
                          aria-label={`Sumar ${p.label}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e4aa3c] text-[#0c0d0f] hover:bg-[#f0ba50] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main sticky glass dock */}
      <motion.div
        initial={{ y: 70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 70, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className="pointer-events-auto flex items-center justify-between gap-2 rounded-full border border-white/15 bg-[#15171b]/95 p-1.5 pl-4 shadow-[0_20px_55px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:gap-3 sm:p-2 sm:pl-4"
      >
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="flex min-w-0 items-center gap-2 text-left cursor-pointer sm:gap-3"
        >
          <div className="flex flex-col whitespace-nowrap">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a19b91]">
              {totalQty} {totalQty === 1 ? "envase" : "envases"}
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`${total}-${rate ?? "usd"}-total`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="font-display text-base font-bold leading-tight text-[#f5efe6] sm:text-lg"
              >
                Total ${total}
                {formatBs(total, rate) ? (
                  <span className="block font-mono text-[10px] font-normal text-[#a19b91]">
                    {formatBs(total, rate)}
                  </span>
                ) : null}
              </motion.span>
            </AnimatePresence>
          </div>
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#e4aa3c] transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
          >
            <ChevronUp className="h-4 w-4" />
          </span>
        </button>

        <motion.a
          whileTap={{ scale: 0.97 }}
          href={whatsappLink(items)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#d4262b] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#d4262b]/30 transition hover:bg-[#b91f24] sm:px-5 sm:py-3 sm:text-sm"
        >
          <img
            src="/images/logo-whatsapp.svg"
            alt=""
            className="h-4 w-4 shrink-0"
          />
          <span>Pedir por WhatsApp</span>
        </motion.a>
      </motion.div>
    </div>
  );
}
