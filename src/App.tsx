import React, { useState, useEffect, useRef } from 'react';
import { Venue, SeatWithDetails } from './types';
import { SeatingMap } from './components/SeatingMap';
import { SeatDetails } from './components/SeatDetails';
import { SelectionSummary } from './components/SelectionSummary';
import './App.css';

const MAX_SEATS = 8;

// helper to flatten seats - used in a few places
function getAllSeats(venue: Venue): SeatWithDetails[] {
  const seats: SeatWithDetails[] = [];
  for (const section of venue.sections) {
    for (const row of section.rows) {
      for (const seat of row.seats) {
        seats.push({
          ...seat,
          sectionId: section.id,
          sectionLabel: section.label,
          rowIndex: row.index,
        });
      }
    }
  }
  return seats;
}

function App() {
  const [venue, setVenue] = useState<Venue | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const hasRestoredRef = useRef(false);

  // load venue data
  useEffect(() => {
    fetch('/venue.json')
      .then((res) => res.json())
      .then((data: Venue) => {
        setVenue(data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load venue');
        setLoading(false);
        console.error(err);
      });
  }, []);

  // restore saved selection when venue loads (only once)
  useEffect(() => {
    if (!venue || hasRestoredRef.current) return;
    
    try {
      const saved = localStorage.getItem('seat-selection');
      if (saved) {
        const ids = JSON.parse(saved) as string[];
        if (Array.isArray(ids) && ids.length > 0) {
          const allSeats = getAllSeats(venue);
          // only restore seats that still exist and are available
          const valid = ids.filter((id) => {
            const seat = allSeats.find((s) => s.id === id);
            return seat && seat.status === 'available';
          });
          if (valid.length > 0) {
            // mark as restored BEFORE setting state so save effect can run
            hasRestoredRef.current = true;
            setSelectedIds(new Set(valid));
            return;
          } else {
            // clear invalid selection
            localStorage.removeItem('seat-selection');
          }
        }
      }
      // mark as restored even if nothing to restore
      hasRestoredRef.current = true;
    } catch (e) {
      console.warn('Failed to restore selection:', e);
      localStorage.removeItem('seat-selection');
      hasRestoredRef.current = true;
    }
  }, [venue]);

  // save selection to localStorage whenever it changes
  useEffect(() => {
    // skip save during initial restore (before ref is set)
    if (!hasRestoredRef.current) return;

    try {
      if (selectedIds.size > 0) {
        const idsArray = Array.from(selectedIds);
        localStorage.setItem('seat-selection', JSON.stringify(idsArray));
      } else {
        // clear localStorage when selection is empty
        localStorage.removeItem('seat-selection');
      }
    } catch (e) {
      console.warn('Failed to save selection:', e);
    }
  }, [selectedIds]);

  const handleSeatClick = (seatId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(seatId)) {
        next.delete(seatId);
      } else if (next.size < MAX_SEATS) {
        next.add(seatId);
      }
      return next;
    });
  };

  const clearAll = () => {
    setSelectedIds(new Set());
  };

  // get selected seats with full details
  const selectedSeats = venue
    ? getAllSeats(venue).filter((s) => selectedIds.has(s.id))
    : [];

  // get focused seat details
  const focusedSeat = venue && focusedId
    ? getAllSeats(venue).find((s) => s.id === focusedId) || null
    : null;

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (error || !venue) {
    return (
      <div className="app">
        <div className="error">{error || 'Something went wrong'}</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="top-bar">
        <div className="brand-block">
          <h1>{venue.name}</h1>
          <p className="subtitle">Pick up to {MAX_SEATS} seats for this event</p>
        </div>
        <span className="venue-badge">{venue.venueId}</span>
      </header>

      <div className="shell">
        <aside className="sidebar">
          <SeatDetails seat={focusedSeat} />
          <SelectionSummary
            selectedSeats={selectedSeats}
            maxSeats={MAX_SEATS}
            onClearSelection={clearAll}
          />
          <div className="legend-card">
            <h3>Seat legend</h3>
            <div className="legend-grid">
              <div className="legend-item">
                <div className="swatch green"></div>
                <span>Available</span>
              </div>
              <div className="legend-item">
                <div className="swatch orange"></div>
                <span>Reserved</span>
              </div>
              <div className="legend-item">
                <div className="swatch red"></div>
                <span>Sold</span>
              </div>
              <div className="legend-item">
                <div className="swatch gray"></div>
                <span>Held</span>
              </div>
              <div className="legend-item">
                <div className="swatch blue"></div>
                <span>Selected</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="stage">
          <div className="stage-header">
            <span className="stage-label">Arena map</span>
          </div>
          <div className="map-wrapper">
            <SeatingMap
              venue={venue}
              selectedSeatIds={selectedIds}
              onSeatClick={handleSeatClick}
              focusedSeatId={focusedId}
              onSeatFocus={setFocusedId}
              maxSeats={MAX_SEATS}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

