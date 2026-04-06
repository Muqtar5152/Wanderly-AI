import { Bookmark, Plus } from 'lucide-react';
import BottomNav from '../components/BottomNav';

const SAVED = [
  { id: 1, name: 'Tokyo Dream', destination: 'Tokyo, Japan', days: 7, budget: 'Balanced', emoji: '⛩️', gradient: 'linear-gradient(135deg,#f953c6,#b91d73)' },
  { id: 2, name: 'Bali Escape', destination: 'Bali, Indonesia', days: 5, budget: 'Budget', emoji: '🌴', gradient: 'linear-gradient(135deg,#56ab2f,#a8e063)' },
];

export default function SavedScreen({ activeNav, onNavChange, onPlanTrip }) {
  return (
    <>
      <div className="screen">
        <div style={{ background: 'linear-gradient(145deg,#0a3d52,#1CA9C9)', padding: '54px 20px 28px', borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'white' }}>Saved Trips 🔖</h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>Your favourite itineraries</p>
        </div>

        <div className="screen-content" style={{ paddingTop: 24 }}>
          {SAVED.length === 0 ? (
            <EmptyState onPlanTrip={onPlanTrip} />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {SAVED.map(trip => (
                <div key={trip.id} style={{
                  background: 'white', borderRadius: 20, overflow: 'hidden',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)', cursor: 'pointer',
                }}>
                  <div style={{ height: 100, background: trip.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>
                    {trip.emoji}
                  </div>
                  <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 16, color: '#1a1a2e' }}>{trip.name}</div>
                      <div style={{ fontSize: 13, color: '#9a9a9a', marginTop: 3 }}>📍 {trip.destination}</div>
                      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                        <span style={{ fontSize: 11, fontWeight: 600, background: '#A7EFFF', color: '#0d8fac', padding: '3px 10px', borderRadius: 20 }}>📅 {trip.days} Days</span>
                        <span style={{ fontSize: 11, fontWeight: 600, background: '#f3f3f3', color: '#595959', padding: '3px 10px', borderRadius: 20 }}>💰 {trip.budget}</span>
                      </div>
                    </div>
                    <Bookmark size={20} color="#1CA9C9" fill="#1CA9C9" />
                  </div>
                </div>
              ))}
              <button onClick={onPlanTrip} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                padding: '16px', borderRadius: 20, border: '2px dashed #1CA9C9',
                background: 'rgba(28,169,201,0.05)', cursor: 'pointer',
                fontWeight: 600, fontSize: 15, color: '#1CA9C9', fontFamily: 'inherit',
              }}>
                <Plus size={20} /> Plan a New Trip
              </button>
            </div>
          )}
        </div>
      </div>
      <BottomNav activeNav={activeNav} onNavChange={onNavChange} />
    </>
  );
}

function EmptyState({ onPlanTrip }) {
  return (
    <div style={{ textAlign: 'center', paddingTop: 60, paddingBottom: 40 }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>🗺️</div>
      <div style={{ fontWeight: 700, fontSize: 20, color: '#1a1a2e', marginBottom: 8 }}>No saved trips yet</div>
      <div style={{ fontSize: 14, color: '#9a9a9a', marginBottom: 28 }}>Plan your first trip and save it here</div>
      <button className="btn btn-primary" style={{ maxWidth: 220, margin: '0 auto' }} onClick={onPlanTrip}>
        Start Planning ✨
      </button>
    </div>
  );
}
