import Avatar from './Avatar'
import CodeVisual from './CodeVisual'
import Icon from './Icon'
import { profile, resumeUrl } from '../data/profile'

export default function Hero() {
  const firstName = profile.name.slice(0, -1)

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <CodeVisual />
      <div className="container hero-content">
        <div className="hero-title">
          <Avatar />
          <h1 className="hero-name rise" style={{ animationDelay: '0.05s' }} aria-label={profile.name}>
            {firstName}
            <span className="dotted-i" aria-hidden="true">
              ı<span className="tittle" />
            </span>
          </h1>
        </div>

        <p className="hero-roles rise" style={{ animationDelay: '0.2s' }}>
          {[...profile.roles, profile.experience].map((role, index) => (
            <span key={role}>
              {index > 0 && <span className="sep" aria-hidden="true" />}
              {role}
            </span>
          ))}
        </p>

        <p className="hero-quote rise" style={{ animationDelay: '0.32s' }}>
          {profile.quote}
        </p>

        <div className="hero-actions rise" style={{ animationDelay: '0.44s' }}>
          <a className="btn btn-primary" href="#projects">
            View My Work <Icon name="arrow" size={18} />
          </a>
          <a className="btn btn-outline" href="#contact">
            Contact Me
          </a>
        </div>

        <ul className="hero-links rise" style={{ animationDelay: '0.56s' }} aria-label="Contact links">
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" /> LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`}>
              <Icon name="mail" /> Email
            </a>
          </li>
          <li>
            <a href={profile.phoneHref}>
              <Icon name="phone" /> {profile.phone}
            </a>
          </li>
          <li>
            <a href={resumeUrl} download>
              <Icon name="file" /> Resume
            </a>
          </li>
        </ul>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  )
}
