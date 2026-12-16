import Navbar from './components/Navbar'

const EMAIL = 'matthew.sterniuk@gmail.com'

const experience = [
  {
    role: 'Data Engineering AI Intern',
    org: 'IHG Hotels & Resorts',
    location: 'Atlanta, Georgia',
    period: 'Jun 2026 — Aug 2026',
    bullets: [
      'Evaluation infrastructure behind Google ADK enterprise agents.',
    ],
  },
  {
    role: 'Software Lead',
    org: 'Texas A&M Robotics Team & Leadership Experience',
    location: 'College Station, Texas',
    period: 'Aug 2025 — Present',
    bullets: [
      'Simulation, mesh networks, and path planning for swarm robotics.',
    ],
  },
  {
    role: 'Cybersecurity Researcher',
    org: 'AI for Government, Grid, Infrastructure & Engineering Security',
    location: 'College Station, Texas',
    period: 'Jul 2025 — Present',
    bullets: [
      'Cybersecurity behind critical water infrastructure systems.',
    ],
  },
  {
    role: 'Co-Founder & Technical Lead',
    org: '404 Group Not Found',
    location: 'Chicago, Illinois',
    period: 'Aug 2023 — Jun 2025',
    bullets: [
      'Custom scheduling platform for 1000+ high school students.',
    ],
  },
  {
    role: 'Advisor',
    org: 'MaroonLife',
    period: 'Ongoing',
    bullets: [
      'Personalized campus event and occupancy aggregator with 500+ iOS downloads.',
    ],
  },
]

const hackathons = [
  {
    title: 'The Aggie Map™',
    badge: 'HowdyHack Winner',
    description:
      "Texas A&M's end to end solution for real time location capacity data.",
    href: 'https://devpost.com/software/currentlyuntitled',
  },
  {
    title: 'LeetCoach',
    badge: 'HackHarvard 2025',
    description:
      'Technical interview preparation platform using facial recognition / tone analysis to give soft skills feedback in real time.',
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

// Delbert Whittaker and Scott A. Woodward Memorial scholarships dropped: no official page found.
const scholarships = [
  {
    name: 'Brown Foundation Scholar',
    href: 'https://aggie.tamu.edu/financial-aid/types-of-aid/scholarships/undergraduate-scholarships/brown-foundation-scholarships',
  },
  {
    name: 'National Merit Scholar',
    href: 'https://aggie.tamu.edu/financial-aid/types-of-aid/scholarships/undergraduate-scholarships/national-scholars',
  },
  {
    name: "President's Endowed Scholar",
    href: 'https://aggieonestop.tamu.edu/financial-aid/types-of-aid/scholarships/undergraduate-scholarships/academic-scholarships',
  },
]

const amazon = (query) => `https://www.amazon.com/s?k=${encodeURIComponent(query).replace(/%20/g, '+')}`

const reading = [
  { title: 'Influence: The Psychology of Persuasion', author: 'Robert Cialdini', href: amazon('Influence The Psychology of Persuasion Cialdini') },
  { title: 'How to Win Friends and Influence People', author: 'Dale Carnegie', href: amazon('How to Win Friends and Influence People Dale Carnegie') },
  { title: 'The Compound Effect', author: 'Darren Hardy', href: amazon('The Compound Effect Darren Hardy') },
  { title: 'Anathem', author: 'Neal Stephenson', href: amazon('Anathem Neal Stephenson') },
  { title: 'Meditations', author: 'Marcus Aurelius', href: amazon('Meditations Marcus Aurelius') },
  { title: 'Never Split the Difference', author: 'Chris Voss', href: amazon('Never Split the Difference Chris Voss') },
  { title: 'The Personal MBA', author: 'Josh Kaufman', href: amazon('The Personal MBA Josh Kaufman') },
  { title: 'The 4-Hour Workweek', author: 'Timothy Ferriss', href: amazon('The 4-Hour Workweek Timothy Ferriss') },
  { title: 'The Intelligent Investor', author: 'Benjamin Graham', href: amazon('The Intelligent Investor Benjamin Graham') },
  { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', href: amazon('Thinking, Fast and Slow Daniel Kahneman') },
]

const education = [
  {
    school: 'Texas A&M University',
    degree: 'Bachelor of Science, Computer Science · CS & Engineering Honors',
    period: 'Jul 2025 — May 2028',
    scholarships,
  },
  {
    school: 'University of Edinburgh',
    degree: 'Certificate, Leadership',
    period: 'Jul 2025 — Aug 2025',
    detail: 'Full-ride, Brown-Smith sponsored leadership abroad experience.',
  },
  {
    school: 'Northside College Preparatory High School',
    degree: 'High School Diploma',
    period: 'Aug 2021 — May 2025',
    detail: 'President of NCP Flexes and the Computer Science Club.',
  },
]

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />

      <main id="main" className="column pb-24">
        <section id="bio" aria-labelledby="bio-title" className="pt-10">
          <h2 id="bio-title" className="section-title">Bio</h2>
          <div className="space-y-4 text-[17px] leading-relaxed">
            <p>
              I'm a software engineer interested in evaluation and AI systems that connect to physical hardware, such as robotics and critical infrastructure. This past summer I built the evaluation infrastructure behind IHG's enterprise agents, and I'm now working on swarm robotics at Texas A&amp;M while finishing my Computer Science degree.
            </p>
            <p>
              Outside of work, I enjoy basketball, jiu jitsu, weightlifting / bodybuilding, and rather pointless fitness challenges (IM Galveston 70.3, for instance). You can find some of my favorite reading below.
            </p>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-title" className="mt-20">
          <h2 id="experience-title" className="section-title">Experience</h2>

          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={job.role + job.org}>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-4">
                  <h3 className="font-semibold sm:whitespace-nowrap">
                    {job.role}, <span className="font-normal">{job.org}</span>
                  </h3>
                  {job.period && <p className="muted text-sm whitespace-nowrap sm:text-right">{job.period}</p>}
                </div>
                {job.location && <p className="muted text-sm">{job.location}</p>}
                <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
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
          <ol className="space-y-8">
            {education.map((e) => (
              <li key={e.school}>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-4">
                  <h3 className="font-semibold">{e.school}</h3>
                  <p className="muted text-sm sm:text-right">{e.period}</p>
                </div>
                <p className="text-[15px]">{e.degree}</p>
                {e.detail && <p className="muted mt-2 text-sm leading-relaxed">{e.detail}</p>}
                {e.scholarships && (
                  <p className="muted mt-2 text-sm leading-relaxed">
                    Scholarships:{' '}
                    {e.scholarships.map((s, i) => (
                      <span key={s.name}>
                        {i > 0 && ' · '}
                        <a href={s.href} target="_blank" rel="noopener noreferrer">
                          {s.name}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
              </li>
            ))}
          </ol>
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
          <p>Always happy to meet people doing interesting work. Email is the best way to reach me.</p>
          <p className="mt-2">
            <a href={`mailto:${EMAIL}`} className="text-base font-medium">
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
