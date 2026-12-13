const notes = [
  "Origen claro",
  "Cocina real",
  "Sin aditivos",
  "Hecha en Caracas",
];

export function PurityMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/[0.07] bg-[#111315]/80 py-3.5"
    >
      <div className="purity-marquee-track flex w-max items-center gap-8 whitespace-nowrap px-4">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex items-center gap-8"
            {...(copy === 1 ? { "aria-hidden": true } : {})}
          >
            {notes.map((note) => (
              <span
                key={`${copy}-${note}`}
                className="inline-flex items-center gap-8 font-mono text-[9px] uppercase tracking-[0.2em] text-[#a19b91]"
              >
                <span>{note}</span>
                <span className="h-1 w-1 rounded-full bg-[#e4aa3c]/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
