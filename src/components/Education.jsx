import { motion } from 'framer-motion';
import { HiAcademicCap } from 'react-icons/hi2';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { education } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading num="05. Education" title="Education" />

        <div className="flex flex-col gap-4">
          {education.map((edu, i) => (
            <Reveal key={edu.id} delay={i * 0.1}>
              <motion.article
                className="rounded-2xl p-6 flex items-center gap-5 flex-wrap transition-all"
                style={{
                  background: 'var(--color-surface)',
                  border: edu.highlight
                    ? '1px solid rgba(45,212,191,0.3)'
                    : '1px solid var(--color-border)',
                  boxShadow: edu.highlight ? '0 0 24px rgba(45,212,191,0.07)' : 'none',
                }}
                whileHover={{ y: -3, boxShadow: '0 0 24px rgba(45,212,191,0.12)' }}
              >
                {/* Icon */}
                <span
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(45,212,191,0.1)', color: 'var(--color-accent)' }}
                  aria-hidden="true"
                >
                  <HiAcademicCap size={20} />
                </span>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-base leading-snug" style={{ color: 'var(--color-text)' }}>
                    {edu.institution}
                    <span className="font-normal text-sm ml-1.5" style={{ color: 'var(--color-muted)' }}>
                      — {edu.location}
                    </span>
                  </h3>
                  <p className="text-sm mt-0.5" style={{ color: 'var(--color-muted)' }}>
                    {edu.degree} · {edu.board}
                  </p>
                </div>

                {/* Score + period */}
                <div className="text-right flex-shrink-0">
                  <p
                    className="font-extrabold text-lg font-mono"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {edu.score}
                  </p>
                  <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--color-muted)' }}>
                    {edu.period}
                  </p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
