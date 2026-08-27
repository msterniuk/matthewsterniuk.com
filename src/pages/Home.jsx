import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import PageTransition from '../components/PageTransition'

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export default function Home() {
  return (
    <PageTransition>
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: 'var(--color-glow-1)' }}
        />
        <div
          className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none"
          style={{ background: 'var(--color-glow-2)' }}
        />

        <div className="page-container relative">
          <motion.div
            variants={stagger}
            initial="initial"
            animate="animate"
            className="max-w-3xl"
          >
            <motion.p
              variants={fadeUp}
              className="font-mono text-base tracking-widest uppercase mb-4"
              style={{ color: 'var(--color-accent)' }}
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl md:text-6xl lg:text-8xl font-extrabold leading-tight mb-4 md:mb-6"
            >
              Matthew
              <br />
              Sterniuk
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl lg:text-2xl leading-relaxed mb-6 md:mb-8 max-w-xl"
              style={{ color: 'var(--color-text-muted)' }}
            >
              CS Honors @ Texas A&M · Prev AI Intern @ IHG Hotels & Resorts · Brown Foundation Scholar
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 md:gap-4 mb-8 md:mb-10">
              <Link
                to="/experience"
                className="btn btn-primary px-5 md:px-7 py-2.5 md:py-3 rounded-lg font-body font-medium text-sm md:text-base no-underline d-inline-flex align-items-center gap-2"
              >
                View My Work <FiArrowRight />
              </Link>
              <Link
                to="/contact"
                className="btn btn-outline-light px-5 md:px-7 py-2.5 md:py-3 rounded-lg font-body font-medium text-sm md:text-base no-underline"
              >
                Get In Touch
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={fadeUp} className="flex items-center gap-5">
              {[
                { icon: <FiGithub size={24} />, href: 'https://github.com/msterniuk', label: 'GitHub' },
                { icon: <FiLinkedin size={24} />, href: 'https://linkedin.com/in/matthew-sterniuk', label: 'LinkedIn' },
                { icon: <FiMail size={24} />, href: 'mailto:matthew.sterniuk@gmail.com', label: 'Email' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="transition-colors duration-200"
                  style={{ color: 'var(--color-text-muted)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-accent)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
                >
                  {s.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
