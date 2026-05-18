import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import { HiEnvelope, HiPhone, HiPaperAirplane } from 'react-icons/hi2';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { useReveal } from '../hooks/useReveal';

const socials = [
  { icon: SiGithub, label: 'GitHub', value: 'github.com/Anujpal-dev', href: 'https://github.com/Anujpal-dev' },
  { icon: FaLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/anujpal1', href: 'https://linkedin.com/in/anujpal1' },
  { icon: HiEnvelope, label: 'Email', value: 'anujpaldev@gmail.com', href: 'mailto:anujpaldev@gmail.com' },
  { icon: HiPhone, label: 'Phone', value: '+91 97565-25502', href: 'tel:+919756525502' },
];

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const { ref, inView } = useReveal();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setLoading(true);
    try {
      await axios.post('/api/contact', form);
      toast.success("Message sent! I'll get back to you soon 🚀");
      setForm(initialForm);
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong. Try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-32 bg-surface/30">
      <div className="blob w-[500px] h-[500px] bg-lime/4 -bottom-20 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="eyebrow"
          >
            Let's Talk
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display font-bold tracking-tight mb-4"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Got a project? <br />
            <span className="text-gradient">Let's build it.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate text-lg mb-16 max-w-lg"
          >
            I'm currently open to full-time roles and freelance projects. Drop me a message and I'll respond within 24 hours.
          </motion.p>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left — form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-5"
              noValidate
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-xs text-slate uppercase tracking-widest block mb-2">
                    Name <span className="text-lime">*</span>
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Anuj Pal"
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-slate uppercase tracking-widest block mb-2">
                    Email <span className="text-lime">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="hello@company.com"
                    className="form-input"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="font-mono text-xs text-slate uppercase tracking-widest block mb-2">
                  Subject
                </label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Job Opportunity / Project Inquiry"
                  className="form-input"
                />
              </div>
              <div>
                <label className="font-mono text-xs text-slate uppercase tracking-widest block mb-2">
                  Message <span className="text-lime">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role or project..."
                  rows={6}
                  className="form-input resize-none"
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="btn-lime w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <HiPaperAirplane className="w-4 h-4" />
                  </>
                )}
              </motion.button>

              <p className="font-mono text-xs text-slate/50 text-center">
                Message saved to MongoDB · No spam, ever.
              </p>
            </motion.form>

            {/* Right — contact info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-4"
            >
              {socials.map(({ icon: Icon, label, value, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ x: 6, borderColor: 'rgba(200,240,78,0.3)' }}
                  className="flex items-center gap-5 glass-card p-5 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-lime/10 border border-lime/20 flex items-center justify-center text-lime flex-shrink-0 group-hover:bg-lime/15 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-slate uppercase tracking-widest mb-0.5">{label}</div>
                    <div className="font-body text-bright text-sm">{value}</div>
                  </div>
                  <div className="ml-auto text-slate/30 group-hover:text-lime transition-colors text-xl">↗</div>
                </motion.a>
              ))}

              {/* Availability card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 }}
                className="glass-card p-6 border-lime/20 mt-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-lime animate-pulse" />
                  <span className="font-mono text-xs text-lime uppercase tracking-widest">Currently Available</span>
                </div>
                <p className="text-slate text-sm leading-relaxed">
                  Open to full-time positions, internships, and interesting freelance projects. Based in India — available for remote work globally.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
