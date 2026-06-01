import { useCallback } from 'react';
import { motion } from 'framer-motion';
import { LogOut } from 'lucide-react';

export default function QuickExitButton() {
  const handleExit = useCallback(() => {
    // Instant redirect for privacy - no confirmation
    window.location.href = 'https://www.google.com/search?q=tareas+universidad';
  }, []);

  return (
    <motion.button
      onClick={handleExit}
      className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-[#2E1F16]/90 backdrop-blur-sm border border-[#C4674F]/20 flex items-center justify-center gap-1 group transition-colors duration-200 hover:bg-[#C4674F]/20 hover:border-[#C4674F]/40 focus:outline-none focus:ring-2 focus:ring-[#C4674F]/50"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -3, 0] }}
      transition={{
        opacity: { duration: 0.3, delay: 0.5 },
        scale: { duration: 0.3, delay: 0.5 },
        y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Salir rápido - Redirige a Google"
      title="Salir"
    >
      <LogOut className="w-[18px] h-[18px] text-[rgba(245,245,240,0.72)] group-hover:text-[#C4674F] transition-colors" />
      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-[rgba(245,245,240,0.5)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Salir
      </span>
    </motion.button>
  );
}
