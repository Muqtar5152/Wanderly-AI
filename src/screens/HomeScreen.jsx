import { useState } from 'react';
import { Search, Bell, ChevronRight, Flame, TrendingUp } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import DestinationCard, { DESTINATIONS } from '../components/DestinationCard';

const QUICK_TYPES = [
  { id: 'solo',    label: 'Solo',    emoji: '🧳' },
  { id: 'couple',  label: 'Couple',  emoji: '💑' },
  { id: 'family',  label: 'Family',  emoji: '👨‍👩‍👧' },
  { id: 'friends', label: 'Friends', emoji: '👯' },
];

const TRENDING = [
  { id: 7,  name: 'Kyoto', country: 'Japan',  tag: 'Trending 🔥', emoji: '🎋', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
  { id: 8,  name: 'Amalfi', country: 'Italy', tag: 'Hot Pick',    emoji: '🌊', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
  { id: 9,  name: 'Dubai',  country: 'UAE',   tag: 'Luxury',      emoji: '🏙️', gradient: 'linear-gradient(135deg, #f7971e, #ffd200)' },
];

export default function HomeScreen({ onPlanTrip, activeNav, onNavChange }) {
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState(null);

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) onPlanTrip();
  };

  return (
    <>
      <div className="screen">
        {/* Header */}
        <div style={{
          background: 'linear-gradient(145deg, #0a3d52, #1CA9C9)',
          padding: '54px 20px 28px',
          borderBottomLeftRadius: 32,
          borderBottomRightRadius: 32,
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -40, right: -40,
            width: 180, height: 180,
            background: 'rgba(167,239,255,0.15)',
            borderRadius: '50%',
          }} />
          <div style={{
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', marginBottom: 22,
          }}>
            <div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', fontWeight: 500 }}>Good morning 👋</p>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: 'white', lineHeight: 1.2, marginTop: 2 }}>
                Where do you<br />want to go?
              </h1>
            </div>
            <button style={{
              width: 44, height: 44,
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
            }}>
              <Bell size={20} color="white" />
            </button>
          </div>

          {/* Search */}
          <div style={{ position: 'relative' }}>
            <Search
              size={18} color="#9a9a9a"
              style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              className="input"
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={handleSearch}
              placeholder="Search destinations..."
              style={{ paddingLeft: 44, borderRadius: 16, background: 'white', border: 'none' }}
            />
          </div>
        </div>

        <div className="screen-content" style={{ paddingTop: 24 }}>

          {/* Quick Types */}
          <div style={{ marginBottom: 28 }}>
            <div className="section-header">
              <span style={{ fontWeight: 700, fontSize: 16, color: '#1a1a2e' }}>Travel with</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {QUICK_TYPES.map(({ id, label, emoji }) => (
                <button
                  key={id}
                  className={`chip ${selectedType === id ? 'chip-selected' : 'chip-default'}`}
                  style={{ flex: 1, flexDirection: 'column', gap: 6, padding: '12px 8px', borderRadius: 16 }}
                  onClick={() => setSelectedType(selectedType === id ? null : id)}
                >
                  <span style={{ fontSize: 24 }}>{emoji}</span>
                  <span style={{ fontSize: 12 }}>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Plan Trip CTA */}
          <div
            style={{
              background: 'linear-gradient(135deg, #1CA9C9, #0d8fac)',
              borderRadius: 22,
              padding: '20px',
              marginBottom: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              boxShadow: '0 6px 24px rgba(28,169,201,0.3)',
            }}
            onClick={onPlanTrip}
          >
            <div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>AI Trip Planner</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: 'white', marginTop: 4 }}>Build My Itinerary ✨</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>Personalized in seconds</div>
            </div>
            <div style={{
              width: 52, height: 52,
              background: 'rgba(255,255,255,0.2)',
              borderRadius: 16,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <ChevronRight size={28} color="white" />
            </div>
          </div>

          {/* Recommended */}
          <div style={{ marginBottom: 28 }}>
            <div className="section-header">
              <span style={{ fontWeight: 700, fontSize: 16, color: '#1a1a2e' }}>Recommended</span>
              <button style={{ fontSize: 13, color: '#1CA9C9', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>See all</button>
            </div>
            <div className="scroll-row">
              {DESTINATIONS.map(dest => (
                <DestinationCard key={dest.id} dest={dest} onClick={onPlanTrip} />
              ))}
            </div>
          </div>

          {/* Trending */}
          <div style={{ marginBottom: 20 }}>
            <div className="section-header">
              <span style={{ fontWeight: 700, fontSize: 16, color: '#1a1a2e' }}>
                <Flame size={16} color="#FF6B6B" style={{ marginRight: 6, verticalAlign: 'middle' }} />
                Trending Trips
              </span>
              <button style={{ fontSize: 13, color: '#1CA9C9', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>See all</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {TRENDING.map(dest => (
                <TrendingCard key={dest.id} dest={dest} onClick={onPlanTrip} />
              ))}
            </div>
          </div>

        </div>
      </div>
      <BottomNav activeNav={activeNav} onNavChange={onNavChange} />
    </>
  );
}

function TrendingCard({ dest, onClick }) {
  return (
    <div
      className="card"
      style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', gap: 14, cursor: 'pointer' }}
      onClick={onClick}
    >
      <div style={{
        width: 56, height: 56, borderRadius: 16,
        background: dest.gradient,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 28, flexShrink: 0,
      }}>{dest.emoji}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 15, color: '#1a1a2e' }}>{dest.name}</div>
        <div style={{ fontSize: 12, color: '#9a9a9a', marginTop: 2 }}>{dest.country}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
        <span style={{
          fontSize: 10, fontWeight: 700, padding: '4px 10px',
          background: 'rgba(255,107,107,0.1)', color: '#FF6B6B',
          borderRadius: 20,
        }}>{dest.tag}</span>
        <TrendingUp size={14} color="#1CA9C9" />
      </div>
    </div>
  );
}
