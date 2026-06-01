import { ShieldCheck, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

interface PrivacyShieldProps {
  locked?: boolean;
  text?: string;
  size?: 'sm' | 'md';
}

export default function PrivacyShield({ locked = true, text, size = 'sm' }: PrivacyShieldProps) {
  return (
    <motion.div
      className={`inline-flex items-center gap-1.5 ${size === 'sm' ? 'text-xs' : 'text-sm'}`}
      initial={false}
      animate={locked ? { color: '#8A9570' } : { color: '#D4A853' }}
    >
      <motion.div
        key={locked ? 'locked' : 'unlocked'}
        initial={{ rotate: -180, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {locked ? (
          <ShieldCheck className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />
        ) : (
          <Shield className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />
        )}
      </motion.div>
      <span>{text || (locked ? 'Cifrado' : 'Desbloqueado')}</span>
    </motion.div>
  );
}
