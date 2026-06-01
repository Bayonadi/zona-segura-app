import { motion } from 'framer-motion';
import { BiHomeHeart, BiMessageRounded, BiMap, BiWallet } from 'react-icons/bi';
import { useApp } from '@/context/AppContext';
import type { TabType } from '@/types';

const tabs: { id: TabType; label: string; Icon: typeof BiHomeHeart }[] = [
  { id: 'welcome', label: 'Inicio', Icon: BiHomeHeart },
  { id: 'triage', label: 'Triage', Icon: BiMessageRounded },
  { id: 'map', label: 'Mapa', Icon: BiMap },
  { id: 'card', label: 'Carnet', Icon: BiWallet },
];

export default function BottomNav() {
  const { state, dispatch } = useApp();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-[72px] bg-[#221814]/95 backdrop-blur-xl border-t border-[#DCC8A5]/8 rounded-t-3xl shadow-[0_-4px_24px_rgba(0,0,0,0.15)] pb-[env(safe-area-inset-bottom,0px)]">
      <div className="max-w-[480px] mx-auto h-full flex items-center justify-around px-4">
        {tabs.map((tab) => {
          const isActive = state.activeTab === tab.id;
          return (
            <motion.button
              key={tab.id}
              onClick={() => dispatch({ type: 'SET_TAB', tab: tab.id })}
              className="flex flex-col items-center gap-1 py-2 px-3 relative focus:outline-none"
              whileTap={{ scale: 0.9 }}
              aria-label={tab.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                  color: isActive ? '#C4674F' : 'rgba(245,245,240,0.5)',
                }}
                transition={{ duration: 0.2 }}
              >
                <tab.Icon className="w-6 h-6" />
              </motion.div>
              <motion.span
                className="text-[10px] font-medium"
                animate={{
                  color: isActive ? '#F5F5F0' : 'rgba(245,245,240,0.5)',
                }}
                transition={{ duration: 0.2 }}
              >
                {tab.label}
              </motion.span>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -bottom-0 w-1 h-1 rounded-full bg-[#C4674F]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
