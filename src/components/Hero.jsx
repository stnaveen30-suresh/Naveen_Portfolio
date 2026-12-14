import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi';
import { personal } from '../data/portfolio';

const MotionA = motion.a;

// Build the sequence array for TypeAnimation from the roles array
function buildTypingSequence(roles, pause = 1800) {
  return roles.flatMap(r => [r, pause]);
}

export default function Hero() {
  const sequence = buildTypingSequence(personal.typingRoles);

  const socials = [
    { href: personal.github,   icon: <FiGithub size={20} />,   label: 'GitHub' },
    { href: personal.linkedin, icon: <FiLinkedin size={20} />, label: 'LinkedIn' },
    { href: `mailto:${personal.email}`, icon: <FiMail size={20} />, label: 'Email' },
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center circuit-bg overflow-hidden"
      aria-label="Introduction"
    >
      {/* Radial accent glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(45,212,191,0.07) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-28 pb-20 w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.p
            variants={item}
            className="font-mono text-sm mb-4"
            style={{ color: 'var(--color-accent)' }}
          >
            Hi, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-none tracking-tight mb-4"
            style={{ color: 'var(--color-text)' }}
          >
            {personal.name}
          </motion.h1>

          {/* Typing roles */}
          <motion.div
            variants={item}
            className="text-2xl sm:text-3xl font-bold mb-5 h-10 flex items-center gap-2"
          >
            <span style={{ color: 'var(--color-muted)' }}>I'm a</span>
            <span style={{ color: 'var(--color-accent)' }}>
              <TypeAnimation
                sequence={sequence}
                wrapper="span"
                speed={55}
                deletionSpeed={70}
                repeat={Infinity}
                cursor={true}
              />
            </span>
          </motion.div>

          {/* Sub-line */}
          <motion.p
            variants={item}
            className="text-base sm:text-lg leading-relaxed max-w-xl mb-10"
            style={{ color: 'var(--color-muted)' }}
          >
            {personal.heroSub}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-3 mb-10">
            <a
              href="#projects"
              onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-glow hover:shadow-glow"
              style={{ background: 'var(--color-accent)', color: '#0B0F14' }}
            >
              View Projects
            </a>
            <a
              href={personal.resumeUrl}
              download="NAVEEN_S_RESUME.pdf"
              className="px-6 py-3 rounded-xl font-semibold text-sm transition-all"
              style={{
                border: '1.5px solid var(--color-accent)',
                color: 'var(--color-accent)',
                background: 'transparent',
              }}
            >
              Download Resume ↓
            </a>
            <a
              href="#contact"
              onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="px-6 py-3 rounded-xl font-semibold text-sm transition-all"
              style={{
                border: '1px solid var(--color-border)',
                color: 'var(--color-muted)',
                background: 'var(--color-surface)',
              }}
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={item} className="flex items-center gap-4">
            {socials.filter(s => s.href).map(s => (
              <MotionA
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-muted)',
                }}
                whileHover={{ scale: 1.1, color: 'var(--color-accent)' }}
                whileTap={{ scale: 0.92 }}
              >
                {s.icon}
              </MotionA>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          style={{ color: 'var(--color-muted)' }}
          aria-hidden="true"
        >
          <span className="font-mono text-xs tracking-widest uppercase">scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiArrowDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
