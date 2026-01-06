import React, { useState, useRef, useEffect } from 'react';
import { Venue, SeatWithDetails } from '../types';
import { Seat as SeatComponent } from './Seat';

interface SeatingMapProps {
  venue: Venue;
  selectedSeatIds: Set<string>;
  onSeatClick: (seatId: string) => void;
  focusedSeatId: string | null;
  onSeatFocus: (seatId: string | null) => void;
  maxSeats: number;
}

export const SeatingMap: React.FC<SeatingMapProps> = ({
  venue,
  selectedSeatIds,
  onSeatClick,
  focusedSeatId,
  onSeatFocus,
  maxSeats,
}) => {
  const [seatsList, setSeatsList] = useState<SeatWithDetails[]>([]);
  const seatRefs = useRef<Map<string, SVGGElement>>(new Map());

  // build flat list of all seats
  useEffect(() => {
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
    setSeatsList(seats);
  }, [venue]);

  const handleKeyDown = (e: React.KeyboardEvent, seatId: string) => {
    const idx = seatsList.findIndex((s) => s.id === seatId);
    if (idx === -1) return;

    const available = seatsList.filter((s) => s.status === 'available');
    const availIdx = available.findIndex((s) => s.id === seatId);

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSeatClick(seatId);
      return;
    }

    let nextIdx = idx;
    const current = seatsList[idx];

    if (e.key === 'ArrowRight' && availIdx < available.length - 1) {
      e.preventDefault();
      nextIdx = seatsList.findIndex((s) => s.id === available[availIdx + 1].id);
    } else if (e.key === 'ArrowLeft' && availIdx > 0) {
      e.preventDefault();
      nextIdx = seatsList.findIndex((s) => s.id === available[availIdx - 1].id);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = seatsList.slice(idx + 1).find(
        (s) => s.col === current.col && s.sectionId === current.sectionId && s.status === 'available'
      );
      if (next) nextIdx = seatsList.findIndex((s) => s.id === next.id);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = seatsList
        .slice(0, idx)
        .reverse()
        .find(
          (s) => s.col === current.col && s.sectionId === current.sectionId && s.status === 'available'
        );
      if (prev) nextIdx = seatsList.findIndex((s) => s.id === prev.id);
    }

    if (nextIdx !== idx && nextIdx >= 0) {
      const el = seatRefs.current.get(seatsList[nextIdx].id);
      el?.focus();
    }
  };

  const handleClick = (seatId: string) => {
    const seat = seatsList.find((s) => s.id === seatId);
    if (seat?.status === 'available') {
      onSeatClick(seatId);
    }
  };

  const canSelectMore = selectedSeatIds.size < maxSeats;

  return (
    <div className="map-container">
      <svg
        width={venue.map.width}
        height={venue.map.height}
        viewBox={`0 0 ${venue.map.width} ${venue.map.height}`}
        className="venue-map"
        aria-label={`Seating map for ${venue.name}`}
      >
        {venue.sections.map((section) =>
          section.rows.map((row) =>
            row.seats.map((seat) => (
              <SeatComponent
                key={seat.id}
                ref={(el) => {
                  if (el) seatRefs.current.set(seat.id, el);
                  else seatRefs.current.delete(seat.id);
                }}
                seat={seat}
                sectionLabel={section.label}
                rowIndex={row.index}
                isSelected={selectedSeatIds.has(seat.id)}
                isFocused={focusedSeatId === seat.id}
                onClick={handleClick}
                onFocus={onSeatFocus}
                onBlur={() => onSeatFocus(null)}
                onKeyDown={handleKeyDown}
                disabled={!canSelectMore && !selectedSeatIds.has(seat.id)}
              />
            ))
          )
        )}
      </svg>
    </div>
  );
};

