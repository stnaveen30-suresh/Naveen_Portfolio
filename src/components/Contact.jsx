import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { personal } from '../data/portfolio';

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;

const contactDetails = [
  { icon: <FiMail size={18} />,   label: 'Email',    value: personal.email,    href: `mailto:${personal.email}` },
  { icon: <FiPhone size={18} />,  label: 'Phone',    value: personal.phone,    href: `tel:${personal.phone}` },
  { icon: <FiMapPin size={18} />, label: 'Location', value: personal.location, href: null },
];

export default function Contact() {
  const [form,    setForm]    = useState({ name: '', email: '', message: '' });
  const [errors,  setErrors]  = useState({});
  const [status,  setStatus]  = useState('idle'); // idle | sending | success | error

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required.';
    if (!form.email.trim())   e.email   = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.message.trim()) e.message = 'Message cannot be empty.';
    return e;
  };

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    if (!FORMSPREE_ID) {
      // Dev fallback: just show success
      setStatus('success');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass = `w-full rounded-xl px-4 py-3 text-sm outline-none transition-all`;
  const inputStyle = (field) => ({
    background: 'var(--color-surface-high)',
    border: `1px solid ${errors[field] ? '#f87171' : 'var(--color-border)'}`,
    color: 'var(--color-text)',
  });

  return (
    <section id="contact" className="py-24" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          num="06. Contact"
          title="Get in Touch"
          subtitle="Open to roles, internships and interesting conversations."
        />

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left: details */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Whether you have a job opportunity, want to collaborate on a project, or just want to say hello — my inbox is always open.
              </p>
            </Reveal>

            <div className="flex flex-col gap-4">
              {contactDetails.map((d, i) => (
                <Reveal key={d.label} delay={i * 0.08}>
                  <div
                    className="flex items-center gap-4 rounded-2xl p-4"
                    style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}
                  >
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(45,212,191,0.1)', color: 'var(--color-accent)' }}
                      aria-hidden="true"
                    >
                      {d.icon}
                    </span>
                    <div>
                      <p className="font-mono text-xs" style={{ color: 'var(--color-muted)' }}>{d.label}</p>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="text-sm font-semibold transition-colors hover:underline"
                          style={{ color: 'var(--color-text)' }}
                        >
                          {d.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>{d.value}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <Reveal delay={0.15}>
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
              className="rounded-2xl p-6 flex flex-col gap-5"
              style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}
            >
              {/* Name */}
              <div>
                <label htmlFor="cf-name" className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--color-muted)' }}>
                  Name <span aria-hidden="true" style={{ color: '#f87171' }}>*</span>
                </label>
                <input
                  id="cf-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputClass}
                  style={inputStyle('name')}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p id="err-name" className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="cf-email" className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--color-muted)' }}>
                  Email <span aria-hidden="true" style={{ color: '#f87171' }}>*</span>
                </label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputClass}
                  style={inputStyle('email')}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p id="err-email" className="mt-1 text-xs text-red-400">{errors.email}</p>}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="cf-message" className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--color-muted)' }}>
                  Message <span aria-hidden="true" style={{ color: '#f87171' }}>*</span>
                </label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity…"
                  className={inputClass + ' resize-none'}
                  style={inputStyle('message')}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                  aria-invalid={!!errors.message}
                />
                {errors.message && <p id="err-message" className="mt-1 text-xs text-red-400">{errors.message}</p>}
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className="flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-60"
                style={{ background: 'var(--color-accent)', color: '#0B0F14' }}
                whileHover={status === 'idle' ? { scale: 1.02 } : {}}
                whileTap={status === 'idle' ? { scale: 0.97 } : {}}
              >
                {status === 'sending' ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-current border-t-transparent rounded-full block"
                    />
                    Sending…
                  </span>
                ) : (
                  <>
                    <FiSend size={15} />
                    Send Message
                  </>
                )}
              </motion.button>

              {/* Feedback */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-green-400"
                    role="status"
                  >
                    <FiCheckCircle /> Message sent! I'll get back to you soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-red-400"
                    role="alert"
                  >
                    <FiAlertCircle /> Something went wrong. Please email me directly.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
