import { useEffect, useRef, useState } from 'react';
import { MapPin, Star } from 'lucide-react';

const DESTINATIONS = [
  { id: 1, name: 'Santorini', country: 'Greece', rating: 4.9, tag: 'Romantic', emoji: '🏛️', gradient: 'linear-gradient(135deg, #1CB5E0, #000851)' },
  { id: 2, name: 'Bali', country: 'Indonesia', rating: 4.8, tag: 'Tropical', emoji: '🌴', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
  { id: 3, name: 'Tokyo', country: 'Japan', rating: 4.9, tag: 'Culture', emoji: '⛩️', gradient: 'linear-gradient(135deg, #f953c6, #b91d73)' },
  { id: 4, name: 'Paris', country: 'France', rating: 4.7, tag: 'Classic', emoji: '🗼', gradient: 'linear-gradient(135deg, #4568DC, #B06AB3)' },
  { id: 5, name: 'Maldives', country: 'Indian Ocean', rating: 5.0, tag: 'Luxury', emoji: '🏝️', gradient: 'linear-gradient(135deg, #00b4db, #0083b0)' },
  { id: 6, name: 'Machu Picchu', country: 'Peru', rating: 4.8, tag: 'Adventure', emoji: '🏔️', gradient: 'linear-gradient(135deg, #11998e, #38ef7d)' },
];

export default function DestinationCard({ dest, onClick }) {
  return (
    <div
      className="card card-elevated"
      style={{
        minWidth: 160,
        cursor: 'pointer',
        flexShrink: 0,
        transition: 'transform 0.2s ease',
      }}
      onClick={() => onClick && onClick(dest)}
      onTouchStart={e => e.currentTarget.style.transform = 'scale(0.97)'}
      onTouchEnd={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div
        style={{
          height: 110,
          background: dest.gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 44,
          position: 'relative',
        }}
      >
        {dest.emoji}
        <span style={{
          position: 'absolute',
          top: 8,
          right: 8,
          background: 'rgba(255,107,107,0.9)',
          color: 'white',
          fontSize: 10,
          fontWeight: 700,
          padding: '3px 8px',
          borderRadius: 20,
        }}>{dest.tag}</span>
      </div>
      <div style={{ padding: '10px 12px' }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: '#1a1a2e' }}>{dest.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: '#9a9a9a', fontSize: 11 }}>
            <MapPin size={11} />
            {dest.country}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: '#f4a261', fontSize: 12, fontWeight: 600 }}>
            <Star size={11} fill="#f4a261" />
            {dest.rating}
          </div>
        </div>
      </div>
    </div>
  );
}

export { DESTINATIONS };
