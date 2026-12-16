import Navbar from './components/Navbar'

const EMAIL = 'matthew.sterniuk@gmail.com'

const experience = [
  {
    role: 'Data Engineering AI Intern',
    org: 'IHG Hotels & Resorts',
    location: 'Atlanta, Georgia',
    period: 'Jun 2026 — Aug 2026',
    bullets: [
      'Built NL agent for developers to query metadata for 186M+ BQ records, cutting SQL formulation time 80%+.',
      'Engineered eval suite gating agent deployments in CI/CD, replacing prompt-based QA to catch regressions.',
      'Shipped self-serve stay-data agent for 75+ users, eliminating ~20 weekly SQL requests and day-long turnarounds.',
    ],
  },
  {
    role: 'Software Lead',
    org: 'Texas A&M Robotics Team & Leadership Experience',
    location: 'College Station, Texas',
    period: 'Aug 2025 — Present',
    bullets: [
      'Led team of 15 building self-healing distributed mesh networks sustaining swarm connectivity up to 50 nodes.',
      'Built ROS2/Gazebo simulation pipeline across 3 sub-teams, cutting physical testing time by 91%.',
    ],
  },
  {
    role: 'Cybersecurity Researcher',
    org: 'AI for Government, Grid, Infrastructure & Engineering Security',
    location: 'College Station, Texas',
    period: 'Jul 2025 — Present',
    bullets: [
      'Authored Systematization of Knowledge paper under ACSAC 2026 final review analyzing 156 papers across attack taxonomies, data modalities, and evaluation methodologies for critical infrastructure security.',
      'Presented poster on infrastructure spoofing detection methods to 200+ researchers at GCRI Summit 2025.',
    ],
  },
  {
    role: 'Co-Founder & Technical Lead',
    org: '404 Group Not Found',
    location: 'Chicago, Illinois',
    period: 'Aug 2023 — Jun 2025',
    bullets: [
      'Cut admin workload 70%+ by automating manual Google Sheets / Forms workflow with scheduling software.',
      'Led a team of 3 building a school-wide scheduling platform with performant Rust concurrency handling traffic spikes at release-time, serving 100+ staff and coordinating tutoring / intervention sessions for 1050+ students.',
      'Grew the platform to 1,000+ users, from freshmen to senior administration.',
    ],
  },
]

const hackathons = [
  {
    title: 'The Aggie Map™',
    badge: 'HowdyHack 2025 — Best Aggie Hack',
    description:
      'Full-stack app for 81,000+ students to find study spots, dining hall lines, and local events. Integrated AI chatbot, campus foot-traffic maps, and event analytics. Led architecture for a team of 4.',
    href: 'https://devpost.com/software/currentlyuntitled',
  },
  {
    title: 'LeetCoach',
    badge: 'HackHarvard 2025',
    description:
      'Platform using machine learning with facial recognition and body language analysis to prepare users for technical interviews. Presented to 500+ judges and attendees.',
    href: 'https://leetcoach-six.vercel.app/',
  },
  {
    title: 'door2destination',
    badge: '24-hour build',
    description:
      'Cross-platform mobile travel app: automatic baggage scanning, Uber rideshares, hotel bundling, voice commands, and airport navigation.',
    href: 'https://devpost.com/software/door2destination',
  },
]

// TODO: scholarship links need sign-off before they are added as href values.
const scholarships = [
  'Brown Foundation Scholar ($240,000+ full ride)',
  'National Merit Scholar',
  'Presidents Endowed Scholar',
  'Delbert Whittaker Scholar',
  'Scott A. Woodward Memorial Scholar',
]

// TODO: replace placeholders with real titles and links.
const reading = [
  { title: 'Book title (placeholder)', author: 'Author', href: null },
]

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />

      <main id="main" className="column pb-24">
        <section id="bio" aria-labelledby="bio-title" className="pt-12 md:pt-20">
          <h1 id="bio-title" className="text-4xl md:text-5xl font-bold tracking-tight">
            Matthew Sterniuk
          </h1>
          <p className="muted mt-3 text-base md:text-lg">
            Software engineer · CS at Texas A&amp;M · AI intern at IHG Hotels &amp; Resorts
          </p>
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed">
            <p>
              I'm a Computer Science student at Texas A&amp;M, currently building an AI data agent as a
              Data Engineering AI Intern at IHG Hotels &amp; Resorts. I co-founded 404 Group Not Found,
              which built scheduling software for a high school, and I lead the software team on
              Texas A&amp;M's robotics team.
            </p>
            <p>
              I work on AI systems that connect to physical hardware, from robotics to critical
              infrastructure security. I'm always glad to talk about research collaboration,
              open-source work, or new opportunities.
            </p>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-title" className="mt-20">
          <h2 id="experience-title" className="section-title">Experience</h2>

          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={job.role + job.org}>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-4">
                  <h3 className="font-semibold">
                    {job.role}, <span className="font-normal">{job.org}</span>
                  </h3>
                  <p className="muted text-sm sm:text-right">{job.period}</p>
                </div>
                <p className="muted text-sm">{job.location}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <h3 className="font-semibold mt-12 mb-4">Hackathons</h3>
          <ul className="space-y-6">
            {hackathons.map((h) => (
              <li key={h.title}>
                <p className="font-semibold">
                  <a href={h.href} target="_blank" rel="noopener noreferrer">
                    {h.title}
                  </a>
                  <span className="muted font-normal text-sm"> · {h.badge}</span>
                </p>
                <p className="mt-1 text-[15px] leading-relaxed">{h.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="education" aria-labelledby="education-title" className="mt-20">
          <h2 id="education-title" className="section-title">Education</h2>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-4">
            <h3 className="font-semibold">Texas A&amp;M University</h3>
            <p className="muted text-sm sm:text-right">Jul 2025 — May 2028</p>
          </div>
          <p className="text-[15px]">Bachelor of Science, Computer Science · CS &amp; Engineering Honors</p>
          <p className="muted mt-4 text-sm leading-relaxed">
            Scholarships: {scholarships.join(' · ')}
          </p>
        </section>

        <section id="reading" aria-labelledby="reading-title" className="mt-20">
          <h2 id="reading-title" className="section-title">Reading</h2>
          <ul className="space-y-2 text-[15px]">
            {reading.map((book) => (
              <li key={book.title}>
                {book.href ? (
                  <a href={book.href} target="_blank" rel="noopener noreferrer">
                    {book.title}
                  </a>
                ) : (
                  book.title
                )}
                <span className="muted"> — {book.author}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="writing" aria-labelledby="writing-title" className="mt-20">
          <h2 id="writing-title" className="section-title">Writing</h2>
          <p className="muted">Coming soon.</p>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="mt-20">
          <h2 id="contact-title" className="section-title">Contact</h2>
          <p>Email is the best way to reach me.</p>
          <p className="mt-2">
            <a href={`mailto:${EMAIL}`} className="text-lg font-medium">
              {EMAIL}
            </a>
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            <li>
              <a href="https://github.com/msterniuk" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/matthew-sterniuk" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="/resume.pdf" download>
                Resume (PDF)
              </a>
            </li>
          </ul>
        </section>
      </main>
    </>
  )
}
