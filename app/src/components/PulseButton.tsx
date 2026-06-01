import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PulseButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'lg' | 'md' | 'sm';
  pulse?: boolean;
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
}

const variantStyles = {
  primary: 'bg-[#C4674F] text-[#F5F5F0] hover:bg-[#b35840]',
  secondary: 'bg-[#8A9570] text-[#F5F5F0] hover:bg-[#7a8560]',
  tertiary: 'bg-[#DCC8A5] text-[#1A1410] hover:bg-[#d0bc9a]',
};

const sizeStyles = {
  lg: 'px-10 py-4 text-lg rounded-full',
  md: 'px-7 py-3 text-base rounded-2xl',
  sm: 'px-5 py-2 text-sm rounded-xl',
};

export default function PulseButton({
  children,
  variant = 'primary',
  size = 'md',
  pulse = true,
  onClick,
  className = '',
  fullWidth = false,
}: PulseButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className={`
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        font-medium transition-all duration-300
        focus:outline-none focus:ring-2 focus:ring-[#C4674F]/50
        ${className}
      `}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      animate={
        pulse
          ? {
              boxShadow: [
                '0 0 0 0 rgba(196,103,79,0)',
                '0 0 0 12px rgba(196,103,79,0.15)',
                '0 0 0 0 rgba(196,103,79,0)',
              ],
            }
          : {}
      }
      transition={
        pulse
          ? {
              boxShadow: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }
          : { duration: 0.3 }
      }
    >
      {children}
    </motion.button>
  );
}
