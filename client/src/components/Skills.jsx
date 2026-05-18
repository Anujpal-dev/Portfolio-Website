import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReveal } from '../hooks/useReveal';

const categories = {
  Frontend: [
    { name: 'React.js', level: 90 },
    { name: 'Next.js', level: 80 },
    { name: 'TypeScript', level: 75 },
    { name: 'Tailwind CSS', level: 88 },
    { name: 'Bootstrap', level: 85 },
    { name: 'HTML5 / CSS3', level: 95 },
  ],
  Backend: [
    { name: 'Node.js', level: 85 },
    { name: 'Express.js', level: 88 },
    { name: 'RESTful APIs', level: 90 },
    { name: 'JWT Auth', level: 82 },
  ],
  Database: [
    { name: 'MongoDB', level: 85 },
    { name: 'Firebase', level: 72 },
    { name: 'Data Modeling', level: 78 },
  ],
  Tools: [
    { name: 'Git & GitHub', level: 88 },
    { name: 'VS Code', level: 95 },
    { name: 'Postman', level: 85 },
    { name: 'npm / Vite', level: 82 },
  ],
};

const techIcons = {
  'React.js': '⚛️', 'Node.js': '🟢', 'MongoDB': '🍃', 'Express.js': '🚂',
  'Next.js': '▲', 'TypeScript': '🔷', 'JWT Auth': '🔐', 'RESTful APIs': '🔌',
  'Firebase': '🔥', 'Git & GitHub': '🐙', 'Tailwind CSS': '💨',
  'HTML5 / CSS3': '🌐', 'Bootstrap': '🅱', 'Postman': '📮',
  'VS Code': '💻', 'Data Modeling': '🗄️', 'npm / Vite': '⚡',
};

export default function Skills() {
  const [active, setActive] = useState('Frontend');
  const { ref, inView } = useReveal();

  return (
    <section id="skills" className="relative py-32 bg-surface/30">
      <div className="blob w-[500px] h-[500px] bg-lime/4 -bottom-20 -left-20" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            Technical Arsenal
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold tracking-tight mb-12"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Skills & <span className="text-gradient">Expertise</span>
          </motion.h2>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            {Object.keys(categories).map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`font-mono text-xs tracking-widest uppercase px-5 py-2.5 rounded-full border transition-all duration-300 ${
                  active === cat
                    ? 'bg-lime text-ink border-lime font-bold'
                    : 'border-border text-slate hover:border-lime/40 hover:text-lime'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Skill bars */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="grid md:grid-cols-2 gap-5"
            >
              {categories[active].map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  className="glass-card p-5 group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{techIcons[skill.name] || '🔧'}</span>
                      <span className="font-display font-semibold text-bright">{skill.name}</span>
                    </div>
                    <span className="font-mono text-xs text-lime">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-border rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: i * 0.1 + 0.3, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-lime to-violet"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
