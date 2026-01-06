import React from 'react';
import { SeatWithDetails } from '../types';

// price lookup - would come from API in real app
const prices: Record<number, number> = { 1: 150, 2: 100, 3: 50 };

interface SeatDetailsProps {
  seat: SeatWithDetails | null;
}

export const SeatDetails: React.FC<SeatDetailsProps> = ({ seat }) => {
  if (!seat) {
    return (
      <div className="details-box">
        <p className="placeholder">Hover or click a seat to see details</p>
      </div>
    );
  }

  const price = prices[seat.priceTier] || 0;
  const statusText = {
    available: 'Available',
    reserved: 'Reserved',
    sold: 'Sold',
    held: 'Held',
  }[seat.status];

  return (
    <div className="details-box">
      <h3>Seat Info</h3>
      <div className="details-grid">
        <div className="detail-row">
          <span className="label">Section</span>
          <span className="value">{seat.sectionLabel}</span>
        </div>
        <div className="detail-row">
          <span className="label">Row</span>
          <span className="value">{seat.rowIndex}</span>
        </div>
        <div className="detail-row">
          <span className="label">Seat</span>
          <span className="value">{seat.col}</span>
        </div>
        <div className="detail-row">
          <span className="label">Price</span>
          <span className="value price">${price}</span>
        </div>
        <div className="detail-row">
          <span className="label">Status</span>
          <span className={`value badge badge-${seat.status}`}>{statusText}</span>
        </div>
      </div>
    </div>
  );
};

