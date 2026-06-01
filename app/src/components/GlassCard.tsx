import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  variant?: 'light' | 'dark';
  hover?: boolean;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const variantStyles = {
  light: 'bg-[#EDE6D9] border-[#C4674F]/8 shadow-[0_4px_20px_rgba(0,0,0,0.08)]',
  dark: 'bg-[#221814]/90 border-[#DCC8A5]/10 shadow-[0_4px_24px_rgba(0,0,0,0.25)]',
};

const paddingStyles = {
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

export default function GlassCard({
  children,
  variant = 'light',
  hover = false,
  className = '',
  padding = 'md',
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      className={`
        rounded-3xl border backdrop-blur-sm
        ${variantStyles[variant]}
        ${paddingStyles[padding]}
        ${hover ? 'cursor-pointer' : ''}
        ${className}
      `}
      whileHover={hover ? { y: -2, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' } : {}}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
