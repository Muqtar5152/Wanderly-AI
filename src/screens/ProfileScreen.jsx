import { User, Settings, CreditCard, HelpCircle, LogOut, ChevronRight, Bell, Shield } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function ProfileScreen({ activeNav, onNavChange }) {
  const MENU_SECTIONS = [
    {
      title: 'Personal',
      items: [
        { id: 'account', icon: User, label: 'Account Information', color: '#1CA9C9' },
        { id: 'payment', icon: CreditCard, label: 'Payment Methods', color: '#f4a261' },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { id: 'notifications', icon: Bell, label: 'Notifications', color: '#FF6B6B' },
        { id: 'privacy', icon: Shield, label: 'Privacy Settings', color: '#4caf50' },
        { id: 'settings', icon: Settings, label: 'App Settings', color: '#9a9a9a' },
      ],
    },
    {
      title: 'Support',
      items: [
        { id: 'help', icon: HelpCircle, label: 'Help & Support', color: '#9c27b0' },
      ],
    },
  ];

  return (
    <>
      <div className="screen">
        <div style={{
          background: 'linear-gradient(145deg, #0a3d52, #1CA9C9)',
          padding: '60px 20px 40px',
          borderBottomLeftRadius: 36,
          borderBottomRightRadius: 36,
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}>
          {/* Decorative blobs */}
          <div style={{
            position: 'absolute', top: -50, left: -50,
            width: 200, height: 200,
            background: 'rgba(167,239,255,0.1)',
            borderRadius: '50%',
          }} />

          {/* Avatar */}
          <div style={{
            width: 90, height: 90,
            borderRadius: '50%',
            background: 'white',
            padding: 4,
            marginBottom: 16,
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            position: 'relative',
          }}>
            <div style={{
              width: '100%', height: '100%',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f3f3f3, #e8e8e8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 36
            }}>
              🧑‍💻
            </div>
            {/* Online indicator */}
            <div style={{
              position: 'absolute', bottom: 4, right: 4,
              width: 14, height: 14,
              borderRadius: '50%', background: '#4caf50',
              border: '2px solid white'
            }} />
          </div>

          <h1 style={{ fontSize: 22, fontWeight: 800, color: 'white', marginBottom: 4 }}>Alex Traveler</h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>alex@example.com</p>

          {/* Stats Bar */}
          <div style={{
            display: 'flex', gap: 24, marginTop: 24,
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(10px)',
            padding: '14px 28px',
            borderRadius: 24,
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            {[
              { label: 'Trips', val: '5' },
              { label: 'Saved', val: '12' },
              { label: 'Reviews', val: '8' }
            ].map(stat => (
              <div key={stat.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: 'white' }}>{stat.val}</span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="screen-content" style={{ paddingTop: 24, paddingBottom: 100 }}>
          {MENU_SECTIONS.map((section, idx) => (
            <div key={idx} style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#9a9a9a', marginBottom: 12, paddingLeft: 8, textTransform: 'uppercase', letterSpacing: 1 }}>
                {section.title}
              </div>
              <div style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.03)' }}>
                {section.items.map((item, i) => (
                  <button
                    key={item.id}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '16px 20px', background: 'none', border: 'none', cursor: 'pointer',
                      borderBottom: i < section.items.length - 1 ? '1px solid #f3f3f3' : 'none',
                      fontFamily: 'inherit'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div style={{
                        width: 38, height: 38, borderRadius: 12,
                        background: `${item.color}15`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <item.icon size={18} color={item.color} strokeWidth={2.5} />
                      </div>
                      <span style={{ fontSize: 15, fontWeight: 600, color: '#1a1a2e' }}>{item.label}</span>
                    </div>
                    <ChevronRight size={18} color="#9a9a9a" />
                  </button>
                ))}
              </div>
            </div>
          ))}

          <button style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            padding: '16px', borderRadius: 20, background: 'rgba(255,107,107,0.1)',
            border: 'none', cursor: 'pointer',
            color: '#FF6B6B', fontWeight: 700, fontSize: 15, fontFamily: 'inherit'
          }}>
            <LogOut size={18} />
            Log Out
          </button>
        </div>
      </div>
      <BottomNav activeNav={activeNav} onNavChange={onNavChange} />
    </>
  );
}
