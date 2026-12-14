import { motion } from 'framer-motion';
import {
  FiCode, FiServer, FiMonitor, FiDatabase, FiTool, FiCpu, FiUsers,
} from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { skillGroups } from '../data/portfolio';

const ICON_MAP = {
  code: <FiCode size={18} />,
  server: <FiServer size={18} />,
  monitor: <FiMonitor size={18} />,
  database: <FiDatabase size={18} />,
  tool: <FiTool size={18} />,
  cpu: <FiCpu size={18} />,
  users: <FiUsers size={18} />,
};

const BADGE_CLASS = {
  'Comfortable':      'badge-comfortable',
  'Working knowledge':'badge-working',
  'Learning':         'badge-learning',
};

export default function Skills() {
  return (
    <section id="skills" className="py-24" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          num="02. Skills"
          title="Skills & Technologies"
          subtitle="Honest proficiency labels — no inflated bars."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.07}>
              <motion.div
                className="rounded-2xl p-5 h-full flex flex-col gap-4 transition-all"
                style={{
                  background: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                }}
                whileHover={{ y: -4, boxShadow: '0 0 24px rgba(45,212,191,0.10)' }}
              >
                {/* Group header */}
                <div className="flex items-center gap-3">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(45,212,191,0.1)', color: 'var(--color-accent)' }}
                    aria-hidden="true"
                  >
                    {ICON_MAP[group.icon] ?? <FiCode size={18} />}
                  </span>
                  <h3 className="font-bold text-sm" style={{ color: 'var(--color-text)' }}>
                    {group.label}
                  </h3>
                </div>

                {/* Skill chips */}
                <ul className="flex flex-wrap gap-2" role="list">
                  {group.items.map(skill => (
                    <li key={skill.name} className="flex items-center gap-1.5">
                      <span
                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium"
                        style={{
                          background: 'var(--color-surface)',
                          color: 'var(--color-text)',
                          border: '1px solid var(--color-border)',
                        }}
                      >
                        {skill.name}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-xs font-semibold ${BADGE_CLASS[skill.proficiency] ?? ''}`}>
                        {skill.proficiency}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Legend */}
        <Reveal delay={0.3}>
          <div className="mt-8 flex flex-wrap gap-4 text-xs font-semibold" aria-label="Proficiency legend">
            <span className="badge-comfortable px-2.5 py-1 rounded-lg">Comfortable — regular use</span>
            <span className="badge-working px-2.5 py-1 rounded-lg">Working knowledge — applied in projects</span>
            <span className="badge-learning px-2.5 py-1 rounded-lg">Learning — actively building</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
