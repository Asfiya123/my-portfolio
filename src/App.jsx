import { useEffect, useState } from 'react'
import {
  FaEnvelope,
  FaWhatsapp,
  FaLinkedinIn,
  FaSun,
  FaMoon,
  FaDownload,
} from 'react-icons/fa'
import {
  profile,
  facts,
  tracks,
  skillGroups,
  internship,
  education,
  certifications,
} from './data'
import './App.css'

/* ---------- Contact links (email, WhatsApp, LinkedIn) ---------- */
const contacts = [
  {
    key: 'email',
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}?subject=${encodeURIComponent(
      profile.emailSubject
    )}&body=${encodeURIComponent(profile.emailBody)}`,
    Icon: FaEnvelope,
    external: false,
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    value: profile.phone,
    href: `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
      profile.whatsappMessage
    )}`,
    Icon: FaWhatsapp,
    external: true,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    value: 'asfiya-yusuf',
    href: profile.linkedin,
    Icon: FaLinkedinIn,
    external: true,
  },
]

function ContactLinks() {
  return (
    <ul className="contact-links">
      {contacts.map(({ key, label, value, href, Icon, external }) => (
        <li key={key}>
          <a
            className="contact-link"
            href={href}
            {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          >
            <span className="contact-icon">
              <Icon />
            </span>
            <span className="contact-text">
              <span className="contact-label">{label}</span>
              <span className="contact-value">{value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/* ---------- Dark / light theme ---------- */
function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'light'
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage can be blocked, the toggle still works */
    }
  }, [theme])

  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  return [theme, toggle]
}

/* ---------- Experience tabs ---------- */
function Experience() {
  const [active, setActive] = useState(tracks[0].id)
  const track = tracks.find((t) => t.id === active)

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>

        <div className="role">
          <div>
            <h3>Application Developer Associate</h3>
            <p>Telus International</p>
          </div>
          <span className="badge">4 years</span>
        </div>

        <div className="tabs" role="tablist" aria-label="Areas of work">
          {tracks.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={t.id === active}
              aria-controls="track-panel"
              className={`tab ${t.id === active ? 'active' : ''}`}
              onClick={() => setActive(t.id)}
            >
              {t.title}
            </button>
          ))}
        </div>

        <div
          key={active}
          className="panel"
          role="tabpanel"
          id="track-panel"
          aria-labelledby={`tab-${active}`}
        >
          <h4>{track.subtitle}</h4>
          <ul>
            {track.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- Page ---------- */
export default function App() {
  const [theme, toggleTheme] = useTheme()

  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <a href="#top" className="brand">
            {profile.name}
          </a>
          <nav className="nav-links" aria-label="Main">
            <a className="hide-sm" href="#about">About</a>
            <a className="hide-sm" href="#skills">Skills</a>
            <a className="hide-sm" href="#experience">Experience</a>
            <a className="hide-sm" href="#background">Education</a>
            <a className="hide-sm" href="#contact">Contact</a>
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </button>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-reveal">
            <h1 className="hero-name">{profile.name}</h1>
            <p className="hero-title">
              {profile.title} with 4 years of experience
            </p>
            <p className="hero-headline">{profile.headline}</p>

            <div className="hero-actions">
              <a className="btn primary" href={profile.resume} download>
                <FaDownload /> Download resume
              </a>
            </div>

            <ContactLinks />

            <dl className="facts">
              {facts.map((f) => (
                <div key={f.value} className="fact">
                  <dt>{f.value}</dt>
                  <dd>{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <h2 className="section-title">About me</h2>
            <p className="prose">{profile.summary}</p>
            <p className="prose">{profile.about2}</p>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container">
            <h2 className="section-title">Skills</h2>
            <dl className="skills">
              {skillGroups.map((g) => (
                <div className="skill-row" key={g.group}>
                  <dt>{g.group}</dt>
                  <dd>
                    {g.items.map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Experience />

        <section id="background" className="section">
          <div className="container two-col">
            <div>
              <h2 className="section-title">Education</h2>
              <ul className="stack">
                {education.map((e) => (
                  <li key={e.degree}>
                    <strong>{e.degree}</strong>
                    <span>{e.school}</span>
                    {e.years && <span className="muted">{e.years}</span>}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="section-title">Certifications</h2>
              <ul className="stack">
                {certifications.map((c) => (
                  <li key={c}>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>

              <h3 className="sub-title">Internship</h3>
              <p>
                <strong>{internship.role}</strong>, {internship.company}
              </p>
              <ul className="bullets">
                {internship.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <h2 className="section-title">Contact me</h2>
            <p className="prose">
              I am open to new opportunities. Choose whichever way is easiest
              for you, and I will reply as soon as I can.
            </p>
            <ContactLinks />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {profile.name}
        </div>
      </footer>
    </>
  )
}