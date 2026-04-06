import { useState } from 'react';
import { ArrowLeft, RefreshCw, Edit3, Share2, MapPin, Utensils, DollarSign, Package, ChevronDown, ChevronUp } from 'lucide-react';

export default function ItineraryScreen({ tripData, itinerary, onBack, onReplan }) {
  const [expandedDay, setExpandedDay] = useState(0);
  const [activeTab, setActiveTab] = useState('itinerary');

  if (!itinerary) return null;

  const { destination, days, type, budget, dayPlans, budgetTips, packingList } = itinerary;

  const TABS = [
    { id: 'itinerary', label: '📅 Days' },
    { id: 'food',      label: '🍜 Food' },
    { id: 'budget',    label: '💰 Budget' },
    { id: 'packing',   label: '🎒 Packing' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#F3F3F3' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(145deg,#0a3d52,#1CA9C9)',
        padding: '54px 20px 24px',
        borderBottomLeftRadius: 28, borderBottomRightRadius: 28,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -40, right: -40,
          width: 180, height: 180, borderRadius: '50%',
          background: 'rgba(167,239,255,0.1)',
        }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <button onClick={onBack} style={{
            width: 40, height: 40, borderRadius: 13,
            background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>
            <ArrowLeft size={20} color="white" />
          </button>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontWeight: 500 }}>Your AI Itinerary ✨</p>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: 'white', lineHeight: 1.2 }}>{destination}</h1>
          </div>
          <button onClick={() => {}} style={{
            width: 40, height: 40, borderRadius: 13,
            background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>
            <Share2 size={18} color="white" />
          </button>
        </div>

        {/* Trip meta */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            `📅 ${days} Days`,
            `🧳 ${type ? type.charAt(0).toUpperCase() + type.slice(1) : 'Solo'}`,
            `💰 ${budget ? budget.charAt(0).toUpperCase() + budget.slice(1) : 'Balanced'}`,
          ].map(tag => (
            <span key={tag} style={{
              background: 'rgba(255,255,255,0.15)', color: 'white',
              fontSize: 12, fontWeight: 600, padding: '5px 12px', borderRadius: 20,
              border: '1px solid rgba(255,255,255,0.2)',
            }}>{tag}</span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        background: 'white', padding: '0 16px',
        borderBottom: '1px solid #e8e8e8',
        display: 'flex', gap: 0,
        overflowX: 'auto', scrollbarWidth: 'none',
      }}>
        {TABS.map(({ id, label }) => (
          <button key={id} onClick={() => setActiveTab(id)} style={{
            padding: '14px 14px 12px', border: 'none', background: 'none',
            cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600,
            color: activeTab === id ? '#1CA9C9' : '#9a9a9a',
            borderBottom: `2.5px solid ${activeTab === id ? '#1CA9C9' : 'transparent'}`,
            whiteSpace: 'nowrap', transition: 'all 0.2s',
          }}>{label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 0', scrollbarWidth: 'none' }}>

        {activeTab === 'itinerary' && (
          <div style={{ paddingBottom: 100 }}>
            {dayPlans.map((plan, idx) => (
              <DayCard
                key={plan.day} plan={plan}
                expanded={expandedDay === idx}
                onToggle={() => setExpandedDay(expandedDay === idx ? -1 : idx)}
              />
            ))}
            {parseInt(days) > 7 && (
              <div style={{
                background: 'white', borderRadius: 18, padding: '16px 18px',
                textAlign: 'center', color: '#9a9a9a', fontSize: 14,
                border: '2px dashed #e8e8e8',
              }}>
                + {parseInt(days) - 7} more days will follow a similar pattern
              </div>
            )}
          </div>
        )}

        {activeTab === 'food' && (
          <div style={{ paddingBottom: 100 }}>
            <p style={{ fontSize: 14, color: '#9a9a9a', marginBottom: 20 }}>
              Curated food picks for your {budget} budget in {destination}
            </p>
            {dayPlans.map(plan => (
              <div key={plan.day} style={{ background: 'white', borderRadius: 18, padding: '16px', marginBottom: 12 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: '#1a1a2e', marginBottom: 12 }}>
                  🗓 Day {plan.day}
                </div>
                {plan.food.map((f, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 0', borderBottom: i < plan.food.length - 1 ? '1px solid #f3f3f3' : 'none',
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 12,
                      background: '#A7EFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                    }}>🍽️</div>
                    <span style={{ fontSize: 14, color: '#595959' }}>{f}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'budget' && (
          <div style={{ paddingBottom: 100 }}>
            <div style={{
              background: 'linear-gradient(135deg,#1CA9C9,#0d8fac)',
              borderRadius: 20, padding: '20px', marginBottom: 20,
            }}>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>Budget Mode</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'white' }}>
                {budget ? budget.charAt(0).toUpperCase() + budget.slice(1) : 'Balanced'} Travel
              </div>
            </div>
            <div style={{ background: 'white', borderRadius: 20, padding: '20px' }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: '#1a1a2e', marginBottom: 16 }}>💡 Money-Saving Tips</div>
              {budgetTips.map((tip, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: i < budgetTips.length - 1 ? '1px solid #f3f3f3' : 'none' }}>
                  <div style={{ width: 28, height: 28, background: '#A7EFFF', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>💡</div>
                  <span style={{ fontSize: 14, color: '#595959', lineHeight: 1.5 }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'packing' && (
          <div style={{ paddingBottom: 100 }}>
            <p style={{ fontSize: 14, color: '#9a9a9a', marginBottom: 20 }}>
              Everything you need for a {days}-day trip to {destination}
            </p>
            <div style={{ background: 'white', borderRadius: 20, padding: '20px' }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: '#1a1a2e', marginBottom: 16 }}>🎒 Packing List</div>
              {packingList.map((item, i) => (
                <PackingItem key={i} item={item} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Sticky action bar */}
      <div style={{
        padding: '12px 20px 20px',
        background: 'white',
        borderTop: '1px solid #e8e8e8',
        display: 'flex', gap: 12,
      }}>
        <button onClick={onReplan} style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 8, padding: '14px', borderRadius: 18,
          background: '#f3f3f3', border: 'none', cursor: 'pointer',
          fontWeight: 600, fontSize: 14, color: '#595959', fontFamily: 'inherit',
        }}>
          <RefreshCw size={16} /> Regenerate
        </button>
        <button onClick={onReplan} style={{
          flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 8, padding: '14px', borderRadius: 18,
          background: 'linear-gradient(135deg,#1CA9C9,#0d8fac)',
          border: 'none', cursor: 'pointer',
          fontWeight: 700, fontSize: 15, color: 'white', fontFamily: 'inherit',
          boxShadow: '0 4px 16px rgba(28,169,201,0.35)',
        }}>
          <Edit3 size={16} /> Edit Trip
        </button>
      </div>
    </div>
  );
}

function DayCard({ plan, expanded, onToggle }) {
  return (
    <div style={{
      background: 'white', borderRadius: 20, marginBottom: 12, overflow: 'hidden',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%', display: 'flex', alignItems: 'center',
          padding: '16px 18px', background: 'none', border: 'none',
          cursor: 'pointer', fontFamily: 'inherit',
        }}
      >
        <div style={{
          width: 44, height: 44, borderRadius: 14,
          background: expanded ? 'linear-gradient(135deg,#1CA9C9,#0d8fac)' : '#A7EFFF',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: 14,
          color: expanded ? 'white' : '#1CA9C9',
          flexShrink: 0, marginRight: 14,
        }}>D{plan.day}</div>
        <div style={{ flex: 1, textAlign: 'left' }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: '#1a1a2e' }}>Day {plan.day}</div>
          <div style={{ fontSize: 12, color: '#9a9a9a', marginTop: 2 }}>3 activities planned</div>
        </div>
        {expanded ? <ChevronUp size={18} color="#9a9a9a" /> : <ChevronDown size={18} color="#9a9a9a" />}
      </button>

      {expanded && (
        <div style={{ padding: '0 18px 18px', borderTop: '1px solid #f3f3f3' }}>
          {[
            { time: '🌅 Morning',   text: plan.morning },
            { time: '☀️ Afternoon', text: plan.afternoon },
            { time: '🌙 Evening',   text: plan.evening },
          ].map(({ time, text }) => (
            <div key={time} style={{ paddingTop: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#1CA9C9', marginBottom: 4 }}>{time}</div>
              <div style={{
                background: '#f8f9fa', borderRadius: 12, padding: '12px 14px',
                fontSize: 14, color: '#595959', lineHeight: 1.5,
              }}>{text}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PackingItem({ item }) {
  const [checked, setChecked] = useState(false);
  return (
    <div
      onClick={() => setChecked(!checked)}
      style={{
        display: 'flex', alignItems: 'center', gap: 14,
        padding: '12px 0', borderBottom: '1px solid #f3f3f3', cursor: 'pointer',
      }}
    >
      <div style={{
        width: 24, height: 24, borderRadius: 8,
        border: `2px solid ${checked ? '#1CA9C9' : '#e8e8e8'}`,
        background: checked ? '#1CA9C9' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, transition: 'all 0.2s',
      }}>
        {checked && <span style={{ color: 'white', fontSize: 12 }}>✓</span>}
      </div>
      <span style={{ fontSize: 14, color: checked ? '#9a9a9a' : '#595959', textDecoration: checked ? 'line-through' : 'none' }}>
        {item}
      </span>
    </div>
  );
}
