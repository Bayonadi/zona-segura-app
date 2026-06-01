import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from '@/context/AppContext';
import QuickExitButton from '@/components/QuickExitButton';
import SideNav from '@/components/SideNav';
import BottomNav from '@/components/BottomNav';
import WelcomeSection from '@/sections/WelcomeSection';
import TriageSection from '@/sections/TriageSection';
import MapSection from '@/sections/MapSection';
import HealthCardSection from '@/sections/HealthCardSection';
import LoginPage from '@/pages/LoginPage';

function AppContent() {
  const { state } = useApp();

  if (!state.isAuthenticated) {
    return <LoginPage />;
  }

  const renderSection = () => {
    switch (state.activeTab) {
      case 'welcome': return <WelcomeSection key="welcome" />;
      case 'triage':  return <TriageSection  key="triage"  />;
      case 'map':     return <MapSection     key="map"     />;
      case 'card':    return <HealthCardSection key="card" />;
      default:        return <WelcomeSection key="welcome" />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#141414]">
      {/* Sidebar — desktop only */}
      <SideNav />

      {/* Main area */}
      <div className="flex-1 flex flex-col lg:ml-0 min-w-0">
        <QuickExitButton />

        <AnimatePresence mode="wait">
          <motion.main
            key={state.activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex-1 flex flex-col pb-[72px] lg:pb-0"
          >
            {renderSection()}
          </motion.main>
        </AnimatePresence>

        {/* Bottom nav — mobile only */}
        <BottomNav />
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
