import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import { useTheme } from './hooks/useTheme';
import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import About       from './components/About';
import Skills      from './components/Skills';
import Projects    from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Experience  from './components/Experience';
import Education   from './components/Education';
import Contact     from './components/Contact';
import Footer      from './components/Footer';

const NAV_SECTIONS = ['about', 'skills', 'projects', 'experience', 'education', 'contact'];

export default function App() {
  const { dark, toggle } = useTheme();
  const [modalProject, setModalProject] = useState(null);

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)', color: 'var(--color-text)' }}>
      <Navbar
        sections={NAV_SECTIONS}
        dark={dark}
        onToggleTheme={toggle}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects onOpenModal={setModalProject} />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />

      {/* Project case-study modal */}
      <AnimatePresence>
        {modalProject && (
          <ProjectModal
            project={modalProject}
            onClose={() => setModalProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
