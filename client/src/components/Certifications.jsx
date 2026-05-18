import { motion } from 'framer-motion';
import { useReveal } from '../hooks/useReveal';

export default function Certifications() {
  const { ref, inView } = useReveal();

  return (
    <section id="certifications" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="eyebrow"
          >
            Recognition
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display font-bold tracking-tight mb-12"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Certifications & <span className="text-gradient">Awards</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-2xl"
          >
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="glass-card p-8 border-lime/20 relative overflow-hidden group"
            >
              {/* Accent bar */}
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-lime/80 via-violet/60 to-transparent" />

              <div className="flex items-center gap-6">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-5xl flex-shrink-0"
                >
                  🏆
                </motion.div>

                <div>
                  <div className="font-mono text-xs text-lime uppercase tracking-widest mb-2">
                    Competitive Programming
                  </div>
                  <h3 className="font-display font-bold text-2xl text-bright mb-2">
                    TCS CodeVita Season 12
                  </h3>
                  <p className="text-slate text-sm leading-relaxed mb-4">
                    Competed in one of India's largest programming contests against thousands of developers, solving complex algorithmic challenges under time pressure.
                  </p>
                  <div className="inline-flex items-center gap-2 font-mono text-sm text-lime px-4 py-2 rounded-full border border-lime/30 bg-lime/5">
                    ⭐ Global Rank: <strong>5,817</strong>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
