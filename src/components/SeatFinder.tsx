import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import {
  ArrowRight,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  getTableCompanions,
  searchGuests,
  type GuestSeat,
} from '../data/seatingData';
import { HighlightedText } from './HighlightedText';

interface SeatFinderProps {
  inputRef: RefObject<HTMLInputElement | null>;
  selectedGuest: GuestSeat | null;
  onSelectGuest: (guest: GuestSeat | null) => void;
}

export function SeatFinder({
  inputRef,
  selectedGuest,
  onSelectGuest,
}: SeatFinderProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [submittedMatches, setSubmittedMatches] = useState<GuestSeat[] | null>(null);
  const [hasSubmittedEmpty, setHasSubmittedEmpty] = useState(false);
  const [hasNoMatch, setHasNoMatch] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const liveMatches = useMemo(() => {
    if (!query.trim()) return [];
    return searchGuests(query);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (selectedGuest) {
      setQuery(selectedGuest.name);
      setIsOpen(false);
      setSubmittedMatches(null);
      setHasSubmittedEmpty(false);
      setHasNoMatch(false);
    }
  }, [selectedGuest]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const companions = useMemo(
    () => (selectedGuest ? getTableCompanions(selectedGuest) : []),
    [selectedGuest]
  );

  function chooseGuest(guest: GuestSeat) {
    setQuery(guest.name);
    setIsOpen(false);
    setSubmittedMatches(null);
    setHasSubmittedEmpty(false);
    setHasNoMatch(false);
    onSelectGuest(guest);
  }

  function clearSearch() {
    setQuery('');
    setIsOpen(false);
    setSubmittedMatches(null);
    setHasSubmittedEmpty(false);
    setHasNoMatch(false);
    onSelectGuest(null);
    inputRef.current?.focus();
  }

  function handleInputChange(value: string) {
    setQuery(value);
    setHasSubmittedEmpty(false);
    setHasNoMatch(false);
    setSubmittedMatches(null);
    if (selectedGuest && value !== selectedGuest.name) {
      onSelectGuest(null);
    }
    setIsOpen(value.trim().length > 0);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    setIsOpen(false);

    if (!trimmed) {
      onSelectGuest(null);
      setSubmittedMatches(null);
      setHasNoMatch(false);
      setHasSubmittedEmpty(true);
      inputRef.current?.focus();
      return;
    }

    const matches = searchGuests(trimmed);
    setHasSubmittedEmpty(false);

    if (matches.length === 1) {
      chooseGuest(matches[0].guest);
    } else if (matches.length > 1) {
      if (isOpen && matches[activeIndex]) {
        chooseGuest(matches[activeIndex].guest);
        return;
      }
      onSelectGuest(null);
      setHasNoMatch(false);
      setSubmittedMatches(matches.map((m) => m.guest));
    } else {
      onSelectGuest(null);
      setSubmittedMatches(null);
      setHasNoMatch(true);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!isOpen || liveMatches.length === 0) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % liveMatches.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev === 0 ? liveMatches.length - 1 : prev - 1
      );
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setIsOpen(false);
    } else if (event.key === 'Enter' && liveMatches[activeIndex]) {
      event.preventDefault();
      chooseGuest(liveMatches[activeIndex].guest);
    }
  }

  return (
    <section
      id="find-seat"
      className="relative z-20 mx-auto -mt-14 max-w-3xl px-4 sm:-mt-16 sm:px-6"
      aria-labelledby="find-seat-heading"
    >
      <div className="rounded-xl border border-linen bg-cream-soft p-6 shadow-[0_18px_48px_-12px_rgba(61,18,28,0.16)] sm:p-10">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-olive uppercase">
            Welcome to our wedding
          </p>
          <h2
            id="find-seat-heading"
            className="font-display text-balance mt-2 text-3xl font-semibold text-burgundy sm:text-4xl"
          >
            Find Your Seat
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-taupe sm:text-[15px]">
            Type part of your first or last name, then click your name to see
            your table.
          </p>
        </div>

        <div ref={containerRef} className="relative mx-auto mt-7 max-w-xl">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
            role="search"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-olive-muted"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => handleInputChange(e.target.value)}
                onFocus={() => {
                  if (query.trim().length > 0 && !selectedGuest) {
                    setIsOpen(true);
                  }
                }}
                onKeyDown={handleKeyDown}
                placeholder="Try typing your first or last name..."
                autoComplete="off"
                aria-label="Search guest name"
                aria-expanded={isOpen && liveMatches.length > 0}
                aria-controls="guest-suggestions-listbox"
                aria-autocomplete="list"
                role="combobox"
                className="min-h-[48px] w-full rounded-lg border border-linen bg-white py-3 pr-10 pl-11 text-[15px] text-espresso placeholder:text-taupe-light/80 transition-colors focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-taupe-light transition-colors hover:bg-cream hover:text-burgundy"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="min-h-[48px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-olive px-6 py-3 text-sm font-semibold text-cream-soft transition-colors duration-150 hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
            >
              Find My Table
            </button>
          </form>

          {/* Live Best-Match Dropdown */}
          {isOpen && query.trim().length > 0 && (
            <div
              id="guest-suggestions-listbox"
              role="listbox"
              aria-label="Matching guests"
              className="absolute right-0 left-0 z-30 mt-2 max-h-80 overflow-y-auto rounded-lg border border-linen bg-cream-soft shadow-[0_20px_42px_-12px_rgba(44,30,27,0.22)]"
            >
              {liveMatches.length > 0 ? (
                <>
                  <div className="flex items-center justify-between border-b border-linen/70 bg-cream px-4 py-2 text-xs text-taupe">
                    <span className="font-medium">Best matches</span>
                    <span className="tabular-nums">
                      {liveMatches.length}{' '}
                      {liveMatches.length === 1 ? 'guest' : 'guests'} found
                    </span>
                  </div>
                  <ul className="divide-y divide-linen/60">
                    {liveMatches.map(({ guest, matchRanges }, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <li
                          key={guest.id}
                          role="option"
                          aria-selected={isActive}
                        >
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => chooseGuest(guest)}
                            className={`flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 text-left transition-colors ${
                              isActive
                                ? 'bg-sage-wash text-espresso'
                                : 'bg-cream-soft text-espresso hover:bg-cream'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="font-display text-lg font-semibold leading-snug text-burgundy">
                                <HighlightedText
                                  text={guest.name}
                                  ranges={matchRanges}
                                />
                              </p>
                              <p className="mt-0.5 text-xs font-medium text-olive-dark">
                                {guest.table}
                              </p>
                            </div>
                            <ArrowRight
                              className={`h-4 w-4 shrink-0 transition-transform ${
                                isActive
                                  ? 'translate-x-0.5 text-burgundy'
                                  : 'text-taupe-light'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : (
                <div className="px-4 py-6 text-center">
                  <p className="font-display text-xl font-semibold text-burgundy">
                    No matching name for “{query.trim()}”
                  </p>
                  <p className="mt-1 text-xs text-taupe">
                    Try fewer letters, or ask our wedding team for help.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Empty Submission Notice */}
        {hasSubmittedEmpty && (
          <div
            role="status"
            className="animate-fade-up mx-auto mt-6 max-w-xl border-t border-linen pt-6 text-center"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-olive uppercase">
              A little reminder
            </p>
            <p className="font-display mt-1 text-2xl font-semibold text-burgundy">
              Please enter a few letters of your name
            </p>
            <p className="mt-1 text-sm text-taupe">
              Use your first name, last name, or the name on your invitation.
            </p>
          </div>
        )}

        {/* No Match Result */}
        {hasNoMatch && (
          <div
            role="status"
            className="animate-fade-up mx-auto mt-6 max-w-xl border-t border-linen pt-6 text-center"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-burgundy-soft uppercase">
              No match found
            </p>
            <p className="font-display mt-1 text-2xl font-semibold text-burgundy">
              We couldn’t find “{query.trim()}”
            </p>
            <p className="mt-1.5 text-sm text-taupe">
              Try a shorter part of your name, or ask our wedding team for help.
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="mt-4 cursor-pointer text-xs font-semibold tracking-wide text-olive underline underline-offset-4 transition-colors hover:text-burgundy"
            >
              Clear and try again
            </button>
          </div>
        )}

        {/* Multiple Matches After Submit */}
        {submittedMatches && submittedMatches.length > 1 && (
          <div
            role="region"
            aria-label="Multiple guest matches"
            className="animate-fade-up mx-auto mt-7 max-w-xl border-t border-linen pt-6"
          >
            <div className="mb-3 flex items-center justify-between text-xs text-taupe">
              <span className="font-semibold tracking-[0.16em] text-olive uppercase">
                Select your name
              </span>
              <span className="tabular-nums">
                {submittedMatches.length} matches
              </span>
            </div>
            <ul className="divide-y divide-linen/80 border-y border-linen/80">
              {submittedMatches.map((guest) => (
                <li key={guest.id}>
                  <button
                    type="button"
                    onClick={() => chooseGuest(guest)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors hover:bg-cream"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xl font-semibold text-burgundy">
                        {guest.name}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-olive-dark">
                        {guest.table}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-olive">
                      View →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Selected Guest Place Card */}
        {selectedGuest && (
          <div
            role="status"
            aria-live="polite"
            className="animate-fade-up mx-auto mt-8 max-w-xl bg-cream p-6 text-center sm:p-8"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-olive uppercase">
              {selectedGuest.isVip ? 'VIP Table' : 'Your Table'}
            </p>

            <h3 className="font-display text-balance mt-3 text-3xl font-semibold leading-tight text-burgundy sm:text-[2.25rem]">
              {selectedGuest.name}
            </h3>

            <div className="mx-auto my-5 h-px w-20 bg-gold-light" />

            <p className="font-display text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
              {selectedGuest.table}
            </p>

            {companions.length > 0 && (
              <div className="mt-7 border-t border-linen pt-5 text-left">
                <p className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.18em] text-taupe uppercase">
                  <Users className="h-3.5 w-3.5 text-olive" aria-hidden="true" />
                  Also at {selectedGuest.table}
                </p>
                <div className="grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
                  {companions.map((companion) => (
                    <button
                      key={companion.id}
                      type="button"
                      onClick={() => chooseGuest(companion)}
                      className="flex cursor-pointer items-center py-1 text-left text-sm text-espresso transition-colors hover:text-burgundy"
                    >
                      <span className="truncate">{companion.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-col items-center gap-2 border-t border-linen pt-5">
              <p className="font-display text-lg italic text-burgundy">
                We can’t wait to celebrate with you.
              </p>
              <button
                type="button"
                onClick={clearSearch}
                className="mt-1 cursor-pointer text-xs font-semibold tracking-wide text-olive underline underline-offset-4 transition-colors hover:text-burgundy"
              >
                Search another name
              </button>
            </div>
          </div>
        )}

        {!selectedGuest && !submittedMatches && !hasNoMatch && !hasSubmittedEmpty && (
          <p className="mt-5 text-center text-xs text-taupe-light">
            Please use the name on your invitation. Ask our wedding team if you
            need help.
          </p>
        )}
      </div>
    </section>
  );
}
