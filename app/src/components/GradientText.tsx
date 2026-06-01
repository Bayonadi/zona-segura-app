import type { ReactNode } from 'react';

interface GradientTextProps {
  children: ReactNode;
  gradient?: 'sunset' | 'skin' | 'privacy';
  className?: string;
}

const gradients = {
  sunset: 'linear-gradient(135deg, #C4674F 0%, #D4956B 50%, #E8C4A0 100%)',
  skin: 'linear-gradient(180deg, #DCC8A5 0%, #C4A56E 100%)',
  privacy: 'linear-gradient(135deg, #8A9570 0%, #C4A56E 100%)',
};

export default function GradientText({ children, gradient = 'sunset', className = '' }: GradientTextProps) {
  return (
    <span
      className={className}
      style={{
        background: gradients[gradient],
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}
    >
      {children}
    </span>
  );
}
