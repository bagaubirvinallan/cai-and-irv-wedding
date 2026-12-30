interface NavbarProps {
  onFocusSearch: () => void;
}

export function Navbar({ onFocusSearch }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-linen/80 bg-cream-soft/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-script shrink-0 whitespace-nowrap text-3xl leading-none text-burgundy transition-colors hover:text-burgundy-soft"
          aria-label="Cai and Irv Wedding Home"
        >
          Cai &amp; Irv
        </a>

        <nav
          className="hidden items-center gap-7 text-sm font-medium text-taupe md:flex"
          aria-label="Primary navigation"
        >
          <a
            href="#find-seat"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-burgundy"
          >
            Find Seat
          </a>
          <a
            href="#timeline"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-burgundy"
          >
            Schedule
          </a>
          <a
            href="#seating-plan"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-burgundy"
          >
            Seating Plan
          </a>
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onFocusSearch}
            className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-burgundy px-4 py-2 text-xs font-semibold tracking-wide text-cream-soft transition-colors duration-150 hover:bg-burgundy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
          >
            Find My Table
          </button>
        </div>
      </div>
    </header>
  );
}
