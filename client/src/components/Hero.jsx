import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { HiArrowDown } from 'react-icons/hi2';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { HiEnvelope } from 'react-icons/hi2';

const floatVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
};

const techStack = ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Next.js', 'TypeScript'];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Background blobs */}
      <div className="blob w-[700px] h-[700px] bg-lime/5 -top-40 -left-40" />
      <div className="blob w-[500px] h-[500px] bg-violet/8 bottom-0 right-0" />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#c8f04e 1px, transparent 1px), linear-gradient(90deg, #c8f04e 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT — Text */}
          <div>
            <motion.div
              custom={0}
              variants={floatVariants}
              initial="hidden"
              animate="visible"
              className="eyebrow"
            >
              Available for work · India
            </motion.div>

            <motion.h1
              custom={1}
              variants={floatVariants}
              initial="hidden"
              animate="visible"
              className="font-display font-bold leading-[1.02] tracking-tight mb-6"
              style={{ fontSize: 'clamp(3.5rem, 7vw, 6.5rem)' }}
            >
              I Build
              <br />
              <span className="text-gradient">Full‑Stack</span>
              <br />
              Experiences.
            </motion.h1>

            <motion.div
              custom={2}
              variants={floatVariants}
              initial="hidden"
              animate="visible"
              className="font-mono text-slate text-base mb-8"
            >
              {'// '}
              <TypeAnimation
                sequence={[
                  'MERN Stack Developer',
                  2000,
                  'React.js Specialist',
                  2000,
                  'Node.js Engineer',
                  2000,
                  'Full-Stack Builder',
                  2000,
                ]}
                wrapper="span"
                repeat={Infinity}
                className="text-lime"
              />
            </motion.div>

            <motion.p
              custom={3}
              variants={floatVariants}
              initial="hidden"
              animate="visible"
              className="text-slate text-lg leading-relaxed max-w-lg mb-10"
            >
              Crafting scalable, performant web applications with clean code and thoughtful architecture. Based in India, building for the world.
            </motion.p>

            <motion.div
              custom={4}
              variants={floatVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' }); }}
                className="btn-lime"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                View My Work
                <HiArrowDown className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }); }}
                className="btn-outline"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Get in Touch
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div
              custom={5}
              variants={floatVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-6"
            >
              {[
                // { icon: SiGithub, href: 'https://github.com/Anujpal-dev', label: 'GitHub' },
                // { icon: FaLinkedin, href: 'https://linkedin.com/in/anujpal1', label: 'LinkedIn' },
                // { icon: HiEnvelope, href: 'mailto:anujpaldev@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, color: '#c8f04e' }}
                  className="text-slate transition-colors duration-300 text-xl"
                >
                  <Icon />
                </motion.a>
              ))}
              <span className="w-16 h-px bg-border" />
              {/* <span className="font-mono text-xs text-slate/60 tracking-widest">FOLLOW</span> */}
            </motion.div>
          </div>

          {/* RIGHT — Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-lime/10"
                style={{ margin: '-24px' }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-violet/10"
                style={{ margin: '-50px', borderStyle: 'dashed' }}
              />

              {/* Main card */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-card p-8 relative z-10"
              >
                {/* Terminal header */}
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-lime/80" />
                  <span className="font-mono text-xs text-slate ml-2">portfolio.js</span>
                </div>

                {/* Code */}
                <div className="font-mono text-sm space-y-1.5">
                  <p><span className="text-violet">const</span> <span className="text-lime">developer</span> = {'{'}</p>
                  <p className="pl-5"><span className="text-slate">name</span>: <span className="text-yellow-400">"Anuj Pal"</span>,</p>
                  <p className="pl-5"><span className="text-slate">role</span>: <span className="text-yellow-400">"MERN Developer"</span>,</p>
                  <p className="pl-5"><span className="text-slate">location</span>: <span className="text-yellow-400">"India 🇮🇳"</span>,</p>
                  <p className="pl-5"><span className="text-slate">available</span>: <span className="text-violet">true</span>,</p>
                  <p className="pl-5"><span className="text-slate">stack</span>: [</p>
                  {techStack.map((tech) => (
                    <p key={tech} className="pl-10 text-lime">"{tech}",</p>
                  ))}
                  <p className="pl-5">],</p>
                  <p>{'}'}</p>
                </div>

                {/* Status badge */}
                <div className="mt-6 flex items-center gap-2 font-mono text-xs text-lime">
                  <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
                  Open to opportunities
                </div>
              </motion.div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -top-6 -right-6 bg-card border border-border rounded-xl px-4 py-2 font-mono text-xs text-lime z-20"
              >
                ⚡ 20% faster APIs
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-6 bg-card border border-border rounded-xl px-4 py-2 font-mono text-xs text-violet z-20"
              >
                🏆 TCS CodeVita Rank 5817
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs text-slate/50 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-12 bg-gradient-to-b from-lime/50 to-transparent"
          />
        </motion.div>
      </div>

      {/* Marquee strip */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-border/40 py-3 overflow-hidden bg-surface/30 backdrop-blur-sm">
        <div className="marquee-track">
          {[...techStack, ...techStack, ...techStack, ...techStack].map((tech, i) => (
            <span key={i} className="font-mono text-xs text-slate/40 tracking-widest uppercase mx-8">
              {tech} <span className="text-lime/40 mx-4">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
