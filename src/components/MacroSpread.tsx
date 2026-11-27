import React from 'react';

export const MacroSpread: React.FC = () => {
  return (
    <section
      aria-label="Material and layout composition"
      className="border-t border-[var(--line)] bg-[var(--canvas)] py-12 lg:py-16"
    >
      <figure className="relative w-full">
        <div className="h-[48vh] w-full overflow-hidden bg-[var(--surface-subtle)] sm:h-[60vh] lg:h-[68vh]">
          <img
            src="/src/assets/images/hero_swiss_composition_1795704198029.jpg"
            alt="Full-bleed architectural grid and print-ready layout sheets"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          />
        </div>
        <figcaption className="absolute bottom-6 left-6 max-w-md border-b border-[var(--accent)] pb-2 text-xs leading-relaxed text-[#F2F2F5] sm:bottom-8 lg:left-8">
          Modular layout sheets and grid geometry produced for multi-format digital and print
          distribution
        </figcaption>
      </figure>
    </section>
  );
};
