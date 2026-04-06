import { useState } from 'react';
import './index.css';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import TripSetupScreen from './screens/TripSetupScreen';
import LoadingScreen from './screens/LoadingScreen';
import ItineraryScreen from './screens/ItineraryScreen';
import SavedScreen from './screens/SavedScreen';
import ProfileScreen from './screens/ProfileScreen';

export const SCREENS = {
  ONBOARDING: 'onboarding',
  HOME: 'home',
  TRIP_SETUP: 'trip_setup',
  LOADING: 'loading',
  ITINERARY: 'itinerary',
  SAVED: 'saved',
  PROFILE: 'profile',
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.ONBOARDING);
  const [tripData, setTripData] = useState(null);
  const [itinerary, setItinerary] = useState(null);
  const [activeNav, setActiveNav] = useState('home');

  const navigate = (to, data = null) => {
    if (data) setTripData(data);
    setScreen(to);
  };

  const handleNavChange = (navId) => {
    setActiveNav(navId);
    if (navId === 'home')    setScreen(SCREENS.HOME);
    if (navId === 'saved')   setScreen(SCREENS.SAVED);
    if (navId === 'trips')   setScreen(SCREENS.TRIP_SETUP);
    if (navId === 'profile') setScreen(SCREENS.PROFILE);
  };

  const showNav = [SCREENS.HOME, SCREENS.SAVED, SCREENS.PROFILE].includes(screen);

  return (
    <div className="app-shell">
      {screen === SCREENS.ONBOARDING && (
        <OnboardingScreen onStart={() => navigate(SCREENS.HOME)} />
      )}
      {screen === SCREENS.HOME && (
        <HomeScreen
          onPlanTrip={() => navigate(SCREENS.TRIP_SETUP)}
          activeNav={activeNav}
          onNavChange={handleNavChange}
        />
      )}
      {screen === SCREENS.TRIP_SETUP && (
        <TripSetupScreen
          onBack={() => navigate(SCREENS.HOME)}
          onGenerate={(data, generatedItinerary) => {
            setTripData(data);
            setItinerary(generatedItinerary);
            navigate(SCREENS.ITINERARY);
          }}
          onLoading={() => navigate(SCREENS.LOADING)}
        />
      )}
      {screen === SCREENS.LOADING && (
        <LoadingScreen onDone={(data, it) => { setTripData(data); setItinerary(it); navigate(SCREENS.ITINERARY); }} tripData={tripData} />
      )}
      {screen === SCREENS.ITINERARY && (
        <ItineraryScreen
          tripData={tripData}
          itinerary={itinerary}
          onBack={() => navigate(SCREENS.HOME)}
          onReplan={() => navigate(SCREENS.TRIP_SETUP)}
        />
      )}
      {screen === SCREENS.SAVED && (
        <SavedScreen activeNav={activeNav} onNavChange={handleNavChange} onPlanTrip={() => navigate(SCREENS.TRIP_SETUP)} />
      )}
      {screen === SCREENS.PROFILE && (
        <ProfileScreen activeNav={activeNav} onNavChange={handleNavChange} />
      )}
    </div>
  );
}
