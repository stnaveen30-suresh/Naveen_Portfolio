import { motion } from 'framer-motion';
import { HiSun, HiMoon } from 'react-icons/hi2';

export default function ThemeToggle({ dark, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
      style={{
        background: 'var(--color-surface-high)',
        border: '1px solid var(--color-border)',
        color: 'var(--color-muted)',
      }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
    >
      <motion.span
        key={dark ? 'moon' : 'sun'}
        initial={{ rotate: -30, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        exit={{ rotate: 30, opacity: 0, scale: 0.7 }}
        transition={{ duration: 0.2 }}
        className="absolute"
        style={{ color: 'var(--color-accent)' }}
      >
        {dark ? <HiSun size={18} /> : <HiMoon size={18} />}
      </motion.span>
    </motion.button>
  );
}
