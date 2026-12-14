import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="py-24" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading num="04. Experience" title="Internships" />

        <div className="relative">
          {/* Animated timeline line */}
          <motion.div
            className="absolute left-6 top-0 bottom-0 w-px hidden sm:block"
            style={{ background: 'var(--color-border)' }}
            initial={{ scaleY: 0, originY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-8 sm:pl-16">
            {experience.map((exp, i) => (
              <Reveal key={exp.id} delay={i * 0.12}>
                <div className="relative">
                  {/* Timeline dot */}
                  <motion.span
                    className="absolute -left-[46px] top-6 w-5 h-5 rounded-full border-2 hidden sm:flex items-center justify-center"
                    style={{
                      background: 'var(--color-bg)',
                      borderColor: 'var(--color-accent)',
                    }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 + 0.3, type: 'spring', stiffness: 400 }}
                    aria-hidden="true"
                  >
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--color-accent)' }} />
                  </motion.span>

                  {/* Card */}
                  <motion.article
                    className="rounded-2xl p-6 transition-all"
                    style={{
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                    }}
                    whileHover={{ y: -4, boxShadow: '0 0 24px rgba(45,212,191,0.10)' }}
                  >
                    {/* Top row */}
                    <div className="flex items-start gap-4 mb-4">
                      {/* Logo circle */}
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center font-extrabold text-sm text-white flex-shrink-0"
                        style={{ background: exp.color }}
                        aria-hidden="true"
                      >
                        {exp.logo}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <h3 className="font-bold text-base" style={{ color: 'var(--color-text)' }}>
                            {exp.company}
                          </h3>
                          <span
                            className="font-mono text-xs px-2.5 py-0.5 rounded-full"
                            style={{
                              background: 'rgba(45,212,191,0.08)',
                              color: 'var(--color-accent)',
                              border: '1px solid rgba(45,212,191,0.2)',
                            }}
                          >
                            {exp.period}
                          </span>
                        </div>
                        <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--color-muted)' }}>
                          {exp.role} · {exp.type}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm mb-3" style={{ color: 'var(--color-muted)' }}>{exp.desc}</p>

                    <ul className="list-disc list-inside space-y-1.5 mb-4">
                      {exp.bullets.map((b, bi) => (
                        <li key={bi} className="text-sm" style={{ color: 'var(--color-muted)' }}>
                          {b}
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map(t => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-lg text-xs font-mono"
                          style={{
                            background: 'var(--color-surface)',
                            color: 'var(--color-muted)',
                            border: '1px solid var(--color-border)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
