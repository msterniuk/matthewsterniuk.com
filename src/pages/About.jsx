import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: ['Python', 'C++', 'Java', 'TypeScript', 'JavaScript', 'Rust', 'SQL', 'C', 'HTML5', 'CSS3'],
  },
  {
    title: 'AI / ML',
    skills: ['Google ADK', 'RAG', 'LLM APIs', 'Vector Search', 'Embeddings', 'Prompt Engineering'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['React', 'React Native', 'Node.js', 'FastAPI', 'Express', 'Django', 'Pandas', 'NumPy', 'scikit-learn', 'Selenium', 'SQLite'],
  },
  {
    title: 'DevOps & Systems',
    skills: ['Git', 'Docker', 'Kubernetes', 'AWS', 'GCP', 'BigQuery', 'PostgreSQL', 'Linux', 'Nginx', 'MCP Servers', 'REST APIs', 'Agile', 'Jira'],
  },
]

const education = [
  {
    school: 'Texas A&M University',
    degree: 'Bachelor of Science — Computer Science',
    period: 'Jul 2025 — May 2028',
    detail: 'CS & Engineering Honors',
  },
]

const awards = [
  'Brown Foundation Scholar ($240,000+ Full Ride)',
  'National Merit Scholar',
  'Presidents Endowed Scholar',
  'Delbert Whittaker Scholar',
  'Scott A. Woodward Memorial Scholar',
  'CS & Engineering Honors',
]

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
}

export default function About() {
  return (
    <PageTransition>
      <section className="section-padding pt-28">
        <div className="page-container">
          <SectionHeading
            title="About Me"
          />

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-stretch mb-12 md:mb-20">
            {/* Bio */}
            <motion.div {...fadeUp} className="flex flex-col justify-center">
              <p
                className="text-base leading-relaxed mb-4"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Hi there! I'm Matthew and I'm currently studying Computer Science
                and Mathematics at Texas A&M University. My interests lie in all
                things software, but recently I've been especially interested in the
                intersection of artificial intelligence with hardware, such as
                robotics and physical systems.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: 'var(--color-text-muted)' }}
              >
                I'm always open to connecting and exploring new opportunities —
                whether it's research collaboration, open-source contributions, or
                just chatting about tech. Feel free to shoot me a message at <a href="mailto:matthew.sterniuk@gmail.com" className="accent-text hover:underline transition-colors">matthew.sterniuk@gmail.com</a>.
              </p>
            </motion.div>

            {/* Education */}
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.15 }} className="flex flex-col">
              <h3
                className="font-display text-2xl font-semibold mb-5"
                style={{ color: 'var(--color-text)' }}
              >
                Education
              </h3>
              <div className="space-y-4 flex-grow flex flex-col justify-center">
                {education.map((edu) => (
                  <div key={edu.school} className="glass-card p-4 md:p-6">
                    <h4 className="font-display text-lg font-semibold">
                      {edu.school}
                    </h4>
                    <p className="accent-text font-mono text-base">{edu.degree}</p>
                    <p
                      className="font-mono text-sm mt-1"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {edu.period}
                    </p>
                    {edu.detail && (
                      <p
                        className="text-sm mt-1"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {edu.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Skills by Category */}
          <motion.div {...fadeUp} className="mb-12 md:mb-20">
            <h3
              className="font-display text-xl font-bold mb-6"
              style={{ color: 'var(--color-text)' }}
            >
              Technical Skills
            </h3>
            <div className="space-y-6">
              {skillCategories.map((cat) => (
                <div key={cat.title}>
                  <p
                    className="font-mono text-sm uppercase tracking-widest mb-3"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {cat.title}
                  </p>
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {cat.skills.map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: i * 0.04 }}
                        className="glass-card px-3 py-1.5 md:px-5 md:py-2.5 text-sm md:text-base font-mono"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Awards */}
          <motion.div {...fadeUp} className="mb-12 md:mb-20">
            <h3
              className="font-display text-lg font-semibold mb-5"
              style={{ color: 'var(--color-text)' }}
            >
              Honors & Awards
            </h3>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {awards.map((award, i) => (
                <motion.span
                  key={award}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="glass-card px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-mono"
                  style={{ color: 'var(--color-accent)' }}
                >
                  {award}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
