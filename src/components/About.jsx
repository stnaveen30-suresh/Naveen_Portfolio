import { motion } from 'framer-motion';
import { HiMapPin, HiAcademicCap, HiLanguage } from 'react-icons/hi2';
import { MdOutlineGrade } from 'react-icons/md';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { personal } from '../data/portfolio';

const facts = [
  { icon: <HiMapPin size={18} />,        label: 'Location',    value: personal.location },
  { icon: <HiAcademicCap size={18} />,   label: 'Education',   value: 'B.E. ECE, AVS Engineering College' },
  { icon: <MdOutlineGrade size={18} />,  label: 'CGPA',        value: '8.01 / 10' },
  { icon: <HiLanguage size={18} />,      label: 'Languages',   value: 'Tamil, English' },
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading num="01. About" title="About Me" />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Story */}
          <Reveal>
            <div
              className="rounded-2xl p-6 md:p-8"
              style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
            >
              {personal.about.split('\n\n').map((para, i) => (
                <p key={i} className="text-base leading-relaxed mb-4 last:mb-0" style={{ color: 'var(--color-muted)' }}>
                  {para}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Quick facts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08}>
                <motion.div
                  className="rounded-2xl p-5 flex items-start gap-4 transition-all"
                  style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                  }}
                  whileHover={{ y: -4, boxShadow: '0 0 20px rgba(45,212,191,0.12)' }}
                >
                  <span
                    className="mt-0.5 w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(45,212,191,0.1)', color: 'var(--color-accent)' }}
                    aria-hidden="true"
                  >
                    {f.icon}
                  </span>
                  <div>
                    <p className="font-mono text-xs mb-1" style={{ color: 'var(--color-accent)' }}>{f.label}</p>
                    <p className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>{f.value}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
