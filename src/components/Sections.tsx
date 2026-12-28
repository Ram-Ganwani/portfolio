import type { CSSProperties, ReactNode } from 'react'
import Icon, { BrandIcon } from './Icon'
import { certifications, education, jobs, practices, profile, projects, resumeUrl, technologies } from '../data/profile'

// Index used by CSS to stagger animations one after another
const order = (i: number) => ({ '--i': i }) as CSSProperties

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head reveal">
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

export function About() {
  return (
    <Section id="about" title="About">
      <div className="about-grid">
        <div className="about-text reveal">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 20)}>{paragraph}</p>
          ))}
        </div>
        <dl className="facts reveal" style={order(1)}>
          {profile.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

export function Technologies() {
  return (
    <Section id="technologies" title="Technologies" intro="What I use to build and run backend services.">
      <ul className="tech-grid">
        {technologies.map((tech, index) => (
          <li className="tech reveal" key={tech.name} style={order(index % 6)}>
            <BrandIcon icon={tech.icon} />
            <span>{tech.name}</span>
          </li>
        ))}
      </ul>
      <ul className="practices reveal">
        {practices.map((practice) => (
          <li key={practice}>
            <Icon name="check" size={16} /> {practice}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="timeline">
        {jobs.map((job) => (
          <li className="job reveal" key={job.company}>
            <div className="job-head">
              <div>
                <h3>{job.role}</h3>
                <p className="job-company">
                  {job.company} · {job.location}
                </p>
              </div>
              <span className="pill">{job.period}</span>
            </div>
            <p>{job.summary}</p>
            <ul className="job-points">
              {job.points.map((point, index) => (
                <li key={point.slice(0, 24)} style={order(index)}>
                  {point}
                </li>
              ))}
            </ul>
            <ul className="chips">
              {job.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" title="Projects" intro="One product I work on every day, and two I built on my own.">
      <div className="project-grid">
        {projects.map((project, index) => (
          <article
            className={`project reveal${project.highlights ? ' project-featured' : ''}`}
            key={project.title}
            style={order(index)}
          >
            <div className="project-meta">
              <span className={`tag${project.label === 'Personal' ? ' tag-alt' : ''}`}>{project.label}</span>
              <span>{project.year}</span>
            </div>
            <h3>{project.title}</h3>
            {project.body.map((paragraph) => (
              <p key={paragraph.slice(0, 20)}>{paragraph}</p>
            ))}
            {project.highlights && (
              <ul className="project-points">
                {project.highlights.map((point) => (
                  <li key={point.slice(0, 24)}>{point}</li>
                ))}
              </ul>
            )}
            <ul className="chips">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="edu-grid">
        <div className="edu-card reveal">
          <span className="pill">{education.period}</span>
          <h3>{education.degree}</h3>
          <p className="muted">
            {education.school} · {education.score}
          </p>
          <p className="edu-note">{education.note}</p>
        </div>
        <ul className="cert-list reveal" style={order(1)}>
          {certifications.map((cert) => (
            <li key={cert.name}>
              <span>{cert.issuer}</span>
              {cert.name}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact-inner reveal">
        <h2 id="contact-title">Let’s talk.</h2>
        <p>I’m looking for backend roles where I can keep working on systems people depend on. Email or call me.</p>
        <div className="contact-cards">
          <a className="contact-card" href={`mailto:${profile.email}`}>
            <Icon name="mail" size={22} />
            <span>Email</span>
            <strong>{profile.email}</strong>
          </a>
          <a className="contact-card" href={profile.phoneHref}>
            <Icon name="phone" size={22} />
            <span>Phone</span>
            <strong>{profile.phone}</strong>
          </a>
          <a className="contact-card" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <Icon name="linkedin" size={22} />
            <span>LinkedIn</span>
            <strong>ram-ganwani</strong>
          </a>
        </div>
        <a className="btn btn-primary" href={resumeUrl} download>
          <Icon name="file" size={18} /> Download resume
        </a>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="muted">
          <Icon name="pin" size={14} /> {profile.location}
        </p>
      </div>
    </footer>
  )
}
