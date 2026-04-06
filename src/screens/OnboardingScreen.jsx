import { useEffect, useState } from 'react';
import { Plane, MapPin, Star } from 'lucide-react';

export default function OnboardingScreen({ onStart }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh',
        background: 'linear-gradient(160deg, #0d2137 0%, #0a3d52 40%, #1CA9C9 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: -80, right: -80,
        width: 300, height: 300,
        background: 'rgba(167,239,255,0.08)',
        borderRadius: '50%',
        filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'absolute', bottom: 120, left: -60,
        width: 250, height: 250,
        background: 'rgba(28,169,201,0.15)',
        borderRadius: '50%',
        filter: 'blur(50px)',
      }} />

      {/* Floating cards (decorative) */}
      <div style={{
        position: 'absolute', top: 80, right: 28,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-20px)',
        transition: 'all 0.8s ease 0.6s',
      }}>
        <FloatingCard emoji="🏔️" label="Patagonia" sub="Adventure" delay="0s" />
      </div>
      <div style={{
        position: 'absolute', top: 200, left: 20,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.8s ease 0.9s',
      }}>
        <FloatingCard emoji="🌴" label="Bali" sub="Culture" delay="0.3s" />
      </div>
      <div style={{
        position: 'absolute', top: 310, right: 24,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.8s ease 1.1s',
      }}>
        <FloatingCard emoji="🗼" label="Paris" sub="Romantic" delay="0.6s" />
      </div>

      {/* Logo area */}
      <div style={{
        paddingTop: 70,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-16px)',
        transition: 'all 0.7s ease 0.2s',
      }}>
        <div style={{
          width: 72, height: 72,
          background: 'rgba(255,255,255,0.15)',
          borderRadius: 22,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(10px)',
          border: '1.5px solid rgba(255,255,255,0.2)',
          marginBottom: 16,
          animation: 'float 3s ease-in-out infinite',
        }}>
          <Plane size={34} color="white" strokeWidth={1.8} />
        </div>
        <span style={{
          fontSize: 13, fontWeight: 600, letterSpacing: 4,
          color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase',
        }}>Wanderly</span>
      </div>

      {/* Hero text */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '0 28px 48px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'all 0.7s ease 0.4s',
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.07)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 28,
          padding: '32px 28px 28px',
        }}>
          <h1 style={{
            fontSize: 36, fontWeight: 800, lineHeight: 1.15,
            color: 'white', marginBottom: 14,
          }}>
            Your Journey<br />Starts Here ✈️
          </h1>
          <p style={{
            fontSize: 16, color: 'rgba(255,255,255,0.7)',
            lineHeight: 1.6, marginBottom: 32,
          }}>
            Plan personalized trips effortlessly with AI — tailored just for you.
          </p>

          {/* Trust row */}
          <div style={{ display: 'flex', gap: 20, marginBottom: 28 }}>
            {[['🌍', '50+ Countries'], ['⚡', 'AI Powered'], ['🎯', 'Personalized']].map(([icon, text]) => (
              <div key={text} style={{ textAlign: 'center', flex: 1 }}>
                <div style={{ fontSize: 22 }}>{icon}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', fontWeight: 500, marginTop: 4 }}>{text}</div>
              </div>
            ))}
          </div>

          <button
            className="btn btn-primary"
            style={{
              background: 'white',
              color: '#1CA9C9',
              fontSize: 16,
              fontWeight: 700,
              padding: '18px',
              borderRadius: 20,
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
            }}
            onClick={onStart}
          >
            Get Started →
          </button>

          <p style={{ textAlign: 'center', marginTop: 16, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
            Free to use · No sign-up required
          </p>
        </div>
      </div>
    </div>
  );
}

function FloatingCard({ emoji, label, sub, delay }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.12)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(255,255,255,0.18)',
      borderRadius: 16,
      padding: '10px 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      animation: `float 3s ease-in-out ${delay} infinite`,
    }}>
      <span style={{ fontSize: 26 }}>{emoji}</span>
      <div>
        <div style={{ fontWeight: 700, fontSize: 13, color: 'white' }}>{label}</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{sub}</div>
      </div>
    </div>
  );
}
