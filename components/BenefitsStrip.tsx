'use client';

const benefits = [
  'Pay In Installments',
  'Complimentary Document Registration (sale deed, rent agreement)',
  'Complimentary Property, Water & Electricity Mutation',
];

/* The track shifts by exactly -50%, so the set must be repeated an even
   number of times for the copies to tile seamlessly. */
const REPEATS = 4;

/* Sits directly below the hero, not inside the sticky navbar. Flat white band
   with heavy navy rules, square gold markers and sharp gold dividers. */
export function BenefitsStrip() {
  return (
    <section className="w-full border-y border-gold-accent bg-white" aria-label="Our benefits">
      <div className="overflow-hidden">
        <div className="animate-marquee-fast flex w-max items-stretch hover:[animation-play-state:paused]">
          {Array.from({ length: REPEATS }).flatMap((_, copy) =>
            benefits.map((benefit, i) => (
              <div
                key={`${copy}-${i}`}
                aria-hidden={copy > 0}
                className="flex shrink-0 items-center gap-3 border-r border-gold-accent/50 px-5 py-2 sm:gap-4 sm:px-8 sm:py-2.5"
              >
                <span className="h-2.5 w-2.5 shrink-0 bg-gold-accent" />
                <span className="whitespace-nowrap text-[11px] font-normal uppercase tracking-[0.12em] text-primary-navy sm:text-xs">
                  {benefit}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
