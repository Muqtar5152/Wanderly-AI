import { useState } from 'react';
import { ArrowLeft, ChevronRight, MapPin, Calendar, Heart, DollarSign } from 'lucide-react';

const STEPS = ['Travel Type', 'Destination', 'Duration', 'Interests', 'Budget'];

const TRAVEL_TYPES = [
  { id: 'solo',        label: 'Solo',         emoji: '🧳', desc: 'Just me, myself & I' },
  { id: 'couple',      label: 'Couple',        emoji: '💑', desc: 'Romantic getaway' },
  { id: 'family',      label: 'Family',        emoji: '👨‍👩‍👧', desc: 'Fun for everyone' },
  { id: 'friends',     label: 'Friends',       emoji: '👯', desc: 'Squad adventures' },
  { id: 'business',    label: 'Business',      emoji: '💼', desc: 'Work + explore' },
  { id: 'backpacker',  label: 'Backpacker',    emoji: '🎒', desc: 'Free spirit' },
];

const INTERESTS = [
  { id: 'adventure',   label: 'Adventure',    emoji: '🧗' },
  { id: 'food',        label: 'Food & Drink', emoji: '🍜' },
  { id: 'culture',     label: 'Culture',      emoji: '🏛️' },
  { id: 'nature',      label: 'Nature',       emoji: '🌿' },
  { id: 'relaxation',  label: 'Relaxation',   emoji: '🧘' },
  { id: 'nightlife',   label: 'Nightlife',    emoji: '🎉' },
  { id: 'shopping',    label: 'Shopping',     emoji: '🛍️' },
  { id: 'wellness',    label: 'Wellness',     emoji: '💆' },
];

const BUDGETS = [
  { id: 'budget',    label: 'Budget',    sub: 'Under $50/day',   emoji: '💸', color: '#4caf50' },
  { id: 'balanced',  label: 'Balanced',  sub: '$50–150/day',     emoji: '💰', color: '#1CA9C9' },
  { id: 'luxury',    label: 'Luxury',    sub: '$150–300/day',    emoji: '💎', color: '#9c27b0' },
  { id: 'flexible',  label: 'Flexible',  sub: 'No limit!',       emoji: '🃏', color: '#FF6B6B' },
];

function generateItinerary(data) {
  const { destination, days, type, budget, interests } = data;
  const dayPlans = [];
  const interestList = interests.join(', ');

  const activities = {
    adventure: ['🧗 Rock climbing at local cliffs', '🚵 Mountain biking trail', '🏄 Surfing lessons', '🧨 Bungee jumping experience', '🥾 Guided hiking tour'],
    food: ['🍜 Local street food tour', '🍷 Wine & dine at rooftop restaurant', '👨‍🍳 Cooking class with locals', '🥐 Morning bakery crawl', '🍣 Authentic market tasting'],
    culture: ['🏛️ Museum & gallery visit', '⛩️ Historical temple tour', '🎭 Local theater show', '🗺️ Old town walking tour', '🎨 Art district exploration'],
    nature: ['🌿 Botanical garden visit', '🌅 Sunrise viewpoint hike', '🐬 Wildlife spotting tour', '🏞️ National park day trip', '🌊 Beach & coastal walk'],
    relaxation: ['🧘 Sunrise yoga session', '💆 Spa & wellness retreat', '📚 Peaceful garden afternoon', '☕ Café & journaling morning', '🛶 Calm lake boat ride'],
    nightlife: ['🍹 Rooftop bar hopping', '🎶 Live music at jazz club', '🕺 Dance at local club', '🌃 Night city lights tour', '🎲 Casino & entertainment'],
  };

  const foodRecs = {
    budget: ['🍜 Local noodle soup ($3)', '🥙 Street kebab wrap ($2)', '☕ Café breakfast ($5)'],
    balanced: ['🍱 Bento set at mid-range restaurant ($15)', '🥗 Trendy café brunch ($12)', '🍕 Popular local pizza ($18)'],
    luxury: ['🥩 Fine dining steak ($80)', '🦞 Lobster tasting menu ($120)', '🍾 Champagne brunch ($60)'],
    flexible: ['🌍 Mix of everything!', '🍽️ Chef\'s table experience', '🛒 Gourmet food market'],
  };

  const budgetTips = {
    budget: ['Book hostels for $10–20/night', 'Use public transport', 'Eat where locals eat', 'Look for free museum days'],
    balanced: ['3-star hotels offer great value', 'Mix street food with restaurants', 'Book flights 2+ months ahead', 'City passes save on attractions'],
    luxury: ['Book hotels directly for upgrades', 'Hire a private guide for VIP access', 'Use concierge for reservations', 'Consider private transfers'],
    flexible: ['Spontaneous upgrades are worth it', 'Try local hidden gems', 'Balance splurge with local experiences'],
  };

  const packingList = ['🛂 Passport & travel docs', '💊 First aid & medications', '📱 Phone + chargers', '💳 Cards & local cash', '👕 Comfortable walking shoes', '🧴 Sunscreen & toiletries', '📷 Camera or GoPro', '🎒 Day backpack', '🌂 Light rain jacket', '🔌 Universal adapter'];

  for (let day = 1; day <= Math.min(parseInt(days), 7); day++) {
    const usedInterests = interests.length > 0 ? interests : ['culture', 'food'];
    const morningInt = usedInterests[day % usedInterests.length] || 'culture';
    const eveningInt = usedInterests[(day + 1) % usedInterests.length] || 'food';
    const morningActs = activities[morningInt] || activities['culture'];
    const eveningActs = activities[eveningInt] || activities['food'];

    dayPlans.push({
      day,
      morning: morningActs[day % morningActs.length],
      afternoon: `🗺️ Explore ${destination}'s famous landmarks and hidden spots`,
      evening: eveningActs[(day + 1) % eveningActs.length],
      food: foodRecs[budget] || foodRecs['balanced'],
    });
  }

  return {
    destination,
    days,
    type,
    budget,
    interests,
    dayPlans,
    budgetTips: budgetTips[budget] || budgetTips['balanced'],
    packingList,
  };
}

export default function TripSetupScreen({ onBack, onGenerate, onLoading }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    type: '',
    destination: '',
    days: '5',
    interests: [],
    budget: '',
  });

  const progress = ((step + 1) / STEPS.length) * 100;

  const nextStep = () => {
    if (step < STEPS.length - 1) setStep(s => s + 1);
  };
  const prevStep = () => {
    if (step > 0) setStep(s => s - 1);
    else onBack();
  };

  const toggleInterest = (id) => {
    setForm(f => ({
      ...f,
      interests: f.interests.includes(id)
        ? f.interests.filter(i => i !== id)
        : [...f.interests, id],
    }));
  };

  const handleGenerate = () => {
    const itinerary = generateItinerary(form);
    onGenerate(form, itinerary);
  };

  const canNext = () => {
    if (step === 0) return !!form.type;
    if (step === 1) return form.destination.trim().length > 1;
    if (step === 2) return parseInt(form.days) >= 1;
    if (step === 3) return form.interests.length > 0;
    if (step === 4) return !!form.budget;
    return true;
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#F3F3F3' }}>
      {/* Top bar */}
      <div style={{
        background: 'white',
        padding: '54px 20px 20px',
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <button
            onClick={prevStep}
            style={{
              width: 40, height: 40, borderRadius: 13,
              background: '#f3f3f3', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={20} color="#595959" />
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontWeight: 700, fontSize: 15, color: '#1a1a2e' }}>Plan My Trip</span>
              <span style={{ fontSize: 13, color: '#9a9a9a' }}>Step {step + 1}/{STEPS.length}</span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>

        {/* Step pills */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2, scrollbarWidth: 'none' }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{
              padding: '5px 12px',
              borderRadius: 20,
              fontSize: 11, fontWeight: 600,
              background: i === step ? '#1CA9C9' : i < step ? '#A7EFFF' : '#f3f3f3',
              color: i === step ? 'white' : i < step ? '#0d8fac' : '#9a9a9a',
              flexShrink: 0,
              whiteSpace: 'nowrap',
            }}>{s}</div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 20px 0', scrollbarWidth: 'none' }} key={step}>

        {step === 0 && (
          <StepTravelType value={form.type} onChange={v => setForm(f => ({ ...f, type: v }))} />
        )}
        {step === 1 && (
          <StepDestination value={form.destination} onChange={v => setForm(f => ({ ...f, destination: v }))} />
        )}
        {step === 2 && (
          <StepDuration value={form.days} onChange={v => setForm(f => ({ ...f, days: v }))} />
        )}
        {step === 3 && (
          <StepInterests selected={form.interests} toggle={toggleInterest} />
        )}
        {step === 4 && (
          <StepBudget value={form.budget} onChange={v => setForm(f => ({ ...f, budget: v }))} />
        )}

      </div>

      {/* Sticky CTA */}
      <div className="sticky-cta">
        {step < STEPS.length - 1 ? (
          <button
            className="btn btn-primary"
            style={{ opacity: canNext() ? 1 : 0.5 }}
            disabled={!canNext()}
            onClick={nextStep}
          >
            Continue <ChevronRight size={18} />
          </button>
        ) : (
          <button
            className="btn btn-primary"
            style={{ opacity: canNext() ? 1 : 0.5 }}
            disabled={!canNext()}
            onClick={handleGenerate}
          >
            ✨ Build My Itinerary
          </button>
        )}
      </div>
    </div>
  );
}

/* ---- Sub-steps ---- */

function StepTravelType({ value, onChange }) {
  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1a1a2e', marginBottom: 6 }}>Who's travelling?</h2>
      <p style={{ fontSize: 14, color: '#9a9a9a', marginBottom: 24 }}>Select your travel style</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {TRAVEL_TYPES.map(t => (
          <div
            key={t.id}
            onClick={() => onChange(t.id)}
            style={{
              background: value === t.id ? 'linear-gradient(135deg,#1CA9C9,#0d8fac)' : 'white',
              border: `2px solid ${value === t.id ? '#1CA9C9' : '#e8e8e8'}`,
              borderRadius: 18,
              padding: '18px 14px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: value === t.id ? '0 4px 16px rgba(28,169,201,0.3)' : '0 2px 8px rgba(0,0,0,0.05)',
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 8 }}>{t.emoji}</div>
            <div style={{ fontWeight: 700, fontSize: 15, color: value === t.id ? 'white' : '#1a1a2e' }}>{t.label}</div>
            <div style={{ fontSize: 12, color: value === t.id ? 'rgba(255,255,255,0.75)' : '#9a9a9a', marginTop: 2 }}>{t.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepDestination({ value, onChange }) {
  const SUGGESTIONS = ['Paris, France', 'Bali, Indonesia', 'Tokyo, Japan', 'New York, USA', 'Santorini, Greece', 'Dubai, UAE', 'Kyoto, Japan', 'Maldives'];
  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1a1a2e', marginBottom: 6 }}>Where to? 🌍</h2>
      <p style={{ fontSize: 14, color: '#9a9a9a', marginBottom: 24 }}>Enter your dream destination</p>
      <div style={{ position: 'relative', marginBottom: 24 }}>
        <MapPin size={18} color="#9a9a9a" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
        <input
          className="input"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="e.g. Paris, France"
          style={{ paddingLeft: 44 }}
          autoFocus
        />
      </div>
      <p style={{ fontSize: 13, fontWeight: 600, color: '#595959', marginBottom: 12 }}>Popular picks</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {SUGGESTIONS.map(s => (
          <button
            key={s}
            className={`chip ${value === s ? 'chip-selected' : 'chip-default'}`}
            onClick={() => onChange(s)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepDuration({ value, onChange }) {
  const OPTIONS = [3, 5, 7, 10, 14];
  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1a1a2e', marginBottom: 6 }}>How long? 📅</h2>
      <p style={{ fontSize: 14, color: '#9a9a9a', marginBottom: 24 }}>Select number of travel days</p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 28 }}>
        {OPTIONS.map(n => (
          <button
            key={n}
            onClick={() => onChange(String(n))}
            style={{
              padding: '12px 20px',
              borderRadius: 16,
              border: `2px solid ${value === String(n) ? '#1CA9C9' : '#e8e8e8'}`,
              background: value === String(n) ? '#1CA9C9' : 'white',
              color: value === String(n) ? 'white' : '#595959',
              fontWeight: 700, fontSize: 15,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {n}d
          </button>
        ))}
      </div>
      <p style={{ fontSize: 13, color: '#9a9a9a', marginBottom: 10 }}>Or enter custom days:</p>
      <div style={{ position: 'relative' }}>
        <Calendar size={18} color="#9a9a9a" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
        <input
          className="input"
          type="number"
          min={1} max={30}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="Enter days (1–30)"
          style={{ paddingLeft: 44 }}
        />
      </div>
      {value && (
        <div style={{
          marginTop: 20, background: '#A7EFFF', borderRadius: 16,
          padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <span style={{ fontSize: 28 }}>🗓️</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: '#0d8fac' }}>{value} Day Trip</div>
            <div style={{ fontSize: 12, color: '#1CA9C9' }}>We'll craft a full day-by-day plan</div>
          </div>
        </div>
      )}
    </div>
  );
}

function StepInterests({ selected, toggle }) {
  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1a1a2e', marginBottom: 6 }}>What's your vibe? 🎯</h2>
      <p style={{ fontSize: 14, color: '#9a9a9a', marginBottom: 24 }}>Pick interests that match your style</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {INTERESTS.map(t => {
          const sel = selected.includes(t.id);
          return (
            <div
              key={t.id}
              onClick={() => toggle(t.id)}
              style={{
                background: sel ? 'linear-gradient(135deg,#1CA9C9,#0d8fac)' : 'white',
                border: `2px solid ${sel ? '#1CA9C9' : '#e8e8e8'}`,
                borderRadius: 18, padding: '16px 14px',
                cursor: 'pointer', transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', gap: 12,
                boxShadow: sel ? '0 4px 16px rgba(28,169,201,0.25)' : '0 2px 8px rgba(0,0,0,0.04)',
              }}
            >
              <span style={{ fontSize: 26 }}>{t.emoji}</span>
              <span style={{ fontWeight: 600, fontSize: 14, color: sel ? 'white' : '#1a1a2e' }}>{t.label}</span>
              {sel && <span style={{ marginLeft: 'auto', fontSize: 16 }}>✓</span>}
            </div>
          );
        })}
      </div>
      {selected.length > 0 && (
        <div style={{ marginTop: 16, textAlign: 'center', fontSize: 13, color: '#1CA9C9', fontWeight: 600 }}>
          {selected.length} interest{selected.length > 1 ? 's' : ''} selected ✨
        </div>
      )}
    </div>
  );
}

function StepBudget({ value, onChange }) {
  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1a1a2e', marginBottom: 6 }}>Budget range 💰</h2>
      <p style={{ fontSize: 14, color: '#9a9a9a', marginBottom: 24 }}>We'll tailor recommendations to fit</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {BUDGETS.map(b => (
          <div
            key={b.id}
            onClick={() => onChange(b.id)}
            style={{
              background: value === b.id ? `linear-gradient(135deg, ${b.color}22, ${b.color}11)` : 'white',
              border: `2px solid ${value === b.id ? b.color : '#e8e8e8'}`,
              borderRadius: 18, padding: '18px 20px',
              cursor: 'pointer', transition: 'all 0.2s',
              display: 'flex', alignItems: 'center', gap: 16,
              boxShadow: value === b.id ? `0 4px 16px ${b.color}33` : '0 2px 8px rgba(0,0,0,0.04)',
            }}
          >
            <span style={{ fontSize: 32 }}>{b.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: value === b.id ? b.color : '#1a1a2e' }}>{b.label}</div>
              <div style={{ fontSize: 13, color: '#9a9a9a', marginTop: 2 }}>{b.sub}</div>
            </div>
            {value === b.id && (
              <div style={{
                width: 26, height: 26, borderRadius: '50%',
                background: b.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ color: 'white', fontSize: 14 }}>✓</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
