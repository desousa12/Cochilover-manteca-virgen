"use client";
import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Flame, Minus, Plus, Sparkles } from "lucide-react";
import { PROMO } from "@/lib/promo";
import { whatsappLink } from "@/lib/whatsapp";
import { LiquidGoldWave } from "./LiquidGoldWave";

function formatBs(usd: number, rate: number | null): string | null {
  if (rate === null) return null;
  return new Intl.NumberFormat("es-VE", {
    style: "currency",
    currency: "VES",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(usd * rate);
}

type HeroStageProps = {
  selectedIdx: number;
  setSelectedIdx: (idx: number) => void;
  order: Record<string, number>;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  rate: number | null;
};

export function HeroStage({
  selectedIdx,
  setSelectedIdx,
  order,
  onAdd,
  onRemove,
  rate,
}: HeroStageProps) {
  const startX = useRef<number | null>(null);
  const current = PROMO.presentations[selectedIdx];
  const qty = order[current.id] || 0;
  const currentPriceBs = formatBs(current.priceValue, rate);
  const currentSubtotalBs = formatBs(current.priceValue * qty, rate);

  function onTouchStart(e: React.TouchEvent) {
    startX.current = e.touches[0].clientX;
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (startX.current === null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    if (dx < -40) {
      setSelectedIdx(Math.min(selectedIdx + 1, PROMO.presentations.length - 1));
    }
    if (dx > 40) {
      setSelectedIdx(Math.max(selectedIdx - 1, 0));
    }
    startX.current = null;
  }

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20"
    >
      <LiquidGoldWave />

      <div
        id="presentaciones"
        className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-8"
      >
        {/* Left editorial & interactive control column */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#e4aa3c]/25 bg-[#e4aa3c]/10 px-3.5 py-1.5 text-xs font-medium text-[#e4aa3c]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>100% Natural · Sin Conservantes ni Aditivos</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="font-display mt-5 text-4xl font-semibold leading-[1.03] tracking-tight text-[#f5efe6] sm:text-6xl"
          >
            Manteca de Cerdo{" "}
            <span className="italic font-normal text-[#e4aa3c]">Virgen</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-[#a19b91] sm:text-lg"
          >
            {PROMO.subtitle} Cocción limpia de alto rendimiento para tu hogar o
            negocio.
          </motion.p>

          {/* Animated pill selector for the 3 measures */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-7 w-full max-w-md"
          >
            <div className="mb-2.5 flex items-center justify-between text-xs text-[#a19b91]">
              <span className="font-mono uppercase tracking-[0.16em]">
                Selecciona tu medida
              </span>
              <span className="font-mono text-[#e4aa3c]">{PROMO.rateNote}</span>
            </div>

            <div
              role="tablist"
              aria-label="Medidas de Manteca Virgen"
              className="grid grid-cols-3 gap-1.5 rounded-2xl border border-white/10 bg-[#141619] p-1.5"
            >
              {PROMO.presentations.map((item, idx) => {
                const isActive = idx === selectedIdx;
                const itemQty = order[item.id] || 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedIdx(idx)}
                    className={`relative rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                      isActive ? "text-[#0c0d0f]" : "text-[#a19b91] hover:text-[#f5efe6]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="size-pill-indicator"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#f5efe6] shadow-md"
                      />
                    )}
                    <span className="relative z-10 flex items-center justify-center gap-1.5">
                      <span>{item.label}</span>
                      {itemQty > 0 && (
                        <span
                          className={`inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold ${
                            isActive
                              ? "bg-[#d4262b] text-white"
                              : "bg-[#d4262b]/90 text-white"
                          }`}
                        >
                          {itemQty}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Active size info & dynamic pricing card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-5 w-full max-w-md rounded-3xl border border-white/10 bg-[#141619]/90 p-5 backdrop-blur-md"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#d4262b]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#ff6b6f]">
                    {current.badge}
                  </span>
                  <span className="font-mono text-xs text-[#a19b91]">
                    {current.volumeCode}
                  </span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={current.id + "-ideal"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="mt-2 text-sm font-medium text-[#f5efe6]"
                  >
                    {current.idealFor}
                  </motion.p>
                </AnimatePresence>
                <p className="mt-0.5 text-xs text-[#a19b91]">{current.yieldText}</p>
              </div>

              <div className="text-right">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${current.id}-${rate ?? "usd"}-price`}
                    initial={{ opacity: 0, y: 10, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.92 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-4xl font-bold tracking-tight text-[#f5efe6]"
                  >
                    {current.price}
                  </motion.div>
                </AnimatePresence>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#e4aa3c]">
                  Ref. BCV
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  {currentPriceBs && (
                    <motion.span
                      key={`${current.id}-${rate}-price-bs`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="block font-mono text-[10px] text-[#a19b91]"
                    >
                      {currentPriceBs}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {qty === 0 ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onAdd(current.id)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#f5efe6] px-5 py-3.5 text-sm font-bold text-[#0c0d0f] transition hover:bg-white cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Agregar {current.label}</span>
                </motion.button>
              ) : (
                <div className="flex flex-1 items-center justify-between rounded-2xl border border-[#e4aa3c]/40 bg-[#e4aa3c]/10 px-3 py-2">
                  <button
                    type="button"
                    onClick={() => onRemove(current.id)}
                    aria-label={`Quitar ${current.label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#f5efe6] transition hover:bg-white/20 cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <div className="text-center">
                    <span className="block text-sm font-bold text-[#f5efe6]">
                      {qty} × {current.label}
                    </span>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={`${current.id}-${qty}-${rate ?? "usd"}-subtotal`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="block font-mono text-[10px] text-[#e4aa3c]"
                      >
                        ${current.priceValue * qty} subtotal
                        {currentSubtotalBs ? ` · ${currentSubtotalBs}` : ""}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAdd(current.id)}
                    aria-label={`Agregar otro ${current.label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e4aa3c] text-[#0c0d0f] transition hover:bg-[#f0ba50] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              )}

              <motion.a
                whileTap={{ scale: 0.97 }}
                href={whatsappLink([
                  { label: current.label, price: current.price, qty: Math.max(qty, 1) },
                ])}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#d4262b] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#d4262b]/25 transition hover:bg-[#b91f24]"
              >
                <span>Pedir directo</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Subtle quick trust pills */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#a19b91]">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#e4aa3c]" />
              No Hidrogenada
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5 text-[#d4262b]" />
              Alto punto de humo (~205°C)
            </span>
          </div>
        </div>

        {/* Right visual pedestal column */}
        <div
          className="order-1 relative flex flex-col items-center justify-center lg:order-2 lg:col-span-6"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="relative flex h-[340px] w-full max-w-[440px] items-center justify-center sm:h-[440px]">
            {/* Rotating subtle orbital ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-dashed border-[#e4aa3c]/20 sm:h-[380px] sm:w-[380px]"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute h-[250px] w-[250px] rounded-full border border-white/10 sm:h-[320px] sm:w-[320px]"
            />

            {/* Warm studio backlight */}
            <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(228,170,60,0.22)_0%,rgba(212,38,43,0.08)_50%,transparent_75%)] blur-2xl sm:h-72 sm:w-72" />

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-4 left-2 z-20 rounded-full border border-white/15 bg-[#15171b]/85 px-3 py-1.5 backdrop-blur-md sm:top-6 sm:left-4"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e4aa3c]">
                100% Natural
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="absolute right-2 bottom-10 z-20 rounded-full border border-white/15 bg-[#15171b]/85 px-3 py-1.5 backdrop-blur-md sm:right-4 sm:bottom-12"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f5efe6]">
                {current.volumeCode} · {current.price}
              </span>
            </motion.div>

            {/* Animated jar morph stage */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: current.scale * 0.86, y: 18, rotate: -2 }}
                animate={{
                  opacity: 1,
                  scale: current.scale,
                  y: 0,
                  rotate: 0,
                }}
                exit={{ opacity: 0, scale: current.scale * 0.9, y: -16, rotate: 2 }}
                transition={{ type: "spring", stiffness: 240, damping: 22 }}
                className="relative z-10 flex h-full w-full items-center justify-center"
              >
                <motion.img
                  src={current.image}
                  alt={`Manteca Virgen Cochilover ${current.label}`}
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="jar-mask max-h-[300px] w-auto rounded-3xl object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)] sm:max-h-[390px]"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive step indicators under pedestal */}
          <div className="mt-2 flex items-center gap-2.5">
            {PROMO.presentations.map((p, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={`Ver presentación ${p.label}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    active
                      ? "w-8 bg-[#e4aa3c]"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
