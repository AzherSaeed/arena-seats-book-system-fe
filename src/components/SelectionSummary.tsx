import React from 'react';
import { SeatWithDetails } from '../types';

const prices: Record<number, number> = { 1: 150, 2: 100, 3: 50 };

interface SelectionSummaryProps {
  selectedSeats: SeatWithDetails[];
  maxSeats: number;
  onClearSelection: () => void;
}

export const SelectionSummary: React.FC<SelectionSummaryProps> = ({
  selectedSeats,
  maxSeats,
  onClearSelection,
}) => {
  const total = selectedSeats.reduce((sum, seat) => {
    return sum + (prices[seat.priceTier] || 0);
  }, 0);

  return (
    <div className="summary-box">
      <div className="summary-top">
        <h3>Your Seats</h3>
        <button
          onClick={onClearSelection}
          disabled={selectedSeats.length === 0}
          className="clear-btn"
        >
          Clear
        </button>
      </div>

      <div className="count-display">
        {selectedSeats.length} / {maxSeats} selected
        {selectedSeats.length >= maxSeats && (
          <span className="limit-msg"> (max reached)</span>
        )}
      </div>

      {selectedSeats.length > 0 && (
        <>
          <div className="seats-list">
            {selectedSeats.map((seat) => (
              <div key={seat.id} className="seat-item">
                <span>
                  {seat.sectionLabel} R{seat.rowIndex} S{seat.col}
                </span>
                <span className="seat-price">${prices[seat.priceTier] || 0}</span>
              </div>
            ))}
          </div>
          <div className="total-box">
            <span>Total:</span>
            <span className="total-amount">${total.toFixed(2)}</span>
          </div>
        </>
      )}
    </div>
  );
};

