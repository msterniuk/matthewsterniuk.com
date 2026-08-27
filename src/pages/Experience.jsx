import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'

const experiences = [
  {
    role: 'Data Engineering AI Intern',
    company: 'IHG Hotels & Resorts',
    location: 'Atlanta, Georgia',
    period: 'Jun 2026 — Aug 2026',
    description: [
      'Built NL agent for developers to query metadata for 186M+ BQ records, cutting SQL formulation time 80%+.',
      'Engineered eval suite gating agent deployments in CI/CD, replacing prompt-based QA to catch regressions.',
      'Shipped self-serve stay-data agent for 75+ users, eliminating ~20 weekly SQL requests and day-long turnarounds.',
    ],
  },
  {
    role: 'Software Lead',
    company: 'Texas A&M Robotics Team & Leadership Experience',
    location: 'College Station, Texas',
    period: 'Aug 2025 — Present',
    description: [
      'Led team of 15 building self-healing distributed mesh networks sustaining swarm connectivity up to 50 nodes.',
      'Built ROS2/Gazebo simulation pipeline across 3 sub-teams, cutting physical testing time by 91%.',
    ],
  },
  {
    role: 'Cybersecurity Researcher',
    company: 'AI for Government, Grid, Infrastructure & Engineering Security',
    location: 'College Station, Texas',
    period: 'Jul 2025 — Present',
    description: [
      'Authored Systematization of Knowledge paper under ACSAC 2026 final review analyzing 156 papers across attack taxonomies, data modalities, and evaluation methodologies for critical infrastructure security.',
      'Presented poster on infrastructure spoofing detection methods to 200+ researchers at GCRI Summit 2025.',
    ],
  },
  {
    role: 'Co-Founder & Technical Lead',
    company: '404 Group Not Found',
    location: 'Chicago, Illinois',
    period: 'Aug 2023 — Jun 2025',
    description: [
      'Cut admin workload 70%+ by automating manual Google Sheets / Forms workflow with scheduling software.',
      'Led a team of 3 building a school-wide scheduling platform with performant Rust concurrency handling traffic spikes at release-time, serving 100+ staff and coordinating tutoring / intervention sessions for 1050+ students.',
    ],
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
    live: 'https://devpost.com/software/currentlyuntitled',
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
  {
    title: 'door2destination',
    badge: null,
    description:
      'A cross-platform mobile travel application built in 24 hours. Features automatic baggage scanning, integrated Uber rideshares, hotel bundling, voice commands, and disruption-proof airport built-in navigation to provide users with a seamless end-to-end travel experience.',
    tags: ['React Native', 'FastAPI', 'Clerk', 'Mobile'],
    github: null,
    live: 'https://devpost.com/software/door2destination',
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
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 md:mb-5">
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

                <ul className="list-disc pl-5 space-y-2">
                  {exp.description.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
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
