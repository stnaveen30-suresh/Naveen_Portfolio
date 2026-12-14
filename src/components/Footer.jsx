import { motion } from 'framer-motion';
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personal } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { href: personal.github,              icon: <FiGithub size={16} />,   label: 'GitHub' },
    { href: personal.linkedin,            icon: <FiLinkedin size={16} />, label: 'LinkedIn' },
    { href: `mailto:${personal.email}`,   icon: <FiMail size={16} />,     label: 'Email' },
  ];

  return (
    <footer
      className="py-8 px-5 md:px-8 border-t"
      style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg)' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Credit */}
        <p className="text-xs text-center sm:text-left" style={{ color: 'var(--color-muted)' }}>
          Designed & built by{' '}
          <span className="font-semibold" style={{ color: 'var(--color-accent)' }}>
            {personal.name}
          </span>{' '}
          © {year}
        </p>

        {/* Social links */}
        <div className="flex items-center gap-3">
          {socials.filter(s => s.href).map(s => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-muted)',
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Back to top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-muted)',
          }}
          whileHover={{ scale: 1.1, color: 'var(--color-accent)' }}
          whileTap={{ scale: 0.9 }}
        >
          <FiArrowUp size={16} />
        </motion.button>
      </div>
    </footer>
  );
}
