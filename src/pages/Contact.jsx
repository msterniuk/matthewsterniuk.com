import { motion } from 'framer-motion'
import { FiDownload, FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'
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

            {/* Contact Form (basic — no backend) */}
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
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-lg text-sm font-body outline-none transition-colors"
                    style={{
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text)',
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
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-lg text-sm font-body outline-none transition-colors"
                    style={{
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text)',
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
                    placeholder="What's on your mind?"
                    className="w-full px-4 py-3 rounded-lg text-sm font-body outline-none resize-none transition-colors"
                    style={{
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--color-accent)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--color-border)')}
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-primary px-6 py-3 rounded-lg font-body font-medium text-sm d-flex align-items-center gap-2 mt-2"
                  onClick={() => alert('Connect this to a backend service like Formspree, EmailJS, or a serverless function!')}
                >
                  <FiSend size={14} />
                  Send Message
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
