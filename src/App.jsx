import { useEffect, useState } from 'react';
import PalaceDoors from './components/PalaceDoors.jsx';
import HeroSection from './components/HeroSection.jsx';
import RoyalFamiliesSection from './components/RoyalFamiliesSection.jsx';
import SacredStorySection from './components/SacredStorySection.jsx';
import EventsSection from './components/EventsSection.jsx';
import ClosingFooter from './components/ClosingFooter.jsx';
import AmbientAudioToggle from './components/AmbientAudioToggle.jsx';

const DOORS_STORAGE_KEY = 'srk_doors_opened';

function readDoorsOpened() {
  try {
    return window.sessionStorage.getItem(DOORS_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function writeDoorsOpened(opened) {
  try {
    if (opened) {
      window.sessionStorage.setItem(DOORS_STORAGE_KEY, '1');
    } else {
      window.sessionStorage.removeItem(DOORS_STORAGE_KEY);
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
}

export default function App() {
  const [doorsOpen, setDoorsOpen] = useState(() => readDoorsOpened());
  const [replayKey, setReplayKey] = useState(0);
  const [extraBurstKey, setExtraBurstKey] = useState(0);

  // Always start at the top Hero section on refresh (while keeping doors state)
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Lock background scroll only while the palace doors are closed
  useEffect(() => {
    document.body.style.overflow = doorsOpen ? '' : 'hidden';
    if (!doorsOpen) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [doorsOpen]);

  const handleOpenStart = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenComplete = () => {
    writeDoorsOpened(true);
    setDoorsOpen(true);
  };

  const handleReplayDoors = () => {
    writeDoorsOpened(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setReplayKey((prev) => prev + 1);
    setDoorsOpen(false);
  };

  return (
    <div className="relative min-h-screen">
      {/* 3D Mithila Palace Doors Opening */}
      <PalaceDoors
        isOpen={doorsOpen}
        replayKey={replayKey}
        extraBurstKey={extraBurstKey}
        onOpenStart={handleOpenStart}
        onOpenComplete={handleOpenComplete}
      />

      {/* Full Wedding Experience */}
      <main>
        <HeroSection isRevealed={doorsOpen} onReplayDoors={handleReplayDoors} />
        <RoyalFamiliesSection />
        <SacredStorySection />
        <EventsSection />
      </main>

      {/* Unified 3D Lotus, Pushpa Vrishti & Closing Blessing Footer */}
      <ClosingFooter
        doorsOpen={doorsOpen}
        onReplayDoors={handleReplayDoors}
        onShowerFlowers={() => setExtraBurstKey((prev) => prev + 1)}
      />

      <AmbientAudioToggle />
    </div>
  );
}
