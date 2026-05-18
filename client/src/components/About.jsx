import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useReveal } from '../hooks/useReveal';

const stats = [
  { value: 2, suffix: '+', label: 'Internships' },
  { value: 3, suffix: '+', label: 'Projects Shipped' },
  { value: 20, suffix: '%', label: 'Load Time Reduced' },
  { value: 5817, suffix: '', label: 'TCS CodeVita Rank' },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function About() {
  const { ref, inView } = useReveal();

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="blob w-[400px] h-[400px] bg-violet/5 top-20 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={item} className="eyebrow">
            Who I am
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Left */}
            <div>
              <motion.h2
                variants={item}
                className="font-display font-bold tracking-tight leading-[1.05] mb-8"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
              >
                Turning ideas into
                <br />
                <span className="text-gradient">real products.</span>
              </motion.h2>

              <motion.p variants={item} className="text-slate text-lg leading-relaxed mb-6">
                I'm a <span className="text-bright font-medium">MERN Stack Developer</span> with a passion for building robust, scalable web applications that solve real problems. I care deeply about performance, clean code, and developer experience.
              </motion.p>
              <motion.p variants={item} className="text-slate text-lg leading-relaxed mb-8">
                Currently interning at <span className="text-lime font-medium">Ducat Education</span>, where I build full-stack features end-to-end — from designing MongoDB schemas and Express APIs to crafting polished React interfaces.
              </motion.p>

              <motion.div variants={item} className="flex flex-wrap gap-3">
                {['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Next.js', 'TypeScript', 'JWT Auth', 'REST APIs'].map((s) => (
                  <span key={s} className="skill-badge">{s}</span>
                ))}
              </motion.div>
            </div>

            {/* Right — Stats */}
            <div>
              <motion.div variants={item} className="grid grid-cols-2 gap-5 mb-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="glass-card p-6 group">
                    <div className="font-display font-bold text-4xl text-lime mb-1 group-hover:scale-105 transition-transform">
                      {inView && (
                        <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
                      )}
                    </div>
                    <div className="font-mono text-xs text-slate uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </motion.div>

              {/* Education card */}
              <motion.div variants={item} className="glass-card p-6 border-lime/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-lime/10 border border-lime/20 flex items-center justify-center text-xl flex-shrink-0">
                    🎓
                  </div>
                  <div>
                    <div className="font-mono text-xs text-lime uppercase tracking-wider mb-1">Education</div>
                    <div className="font-display font-semibold text-bright text-lg leading-tight">
                      Diploma in Information Technology
                    </div>
                    <div className="text-slate text-sm mt-1">
                      Government Polytechnic Aurai, Bhadohi · 2022–2025
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
