import { motion } from 'framer-motion';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { HiEnvelope } from 'react-icons/hi2';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-display font-bold text-xl tracking-tight">
          <span className="text-lime">{'<'}</span>
          <span className="text-bright">AP</span>
          <span className="text-lime">{' />'}</span>
        </div>

        <p className="font-mono text-xs text-slate/50 text-center">
          © {year} Anuj Pal · Built with <span className="text-lime">React</span> + <span className="text-lime">Node.js</span> + <span className="text-lime">MongoDB</span>
        </p>

        <div className="flex items-center gap-5">
          {[
            { icon: SiGithub, href: 'https://github.com/Anujpal-dev' },
            { icon: FaLinkedin, href: 'https://linkedin.com/in/anujpal1' },
            { icon: HiEnvelope, href: 'mailto:anujpaldev@gmail.com' },
          ].map(({ icon: Icon, href }, i) => (
            <motion.a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2, color: '#c8f04e' }}
              className="text-slate/50 transition-colors text-lg"
            >
              <Icon />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
