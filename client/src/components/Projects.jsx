import { motion } from 'framer-motion';
import { HiArrowTopRightOnSquare } from 'react-icons/hi2';
import { SiGithub } from 'react-icons/si';
import { useReveal } from '../hooks/useReveal';

const projects = [
  {
  number: '01',
  name: 'Ephevia',
  tagline: 'Encrypted Temporary Chat Platform',
  description:
    'A secure real-time chat platform built for private and temporary conversations. Users can instantly create or join encrypted chat rooms without any signup or login. Each room automatically self-destructs after 10 minutes, ensuring privacy, anonymity, and a distraction-free communication experience.',
  tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
  emoji: '💬',
  accent: '#c8f04e',
  github: 'https://github.com/Anujpal-dev',
  live: 'https://ephevia.vercel.app/',
  featured: true,
},
  {
  number: '02',
  name: 'Portfolio',
  tagline: 'Developer Portfolio Website',
  description:
    'Ephevia is a real-time self-destructing chat platform where users can create temporary private rooms and communicate anonymously without accounts. Rooms automatically expire after 10 minutes, ensuring privacy and minimal digital footprint. Built with a modern responsive UI, live messaging, image sharing, read receipts, and room destruction features.',
  tech: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Upstash Redis', 'Vercel'],
  emoji: '🌐',
  accent: '#7c5cfc',
  github: 'https://github.com/Anujpal-dev',
  live: '#',
},
  {
    number: '03',
    name: 'CityAir',
    tagline: 'Weather Application',
    description:
      'Real-time weather dashboard that fetches live data from third-party APIs. Features city search, 5-day forecasts, air quality index, and a clean, card-based responsive UI with efficient React state management.',
    tech: ['React.js', 'Vite', 'JavaScript','CSS', 'OpenWeatherMap API'],
    emoji: '🌤️',
    accent: '#4fc3f7',
    github: 'https://github.com/Anujpal-dev',
    live: 'https://anujpal-dev.github.io/CityAir/',
  },
];

export default function Projects() {
  const { ref, inView } = useReveal();

  return (
    <section id="projects" className="relative py-32 bg-surface/30">
      <div className="blob w-[500px] h-[500px] bg-lime/4 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="eyebrow"
          >
            Selected Work
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display font-bold tracking-tight mb-16"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>

          <div className="space-y-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: i * 0.15 }}
              >
                <motion.div
                  whileHover={{ scale: 1.007 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="glass-card group cursor-default overflow-hidden"
                  style={{ borderColor: project.featured ? `${project.accent}30` : undefined }}
                >
                  {project.featured && (
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime/60 to-transparent" />
                  )}

                  <div className="p-8 md:p-10 grid md:grid-cols-[1fr_auto] gap-8 items-start">
                    {/* Left */}
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="font-mono text-xs text-slate/50 tracking-widest">// {project.number}</span>
                        <span
                          className="font-mono text-xs tracking-wider px-3 py-1 rounded-full border"
                          style={{ color: project.accent, borderColor: `${project.accent}30`, background: `${project.accent}10` }}
                        >
                          {project.tagline}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-4xl">{project.emoji}</span>
                        <h3 className="font-display font-bold text-3xl text-bright">{project.name}</h3>
                      </div>

                      <p className="text-slate text-base leading-relaxed mb-6 max-w-2xl">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span key={t} className="skill-badge">{t}</span>
                        ))}
                      </div>
                    </div>

                    {/* Right — Actions */}
                    <div className="flex md:flex-col gap-3 md:pt-2">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-10 h-10 rounded-xl border border-border flex items-center justify-center text-slate hover:text-bright hover:border-slate/40 transition-all"
                        title="View on GitHub"
                      >
                        <SiGithub className="w-5 h-5" />
                      </motion.a>
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-10 h-10 rounded-xl border border-border flex items-center justify-center text-slate hover:text-lime hover:border-lime/30 transition-all"
                        title="Live Demo"
                      >
                        <HiArrowTopRightOnSquare className="w-5 h-5" />
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="mt-10 text-center"
          >
            <a
              href="https://github.com/Anujpal-dev"
              target="_blank"
              rel="noreferrer"
              className="btn-outline inline-flex"
            >
              <SiGithub /> View All on GitHub
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
