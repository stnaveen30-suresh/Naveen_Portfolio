import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';

export default function ProjectModal({ project, onClose }) {
  const { caseStudy, title, subtitle, year } = project;

  // Close on Escape + lock body scroll
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    // Backdrop + flex centering wrapper
    <motion.div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      aria-hidden="false"
    >
      {/* Panel — stop click propagation so clicks inside don't close */}
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Case study: ${title}`}
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl p-7 shadow-2xl"
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
        }}
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1,    y: 0 }}
        exit={{    opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs mb-1" style={{ color: 'var(--color-accent)' }}>
              Case Study
            </p>
            <h2 className="text-xl font-extrabold" style={{ color: 'var(--color-text)' }}>
              {title}
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--color-muted)' }}>
              {subtitle} · {year}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close case study"
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
            style={{
              background: 'var(--color-surface-high)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-muted)',
            }}
          >
            <FiX size={16} />
          </button>
        </div>

        {/* Body */}
        {caseStudy && (
          <div className="flex flex-col gap-6 text-sm leading-relaxed">
            <CaseSection label="Problem">
              <p style={{ color: 'var(--color-muted)' }}>{caseStudy.problem}</p>
            </CaseSection>
            <CaseSection label="Solution">
              <p style={{ color: 'var(--color-muted)' }}>{caseStudy.solution}</p>
            </CaseSection>
            <CaseSection label="Tech Stack">
              <p className="font-mono text-xs" style={{ color: 'var(--color-accent)' }}>
                {caseStudy.tech}
              </p>
            </CaseSection>
            <CaseSection label="What I Learned">
              <p style={{ color: 'var(--color-muted)' }}>{caseStudy.learned}</p>
            </CaseSection>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function CaseSection({ label, children }) {
  return (
    <div
      className="rounded-xl p-4"
      style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}
    >
      <h3
        className="font-bold text-xs uppercase tracking-widest mb-2"
        style={{ color: 'var(--color-accent)' }}
      >
        {label}
      </h3>
      {children}
    </div>
  );
}
