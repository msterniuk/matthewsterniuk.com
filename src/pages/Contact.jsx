import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiDownload, FiMail, FiGithub, FiLinkedin, FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'

const contactLinks = [
  {
    icon: <FiMail size={22} />,
    label: 'Email',
    value: 'matthew.sterniuk@gmail.com',
    href: 'mailto:matthew.sterniuk@gmail.com',
  },
  {
    icon: <FiGithub size={22} />,
    label: 'GitHub',
    value: 'github.com/msterniuk',
    href: 'https://github.com/msterniuk',
  },
  {
    icon: <FiLinkedin size={22} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/matthew-sterniuk',
    href: 'https://linkedin.com/in/matthew-sterniuk',
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error')
      setErrorMsg('Please fill out all fields.')
      return
    }

    setStatus('sending')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        const data = await res.json()
        setStatus('error')
        setErrorMsg(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please try again.')
    }
  }

  return (
    <PageTransition>
      <section className="section-padding pt-28">
        <div className="page-container">
          <SectionHeading
            title="Get In Touch"
            subtitle="Have a question or want to work together? Reach out."
          />

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Links */}
            <div className="space-y-5">
              {contactLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ x: 6 }}
                  className="glass-card p-4 md:p-5 flex items-center gap-3 md:gap-4 no-underline group"
                >
                  <div
                    className="p-3 rounded-lg"
                    style={{ background: 'var(--color-accent-glow)' }}
                  >
                    <span style={{ color: 'var(--color-accent)' }}>{link.icon}</span>
                  </div>
                  <div>
                    <p
                      className="text-xs font-mono uppercase tracking-wider mb-1"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {link.label}
                    </p>
                    <p
                      className="text-sm font-body group-hover:text-[var(--color-accent)] transition-colors"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {link.value}
                    </p>
                  </div>
                </motion.a>
              ))}

              {/* Resume Download */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="pt-4"
              >
                <a
                  href="/resume.pdf"
                  download
                  className="btn btn-primary px-6 py-3 rounded-lg font-body font-medium text-sm no-underline d-inline-flex align-items-center gap-2"
                >
                  <FiDownload size={16} />
                  Download Resume
                </a>

              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="glass-card p-5 md:p-6 lg:p-8"
            >
              <h3 className="font-display text-xl font-semibold mb-6">
                Send a Message
              </h3>

              <div className="space-y-4">
                <div>
                  <label
                    className="block text-xs font-mono uppercase tracking-wider mb-2"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    className="w-full px-4 py-3 rounded-lg text-sm font-body outline-none transition-colors"
                    style={{
                      background: 'var(--color-bg-card)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text)',
                      opacity: status === 'sending' ? 0.6 : 1,
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--color-accent)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--color-border)')}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-mono uppercase tracking-wider mb-2"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    className="w-full px-4 py-3 rounded-lg text-sm font-body outline-none transition-colors"
                    style={{
                      background: 'var(--color-bg-card)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text)',
                      opacity: status === 'sending' ? 0.6 : 1,
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--color-accent)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--color-border)')}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-mono uppercase tracking-wider mb-2"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Message
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    placeholder="What's on your mind?"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    className="w-full px-4 py-3 rounded-lg text-sm font-body outline-none resize-none transition-colors"
                    style={{
                      background: 'var(--color-bg-card)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text)',
                      opacity: status === 'sending' ? 0.6 : 1,
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--color-accent)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--color-border)')}
                  />
                </div>

                {/* Status Messages */}
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm font-mono px-4 py-3 rounded-lg"
                      style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}
                    >
                      <FiCheck size={16} /> Message sent successfully!
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm font-mono px-4 py-3 rounded-lg"
                      style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}
                    >
                      <FiAlertCircle size={16} /> {errorMsg}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  disabled={status === 'sending'}
                  className="btn btn-primary px-6 py-3 rounded-lg font-body font-medium text-sm d-flex align-items-center gap-2 mt-2"
                  style={{ opacity: status === 'sending' ? 0.7 : 1 }}
                  onClick={handleSubmit}
                >
                  {status === 'sending' ? (
                    <>
                      <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend size={14} />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

