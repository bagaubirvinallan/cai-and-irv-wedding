import { useState } from 'react';
import { Clock } from 'lucide-react';
import { EVENT_TIMELINE } from '../data/seatingData';

export function TimelineSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="timeline"
      className="bg-burgundy py-20 text-cream-soft sm:py-24"
      aria-labelledby="timeline-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-champagne uppercase">
            Wedding Evening
          </p>
          <h2
            id="timeline-heading"
            className="font-display text-balance mt-2.5 text-4xl font-medium tracking-tight text-cream-soft sm:text-5xl"
          >
            Program Schedule
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-cream-dark/85 sm:text-[15px]">
            Here is what we have planned for the evening.
          </p>
          <div className="mx-auto mt-5 h-px w-16 bg-gold-light/70" />
        </div>

        {/* 5-event arched editorial timeline */}
        <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {/* Subtle connecting hairline behind arch cards on desktop */}
          <div
            className="pointer-events-none absolute top-[104px] right-[10%] left-[10%] hidden h-px bg-champagne/25 lg:block"
            aria-hidden="true"
          />

          {EVENT_TIMELINE.map((event) => {
            const hasFailed = failedImages[event.imageSrc];
            return (
              <article
                key={`${event.time}-${event.title}`}
                className="flex flex-col items-center text-center"
              >
                <div className="relative z-10 aspect-[4/5] w-full max-w-[230px] overflow-hidden rounded-t-full rounded-b-lg border border-champagne/35 bg-burgundy-deep shadow-[0_14px_34px_rgba(32,7,13,0.42)] lg:max-w-none">
                  {hasFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-burgundy-soft to-burgundy-deep p-5 text-champagne">
                      <Clock className="h-7 w-7 opacity-80" aria-hidden="true" />
                      <span className="font-display mt-3 text-xl">
                        {event.title}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={event.imageSrc}
                      alt={event.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [event.imageSrc]: true,
                        }))
                      }
                      className={`h-full w-full transition-transform duration-500 hover:scale-105 ${
                        event.imageClassName ?? 'object-cover object-center'
                      }`}
                    />
                  )}
                </div>

                <p className="mt-5 text-xs font-semibold tracking-[0.18em] tabular-nums text-champagne uppercase">
                  {event.time}
                </p>
                <h3 className="font-display mt-1 text-2xl font-medium leading-tight text-cream-soft">
                  {event.title}
                </h3>
                <p className="mt-1.5 max-w-[240px] text-sm leading-relaxed text-cream-dark/85">
                  {event.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
