import { useEffect, useState } from 'react';
import { Plane } from 'lucide-react';

const MESSAGES = [
  'Scanning the globe for perfect spots...',
  'Consulting AI travel experts...',
  'Curating your day-by-day plan...',
  'Adding food & culture stops...',
  'Packing your bags virtually...',
  'Almost ready — finalizing details...',
];

export default function LoadingScreen({ onDone, tripData }) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex(i => (i + 1) % MESSAGES.length);
    }, 900);
    const progInterval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(progInterval); return 100; }
        return p + 2;
      });
    }, 100);
    const done = setTimeout(() => {
      clearInterval(msgInterval);
      clearInterval(progInterval);
      onDone && onDone();
    }, 5200);
    return () => { clearInterval(msgInterval); clearInterval(progInterval); clearTimeout(done); };
  }, []);

  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(160deg,#0a152e 0%,#0a3d52 50%,#1CA9C9 100%)',
      padding: '40px 32px', minHeight: '100dvh', position: 'relative', overflow: 'hidden',
    }}>
      {[0,1,2].map(i => (
        <div key={i} style={{
          position: 'absolute', width: 200 + i*80, height: 200 + i*80,
          borderRadius: '50%', background: 'rgba(167,239,255,0.04)',
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          animation: `pulse ${2+i*0.5}s ease-in-out ${i*0.3}s infinite`,
        }} />
      ))}
      <div style={{
        width: 96, height: 96,
        background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(20px)',
        border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: 28,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 36, animation: 'float 2.5s ease-in-out infinite',
      }}>
        <Plane size={44} color="white" strokeWidth={1.5} />
      </div>
      <h2 style={{ fontSize: 26, fontWeight: 800, color: 'white', marginBottom: 10, textAlign: 'center' }}>
        Planning your trip with AI ✨
      </h2>
      {tripData?.destination && (
        <div style={{
          background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: 20, padding: '8px 20px', marginBottom: 32,
          fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.85)',
        }}>
          📍 {tripData.destination} · {tripData.days} days
        </div>
      )}
      <div style={{ width: '100%', maxWidth: 300, marginBottom: 20 }}>
        <div style={{ height: 6, background: 'rgba(255,255,255,0.15)', borderRadius: 20, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: 'linear-gradient(90deg,#A7EFFF,white)',
            borderRadius: 20, transition: 'width 0.15s ease',
          }} />
        </div>
        <div style={{ textAlign: 'right', marginTop: 6, fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>
          {Math.round(progress)}%
        </div>
      </div>
      <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', textAlign: 'center', fontStyle: 'italic' }}>
        {MESSAGES[msgIndex]}
      </p>
      <div style={{ display: 'flex', gap: 10, marginTop: 32 }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: 10, height: 10, borderRadius: '50%',
            background: 'rgba(167,239,255,0.8)',
            animation: `dotPulse 1.4s ease-in-out ${i*0.2}s infinite`,
          }} />
        ))}
      </div>
    </div>
  );
}
