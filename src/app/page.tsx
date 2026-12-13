"use client";
import { useState, useEffect } from "react";
import { MotionConfig } from "motion/react";
import { PROMO } from "@/lib/promo";
import { parsePrice, type OrderItem } from "@/lib/whatsapp";
import { Navbar } from "@/components/Navbar";
import { HeroStage } from "@/components/HeroStage";
import { PurityMarquee } from "@/components/PurityMarquee";
import { PuritySection } from "@/components/PuritySection";
import { UsageGuideSection } from "@/components/UsageGuideSection";
import { CommercialFooter } from "@/components/CommercialFooter";
import { OrderDock } from "@/components/OrderDock";

export default function Home() {
  const [selectedSlide, setSelectedSlide] = useState(1); // Default highlight: 1 Litro ("Más elegido")
  const [order, setOrder] = useState<Record<string, number>>({});
  const [dockExpanded, setDockExpanded] = useState(false);
  const [rate, setRate] = useState<number | null>(null);
  const [rateDate, setRateDate] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/rate")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled) return;
        const r = Number(data?.rate);
        if (Number.isFinite(r) && r > 0) {
          setRate(r);
          setRateDate(typeof data?.date === "string" ? data.date : null);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  function add(id: string) {
    setOrder((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }

  function remove(id: string) {
    setOrder((prev) => {
      const next = { ...prev };
      if (next[id] > 1) next[id]--;
      else delete next[id];
      return next;
    });
  }

  function clear() {
    setOrder({});
    setDockExpanded(false);
  }

  const items: OrderItem[] = Object.entries(order)
    .map(([id, qty]) => {
      const p = PROMO.presentations.find((x) => x.id === id);
      if (!p) return null;
      return { label: p.label, price: p.price, qty };
    })
    .filter((i): i is OrderItem => Boolean(i));

  const totalQty = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + parsePrice(i.price) * i.qty, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain-overlay relative min-h-screen bg-[#0c0d0f] text-[#f5efe6]">
        <Navbar
          totalQty={totalQty}
          onOpenDock={() => setDockExpanded((v) => !v)}
        />

        <main>
          <HeroStage
            selectedIdx={selectedSlide}
            setSelectedIdx={setSelectedSlide}
            order={order}
            onAdd={add}
            onRemove={remove}
            rate={rate}
          />

          <PurityMarquee />

          <PuritySection />

          <UsageGuideSection
            selectedIdx={selectedSlide}
            onSelectSize={setSelectedSlide}
            order={order}
            onAdd={add}
            onRemove={remove}
          />
        </main>

        <CommercialFooter rate={rate} rateDate={rateDate} />

        <OrderDock
          order={order}
          items={items}
          total={total}
          totalQty={totalQty}
          expanded={dockExpanded}
          setExpanded={setDockExpanded}
          onAdd={add}
          onRemove={remove}
          onClear={clear}
          rate={rate}
        />
      </div>
    </MotionConfig>
  );
}
