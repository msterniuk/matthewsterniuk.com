import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'

const experiences = [
  {
    role: 'Incoming AI Intern',
    company: 'InterContinental Hotels Group',
    location: 'Atlanta, Georgia',
    period: 'Jun 2026 — Aug 2026',
    description:
      'Incoming summer AI internship at IHG, one of the world\'s leading hospitality companies.',
  },
  {
    role: 'Software Lead',
    company: 'Texas A&M Robotics Team & Leadership Experience',
    location: 'College Station, Texas',
    period: 'Aug 2025 — Present',
    description:
      'Selected to competitive first-choice project team (4% acceptance rate) building swarm robotic systems for collaboration within decentralized mesh networks. Leading a team of 15 in architecting software for a distributed system of robots to perceive, comprehend, and navigate their environment using advanced computer vision and path-finding techniques.',
  },
  {
    role: 'Cybersecurity Researcher',
    company: 'AI for Government, Grid, Infrastructure & Engineering Security (AGGIES Lab)',
    location: 'College Station, Texas',
    period: 'Jul 2025 — Present',
    description:
      'Pursuing research under Dr. Shreyas Kumar at the intersection of AI, cybersecurity, and physical systems. Advancing a Systematization of Knowledge paper slated for publication in IEEE Euro S&P (Lisbon 2026) on cybersecurity threats to critical infrastructure such as water treatment facilities. Accepted to the Global Cyber Research Institute Summit for a research poster on novel detection methods for MITM and spoofing attacks.',
  },
  {
    role: 'Co-Founder & Technical Lead',
    company: '404 Group Not Found — Non-Profit Organization',
    location: 'Chicago, Illinois',
    period: 'Aug 2023 — Jun 2025',
    description:
      'Improved educational outcomes for hundreds of disadvantaged and special education students by leading a team of 3 in developing custom scheduling software to replace legacy systems and workflows. Slated to reach over 1,000 users by Fall 2025. Acted as a liaison between a small technical team and senior administration.',
  },
  {
    role: 'National Scholar Ambassador',
    company: 'Texas A&M National Scholars Ambassadors',
    location: 'College Station, Texas',
    period: 'Aug 2025 — Present',
    description:
      'Selected after a competitive 3-stage application process. Work closely with the Office of Undergraduate Recruitment and fellow ambassadors to host recruitment panels, lunches, and outreach events with the goal of increasing the number of National Scholars committed to Texas A&M.',
  },
]

const projects = [
  {
    title: 'The Aggie Map™',
    badge: 'HowdyHack 2025 Winner — Best Aggie Hack',
    description:
      'Award-winning full-stack application built for 81,000+ students to discover study spots, dining hall lines, and local events. Features an integrated AI chatbot, interactive maps displaying foot traffic on campus, and predictive analytics for events. Led the architecture for a team of 4.',
    tags: ['React', 'Node.js', 'GoogleMaps API', 'AI'],
    github: null,
    live: null,
  },
  {
    title: 'LeetCoach',
    badge: 'HackHarvard 2025',
    description:
      'Novel platform using machine learning in conjunction with facial recognition and body language analysis to help prepare users for technical interviews. Incorporates soft skill analysis using ML and computer vision alongside traditional technical evaluations. Presented to 500+ judges and attendees.',
    tags: ['Python', 'Machine Learning', 'Computer Vision', 'FastAPI'],
    github: null,
    live: 'https://leetcoach-six.vercel.app/',
  },
  {
    title: 'NCP Flexes',
    badge: null,
    description:
      'Founded a software organization to develop scheduling software for a high school. Recruited members, integrated stakeholders including club sponsors, school administration, and end users. Grew to over 1,000 users ranging from freshmen to senior administration members.',
    tags: ['Full-Stack', 'Leadership', 'Non-Profit'],
    github: null,
    live: null,
  },
]

export default function Experience() {
  return (
    <PageTransition>
      <section className="section-padding pt-28">
        <div className="page-container">
          {/* Experience Section */}
          <SectionHeading
            title="Experience"
            subtitle="Where I've worked and what I've done."
          />

          <div className="space-y-4 md:space-y-6 mb-12 md:mb-20">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-4 md:p-6 lg:p-8"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 md:mb-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold">
                      {exp.role}
                    </h3>
                    <p className="accent-text font-mono text-sm">{exp.company}</p>
                    {exp.location && (
                      <p
                        className="font-mono text-xs mt-1"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {exp.location}
                      </p>
                    )}
                  </div>
                  <span
                    className="font-mono text-xs mt-2 md:mt-0"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {exp.period}
                  </span>
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Projects Section */}
          <SectionHeading
            title="Projects"
            subtitle="Some things I've built."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card p-4 md:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-display text-lg font-semibold">
                      {project.title}
                    </h4>
                    <div className="flex gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'var(--color-text-muted)' }}
                          className="hover:!text-[var(--color-accent)] transition-colors"
                          aria-label="GitHub"
                        >
                          <FiGithub size={18} />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'var(--color-text-muted)' }}
                          className="hover:!text-[var(--color-accent)] transition-colors"
                          aria-label="Live Demo"
                        >
                          <FiExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                  {project.badge && (
                    <p
                      className="font-mono text-xs mb-3 px-2 py-1 rounded-full inline-block"
                      style={{
                        background: 'var(--color-accent-glow)',
                        color: 'var(--color-accent)',
                      }}
                    >
                      {project.badge}
                    </p>
                  )}
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-3 py-1 rounded-full"
                      style={{
                        background: 'var(--color-accent-glow)',
                        color: 'var(--color-accent)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
