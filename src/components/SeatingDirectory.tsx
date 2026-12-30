import { useMemo, useState } from 'react';
import { TABLES, type GuestSeat } from '../data/seatingData';

type FilterMode = 'all' | 'vip' | 'regular';

interface SeatingDirectoryProps {
  selectedGuest: GuestSeat | null;
  onSelectGuest: (guest: GuestSeat) => void;
}

export function SeatingDirectory({
  selectedGuest,
  onSelectGuest,
}: SeatingDirectoryProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [bannerFailed, setBannerFailed] = useState(false);

  const visibleTables = useMemo(() => {
    if (filter === 'vip') return TABLES.filter((t) => t.isVip);
    if (filter === 'regular') return TABLES.filter((t) => !t.isVip);
    return TABLES;
  }, [filter]);

  const totalSeats = useMemo(
    () => TABLES.reduce((sum, table) => sum + table.seats.length, 0),
    []
  );

  function handleGuestClick(guest: GuestSeat) {
    onSelectGuest(guest);
    const el = document.getElementById('find-seat');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <section
      id="seating-plan"
      className="py-20 sm:py-24"
      aria-labelledby="seating-plan-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Reception Banner */}
        <div className="relative overflow-hidden rounded-xl bg-olive-dark">
          {!bannerFailed ? (
            <img
              src="/src/assets/images/reception_table_banner_1798592725320.jpg"
              alt="Candlelit garden wedding reception table dressed in cream linen, olive napkins, and burgundy florals"
              referrerPolicy="no-referrer"
              onError={() => setBannerFailed(true)}
              className="h-64 w-full object-cover object-center sm:h-72"
            />
          ) : (
            <div className="h-64 w-full bg-gradient-to-r from-olive-dark via-burgundy-deep to-olive-dark sm:h-72" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/45 to-espresso/20" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
              <span className="tabular-nums">{TABLES.length}</span> Tables ·{' '}
              <span className="tabular-nums">{totalSeats}</span> Guests
            </p>
            <h2
              id="seating-plan-heading"
              className="font-display text-balance mt-2 text-3xl font-medium text-cream-soft sm:text-5xl"
            >
              Seating Plan
            </h2>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="mt-10 flex flex-col gap-4 border-b border-linen pb-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-taupe">
            Click any name below to see their table card.
          </p>

          <div
            className="inline-flex self-start rounded-lg bg-cream-dark p-1 sm:self-auto"
            role="tablist"
            aria-label="Filter seating tables"
          >
            {(
              [
                { id: 'all', label: 'All Tables' },
                { id: 'vip', label: 'VIP Tables' },
                { id: 'regular', label: 'Tables 1–11' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-cream-soft text-burgundy shadow-sm'
                      : 'text-taupe hover:text-espresso'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tables Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {visibleTables.map((table) => (
            <div
              key={table.name}
              className={`border-t-2 pt-5 ${
                table.isVip ? 'border-burgundy' : 'border-olive'
              }`}
            >
              <div className="flex items-baseline justify-between gap-4 pb-3">
                <h3 className="font-display text-2xl font-semibold text-burgundy">
                  {table.name}
                </h3>
                <span className="shrink-0 text-xs tabular-nums text-taupe">
                  {table.seats.length} guests
                </span>
              </div>

              <ul className="divide-y divide-linen/70 border-y border-linen/70">
                {table.seats.map((guest) => {
                  const isSelected = selectedGuest?.id === guest.id;
                  return (
                    <li key={guest.id}>
                      <button
                        type="button"
                        onClick={() => handleGuestClick(guest)}
                        className={`flex w-full cursor-pointer items-center py-2.5 text-left transition-colors ${
                          isSelected
                            ? 'bg-sage-wash px-2 -mx-2 rounded-md text-burgundy-deep'
                            : 'hover:text-burgundy'
                        }`}
                      >
                        <span
                          className={`text-sm leading-snug ${
                            isSelected
                              ? 'font-semibold text-burgundy'
                              : 'font-medium text-espresso'
                          }`}
                        >
                          {guest.name}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
