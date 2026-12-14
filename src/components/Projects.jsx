import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiZap } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { projects } from '../data/portfolio';

function TechTag({ name }) {
  return (
    <span
      className="px-2.5 py-0.5 rounded-lg text-xs font-mono font-medium"
      style={{
        background: 'rgba(45,212,191,0.08)',
        color: 'var(--color-accent)',
        border: '1px solid rgba(45,212,191,0.2)',
      }}
    >
      {name}
    </span>
  );
}

function ProjectCard({ project, featured, onOpenModal }) {
  return (
    <motion.article
      className="rounded-2xl p-6 flex flex-col gap-4 h-full"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
      }}
      whileHover={{ y: -5, boxShadow: '0 0 32px rgba(45,212,191,0.12)' }}
      aria-label={`Project: ${project.title}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          {featured && (
            <span
              className="inline-flex items-center gap-1.5 mb-2 px-2.5 py-0.5 rounded-full text-xs font-semibold"
              style={{
                background: 'rgba(45,212,191,0.1)',
                color: 'var(--color-accent)',
                border: '1px solid rgba(45,212,191,0.2)',
              }}
            >
              <FiZap size={11} /> Featured project
            </span>
          )}
          <h3 className="text-lg font-bold leading-snug" style={{ color: 'var(--color-text)' }}>
            {project.title}
          </h3>
          <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--color-muted)' }}>
            {project.subtitle} · {project.year}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
              style={{
                background: 'var(--color-surface-high)',
                color: 'var(--color-muted)',
                border: '1px solid var(--color-border)',
              }}
            >
              <FiGithub size={15} />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live demo"
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
              style={{
                background: 'var(--color-surface-high)',
                color: 'var(--color-muted)',
                border: '1px solid var(--color-border)',
              }}
            >
              <FiExternalLink size={15} />
            </a>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--color-muted)' }}>
        {project.desc}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2">
        {project.tech.map(t => <TechTag key={t} name={t} />)}
      </div>

      {/* Case study button — always shown if caseStudy exists */}
      {project.caseStudy && (
        <button
          onClick={() => onOpenModal(project)}
          className="mt-auto self-start flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all"
          style={{
            background: 'rgba(45,212,191,0.1)',
            color: 'var(--color-accent)',
            border: '1px solid rgba(45,212,191,0.25)',
          }}
        >
          Read case study →
        </button>
      )}
    </motion.article>
  );
}

export default function Projects({ onOpenModal }) {
  const featured  = projects.filter(p => p.featured);
  const rest      = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          num="03. Projects"
          title="Things I've Built"
          subtitle="All content editable in portfolio.js."
        />

        <div className="flex flex-col gap-5">
          {/* Featured card — full width */}
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <ProjectCard project={p} featured onOpenModal={onOpenModal} />
            </Reveal>
          ))}

          {/* Rest — 2-column grid */}
          <div className="grid md:grid-cols-2 gap-5">
            {rest.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1 + 0.1}>
                <ProjectCard project={p} featured={false} onOpenModal={onOpenModal} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
