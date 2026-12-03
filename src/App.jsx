import { useEffect } from 'react';
import { useGameStore, SCREENS } from './store/useGameStore.js';
import HomeScreen from './components/ui/HomeScreen.jsx';
import GameScreen from './components/game/GameScreen.jsx';
import SettingsPanel from './components/ui/SettingsPanel.jsx';
import AchievementsPanel from './components/ui/AchievementsPanel.jsx';
import CreditsPanel from './components/ui/CreditsPanel.jsx';
import RewardsPanel from './components/ui/RewardsPanel.jsx';

/**
 * Top-level screen router. Intentionally thin: screens own their own
 * layout, and all state lives in the Zustand store.
 */
export default function App() {
  useEffect(() => {
    document.title = 'Fire Flipper: Flame Runner';
  }, []);
  const screen = useGameStore((s) => s.screen);
  const settingsOpen = useGameStore((s) => s.settingsOpen);
  const achievementsOpen = useGameStore((s) => s.achievementsOpen);
  const creditsOpen = useGameStore((s) => s.creditsOpen);
  const rewardsOpen = useGameStore((s) => s.rewardsOpen);

  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Inter:wght@400;500;600;700&display=swap" />
      {screen === SCREENS.HOME && <HomeScreen />}
      {screen === SCREENS.GAME && <GameScreen />}
      {settingsOpen && <SettingsPanel />}
      {achievementsOpen && <AchievementsPanel />}
      {creditsOpen && <CreditsPanel />}
      {rewardsOpen && <RewardsPanel />}
    </>
  );
}
