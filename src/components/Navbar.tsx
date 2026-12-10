"use client";
import { motion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { PROMO } from "@/lib/promo";
import { InstagramIcon } from "@/components/Icons";

type NavbarProps = {
  totalQty: number;
  onOpenDock: () => void;
};

export function Navbar({ totalQty, onOpenDock }: NavbarProps) {
  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-4 sm:px-6"
    >
      <nav className="flex items-center justify-between rounded-full border border-white/10 bg-[#141619]/80 px-3 py-2 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
        <a href="#top" className="flex items-center gap-3 pl-1">
          <img
            src="/images/cochilover-logo.jpg"
            alt={PROMO.brand}
            className="h-9 w-9 rounded-full object-cover ring-1 ring-white/20"
          />
          <div className="leading-none">
            <span className="font-display block text-base font-bold tracking-tight text-[#f5efe6]">
              {PROMO.brand}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a19b91]">
              Caracas · {PROMO.since}
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wide text-[#a19b91]">
          <a href="#presentaciones" className="transition-colors hover:text-[#f5efe6]">
            Presentaciones
          </a>
          <a href="#pureza" className="transition-colors hover:text-[#f5efe6]">
            Pureza 100%
          </a>
          <a href="#usos" className="transition-colors hover:text-[#f5efe6]">
            Guía de Uso
          </a>
          <a href="#caracas" className="transition-colors hover:text-[#f5efe6]">
            Tasa BCV
          </a>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PROMO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Cochilover"
            className="flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 text-xs font-medium text-[#f5efe6] transition hover:border-[#e4aa3c]/40 hover:bg-white/10"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#e4aa3c]" />
            <span className="hidden sm:inline">{PROMO.handle}</span>
          </a>

          {totalQty > 0 && (
            <motion.button
              type="button"
              onClick={onOpenDock}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileTap={{ scale: 0.95 }}
              className="flex h-9 items-center gap-1.5 rounded-full bg-[#d4262b] px-3.5 text-xs font-semibold text-white shadow-lg shadow-[#d4262b]/25 transition hover:bg-[#b91f24]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{totalQty}</span>
            </motion.button>
          )}
        </div>
      </nav>
    </motion.header>
  );
}
