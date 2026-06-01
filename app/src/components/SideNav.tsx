import React from 'react';
import { motion } from 'framer-motion';
import { Shield, LogOut, User } from 'lucide-react';
import { BiHomeHeart as HomeIcon, BiMessageRounded, BiMap, BiWallet } from 'react-icons/bi';
import { useApp } from '@/context/AppContext';
import type { TabType } from '@/types';

const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
  { id: 'welcome', label: 'Inicio',  icon: <HomeIcon className="w-5 h-5" /> },
  { id: 'triage',  label: 'Chat IA', icon: <BiMessageRounded className="w-5 h-5" /> },
  { id: 'map',     label: 'Mapa',    icon: <BiMap className="w-5 h-5" /> },
  { id: 'card',    label: 'Carnet',  icon: <BiWallet className="w-5 h-5" /> },
];

export default function SideNav() {
  const { state, dispatch } = useApp();

  return (
    <aside className="hidden lg:flex flex-col w-[220px] shrink-0 min-h-screen bg-[#1a1210] border-r border-[#DCC8A5]/8 sticky top-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-6 py-6 border-b border-[#DCC8A5]/8">
        <div className="w-8 h-8 rounded-xl bg-[#C4674F] flex items-center justify-center">
          <Shield className="w-4 h-4 text-white" />
        </div>
        <span className="text-base font-semibold text-[#F5F5F0]" style={{ fontFamily: 'Playfair Display, serif' }}>
          Zona Segura
        </span>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {tabs.map((tab) => {
          const isActive = state.activeTab === tab.id;
          return (
            <motion.button
              key={tab.id}
              onClick={() => dispatch({ type: 'SET_TAB', tab: tab.id })}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 focus:outline-none ${
                isActive
                  ? 'bg-[#C4674F]/15 text-[#C4674F] border border-[#C4674F]/20'
                  : 'text-[rgba(245,245,240,0.55)] hover:text-[rgba(245,245,240,0.85)] hover:bg-[#DCC8A5]/6'
              }`}
              whileTap={{ scale: 0.97 }}
            >
              <span className={isActive ? 'text-[#C4674F]' : 'text-[rgba(245,245,240,0.4)]'}>
                {tab.icon}
              </span>
              {tab.label}
            </motion.button>
          );
        })}
      </nav>

      {/* User info + logout */}
      <div className="px-3 py-4 border-t border-[#DCC8A5]/8 space-y-2">
        <div className="flex items-center gap-2 px-3 py-2">
          <div className="w-7 h-7 rounded-full bg-[#2E1F16] flex items-center justify-center">
            <User className="w-3.5 h-3.5 text-[rgba(245,245,240,0.5)]" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#F5F5F0] truncate">{state.userAlias}</p>
            <p className="text-[10px] text-[rgba(245,245,240,0.35)]">
              {state.userType === 'anonymous' ? 'Anónimo' : 'Cuenta'}
            </p>
          </div>
        </div>
        <button
          onClick={() => dispatch({ type: 'LOGOUT' })}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-[rgba(245,245,240,0.4)] hover:text-[#F5F5F0] hover:bg-[#DCC8A5]/6 transition-all"
        >
          <LogOut className="w-3.5 h-3.5" />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
