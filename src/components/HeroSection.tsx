import { useState } from 'react';

export function HeroSection() {
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-burgundy-deep text-cream-soft"
      aria-label="Wedding celebration introduction"
    >
      {!heroImageFailed ? (
        <img
          src="/src/assets/images/hero_burgundy_florals_1798592722759.jpg"
          alt="Deep burgundy garden roses, cream ranunculus, olive branches, and champagne silk ribbon on dark burgundy velvet"
          referrerPolicy="no-referrer"
          onError={() => setHeroImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-burgundy-deep via-burgundy to-burgundy-deep" />
      )}

      {/* Measured contrast scrim so script calligraphy & date remain luminous and readable */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-burgundy-deep/65 via-burgundy-deep/50 to-burgundy-deep/80"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_50%_50%,rgba(61,18,28,0.68),transparent_85%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4 pt-16 pb-28 text-center sm:px-6 sm:pt-20 sm:pb-32 lg:pt-24 lg:pb-36">
        <div className="mx-auto max-w-2xl px-4 py-2">
          <p className="text-xs font-medium tracking-[0.28em] text-champagne uppercase">
            Seating Arrangement for the Wedding of
          </p>

          <h1 className="font-script text-balance mt-3 text-[clamp(3.6rem,9.5vw,6.25rem)] font-normal leading-[1.05] tracking-wide text-champagne drop-shadow-[0_4px_16px_rgba(28,6,11,0.55)]">
            Cai &amp; Irv
          </h1>

          <div className="mx-auto mt-5 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-champagne/45" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.24em] text-cream-soft uppercase sm:text-sm">
              January 16, 2027
            </p>
            <span className="h-px w-12 bg-champagne/45" aria-hidden="true" />
          </div>

          <p className="font-display mt-3 text-lg italic text-cream-dark/90 sm:text-xl">
            #BeCAImingOneWithIRV
          </p>
        </div>
      </div>
    </section>
  );
}
