import { motion } from 'framer-motion';
import { useReveal } from '../hooks/useReveal';

const experiences = [
  {
    role: 'MERN Stack Developer Intern',
    company: 'Ducat Education',
    location: 'Noida, UP',
    period: 'Jul 2024 – Present',
    type: 'Current',
    color: '#c8f04e',
    points: [
      'Developing full-stack web applications using the MERN stack following modern best practices and clean architecture.',
      'Building dynamic, pixel-perfect responsive UIs with React.js — focused on performance and accessibility.',
      'Architecting RESTful APIs with Node.js and Express.js with proper error handling and validation middleware.',
      'Managing MongoDB databases with optimized schemas and implementing JWT-based authentication systems.',
    ],
  },
  {
    role: 'MERN Stack Developer Intern',
    company: 'Techpile Technology Pvt. Ltd.',
    location: 'Lucknow, UP',
    period: 'Apr 2024 – Jun 2024',
    type: 'Previous',
    color: '#7c5cfc',
    points: [
      'Built full-stack web applications using React.js, Node.js, MongoDB, and Express.js in a fast-paced startup environment.',
      'Designed and implemented RESTful APIs to power seamless frontend-backend communication.',
      'Reduced application load times by 20% through targeted performance optimizations and code splitting.',
    ],
  },
];

export default function Experience() {
  const { ref, inView } = useReveal();

  return (
    <section id="experience" className="relative py-32">
      <div className="blob w-[400px] h-[400px] bg-violet/5 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="eyebrow"
          >
            Work History
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display font-bold tracking-tight mb-16"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Professional <span className="text-gradient">Experience</span>
          </motion.h2>

          <div className="relative max-w-4xl">
            {/* Timeline line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3 }}
              style={{ originY: 0 }}
              className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-lime via-violet to-transparent hidden md:block"
            />

            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: i * 0.2 + 0.4 }}
                className="relative md:pl-20 mb-12 last:mb-0"
              >
                {/* Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: i * 0.2 + 0.6, type: 'spring', stiffness: 200 }}
                  className="absolute left-0 top-6 w-10 h-10 rounded-full border-2 items-center justify-center hidden md:flex"
                  style={{ borderColor: exp.color, background: `${exp.color}15` }}
                >
                  <div className="w-3 h-3 rounded-full" style={{ background: exp.color }} />
                </motion.div>

                <div className="glass-card p-8 hover:border-lime/20 transition-all duration-500">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="font-display font-bold text-2xl text-bright mb-1">{exp.role}</h3>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="font-semibold" style={{ color: exp.color }}>{exp.company}</span>
                        <span className="text-border">·</span>
                        <span className="text-slate">{exp.location}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="font-mono text-xs text-slate px-3 py-1.5 rounded-full border border-border">
                        {exp.period}
                      </span>
                      {exp.type === 'Current' && (
                        <span className="font-mono text-xs text-lime flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
                          Active
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Points */}
                  <ul className="space-y-3">
                    {exp.points.map((point, pi) => (
                      <motion.li
                        key={pi}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: i * 0.2 + pi * 0.07 + 0.6 }}
                        className="flex items-start gap-3 text-slate text-sm leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: exp.color }} />
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
