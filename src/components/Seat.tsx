import React from 'react';
import { Seat as SeatType, SeatStatus } from '../types';

interface SeatProps {
  seat: SeatType;
  sectionLabel: string;
  rowIndex: number;
  isSelected: boolean;
  isFocused: boolean;
  onClick: (seatId: string) => void;
  onFocus: (seatId: string) => void;
  onBlur: () => void;
  onKeyDown: (event: React.KeyboardEvent, seatId: string) => void;
  disabled: boolean;
}

const colors: Record<SeatStatus, string> = {
  available: '#10b981',
  reserved: '#f59e0b',
  sold: '#ef4444',
  held: '#6b7280',
};

export const Seat = React.forwardRef<SVGGElement, SeatProps>(({
  seat,
  sectionLabel,
  rowIndex,
  isSelected,
  isFocused,
  onClick,
  onFocus,
  onBlur,
  onKeyDown,
  disabled,
}, ref) => {
  const canClick = seat.status === 'available' && !disabled;
  
  let fill = colors[seat.status];
  if (isSelected) fill = '#3b82f6';
  else if (isFocused) fill = '#60a5fa';

  const handleClick = () => {
    if (canClick) onClick(seat.id);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (canClick) onKeyDown(e, seat.id);
  };

  const ariaText = `${sectionLabel}, Row ${rowIndex}, Seat ${seat.col}, ${seat.status}`;

  return (
    <g
      ref={ref}
      role="button"
      tabIndex={canClick ? 0 : -1}
      aria-label={ariaText}
      onClick={handleClick}
      onFocus={() => onFocus(seat.id)}
      onBlur={onBlur}
      onKeyDown={handleKey}
      style={{ cursor: canClick ? 'pointer' : 'default', outline: 'none' }}
    >
      <rect
        x={seat.x - 10}
        y={seat.y - 10}
        width={20}
        height={20}
        rx={3}
        fill={fill}
        stroke={isFocused || isSelected ? '#1e40af' : '#374151'}
        strokeWidth={isFocused || isSelected ? 2.5 : 1}
        opacity={canClick ? 1 : 0.5}
      />
      {isSelected && (
        <text x={seat.x} y={seat.y + 5} textAnchor="middle" fontSize="12" fill="white" fontWeight="bold">
          ✓
        </text>
      )}
    </g>
  );
});

Seat.displayName = 'Seat';

