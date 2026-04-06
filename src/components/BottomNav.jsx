import { Home, Bookmark, Map, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home',    label: 'Home',     Icon: Home },
  { id: 'saved',   label: 'Saved',    Icon: Bookmark },
  { id: 'trips',   label: 'My Trips', Icon: Map },
  { id: 'profile', label: 'Profile',  Icon: User },
];

export default function BottomNav({ activeNav, onNavChange }) {
  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const active = activeNav === id;
        return (
          <button
            key={id}
            className={`nav-item ${active ? 'active' : ''}`}
            onClick={() => onNavChange(id)}
          >
            <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
            <span>{label}</span>
            {active && <div className="nav-dot" />}
          </button>
        );
      })}
    </nav>
  );
}
