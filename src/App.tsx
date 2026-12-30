/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SeatFinder } from './components/SeatFinder';
import { SeatingDirectory } from './components/SeatingDirectory';
import { TimelineSection } from './components/TimelineSection';
import type { GuestSeat } from './data/seatingData';

export default function App() {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [selectedGuest, setSelectedGuest] = useState<GuestSeat | null>(null);

  function handleFocusSearch() {
    const section = document.getElementById('find-seat');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 280);
  }

  return (
    <div className="wedding-paper flex min-h-screen flex-col text-espresso">
      <Navbar onFocusSearch={handleFocusSearch} />

      <main className="flex-1">
        <HeroSection />

        <div className="pb-20 sm:pb-24">
          <SeatFinder
            inputRef={searchInputRef}
            selectedGuest={selectedGuest}
            onSelectGuest={setSelectedGuest}
          />
        </div>

        <TimelineSection />

        <SeatingDirectory
          selectedGuest={selectedGuest}
          onSelectGuest={setSelectedGuest}
        />
      </main>

      <Footer />
    </div>
  );
}
