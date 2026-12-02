import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 09: LIFTING STATE UP & SIBLING COMPONENT SYNC
// Full Working App: Cinema Seat Picker (Sibling A) + Checkout Summary (Sibling B)
//
// 📌 WHAT TO NOTICE IN THIS CODE:
// 1. <SeatGrid /> and <CheckoutSummary /> are SIBLINGS — they cannot talk directly!
// 2. So we LIFTED `selectedSeats` state UP into their Parent <Mod09_MovieBookingApp />.
// 3. Clicking a seat in Sibling A calls `onToggleSeat` -> updates Parent state ->
//    Parent passes new `selectedSeats` down to Sibling B automatically!
// ============================================================================

const ALL_SEATS = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6'];
const SEAT_PRICE = 200;

// Sibling Component A: Seat Picker
const SeatGrid: React.FC<{
  selectedSeats: string[];
  onToggleSeat: (seat: string) => void;
}> = ({ selectedSeats, onToggleSeat }) => {
  return (
    <div
      style={{
        backgroundColor: '#f8fafc',
        border: '1px solid #cbd5e1',
        borderRadius: '10px',
        padding: '16px'
      }}
    >
      <div style={{ fontSize: '12px', fontWeight: 800, color: '#2563eb', marginBottom: '10px' }}>
        SIBLING A: &lt;SeatGrid /&gt; (Click seats to select)
      </div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {ALL_SEATS.map((seat) => {
          const isSelected = selectedSeats.includes(seat);
          return (
            <button
              key={seat}
              onClick={() => onToggleSeat(seat)}
              style={{
                width: '54px',
                height: '44px',
                borderRadius: '8px',
                border: `2px solid ${isSelected ? '#16a34a' : '#94a3b8'}`,
                backgroundColor: isSelected ? '#16a34a' : '#ffffff',
                color: isSelected ? '#ffffff' : '#0f172a',
                fontWeight: 800,
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              {seat}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Sibling Component B: Live Checkout Summary
const CheckoutSummary: React.FC<{
  selectedSeats: string[];
  onClear: () => void;
}> = ({ selectedSeats, onClear }) => {
  const total = selectedSeats.length * SEAT_PRICE;

  return (
    <div
      style={{
        backgroundColor: '#0f172a',
        color: '#ffffff',
        borderRadius: '10px',
        padding: '16px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}
    >
      <div>
        <div style={{ fontSize: '12px', fontWeight: 800, color: '#38bdf8', marginBottom: '4px' }}>
          SIBLING B: &lt;CheckoutSummary /&gt; (Synced via Parent!)
        </div>
        <div style={{ fontSize: '14px' }}>
          Selected Seats:{' '}
          <strong style={{ color: '#4ade80' }}>
            {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
          </strong>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ fontSize: '20px', fontWeight: 800, color: '#fbbf24' }}>
          ₹{total}
        </div>
        {selectedSeats.length > 0 && (
          <button
            onClick={onClear}
            style={{
              padding: '7px 12px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: '#dc2626',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            Clear Seats
          </button>
        )}
      </div>
    </div>
  );
};

// Parent Component Holding Lifted State
export const Mod09_MovieBookingApp: React.FC = () => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>(['A1']);

  const handleToggleSeat = (seat: string) => {
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <SeatGrid selectedSeats={selectedSeats} onToggleSeat={handleToggleSeat} />
      <CheckoutSummary
        selectedSeats={selectedSeats}
        onClear={() => setSelectedSeats([])}
      />
    </div>
  );
};
