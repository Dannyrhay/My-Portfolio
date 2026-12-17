import { useEffect, useState } from "react"
import { CodeXml, Mail, MapPin, Moon, Quote, Sun } from "lucide-react"

import portrait from "../Asserts/pic1.jpg"
import weddingPortrait from "@/assets/wedding-testimonial.webp"
import { MobileMenu } from "@/components/mobile-menu"
import { ProjectWork } from "@/components/project-work"
import { SceneNavigation } from "@/components/scene-navigation"
import { TechnologyStack } from "@/components/technology-stack"
import { Button } from "@/components/ui/button"
import { education, experience, profile, weddingTestimonial } from "@/content/portfolio"

const navigation = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
]

function Header() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark")

  function toggleTheme() {
    const theme = dark ? "light" : "dark"
    document.documentElement.dataset.theme = theme
    setDark(!dark)

    try {
      // index.html reads this key before first paint; keep the two in sync.
      localStorage.setItem("portfolio-theme", theme)
    } catch {
      // The choice still applies to the current page if storage is blocked.
    }
  }

  return (
    <header className="site-header">
      <div className="page-wrap header-inner">
        <a className="brand" href="#home" aria-label={`${profile.name}, home`}>
          <span className="brand-mark"><CodeXml aria-hidden="true" /></span>
          <span>DOB</span>
        </a>
        <div className="header-actions">
          <Button variant="outline" aria-label={dark ? "Dark mode. Switch to light mode" : "Light mode. Switch to dark mode"} onClick={toggleTheme}>
            {dark ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
            {dark ? "Dark" : "Light"}
          </Button>
          <MobileMenu items={navigation} />
        </div>
        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map(item => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const [firstName, ...surname] = profile.name.split(" ")
  return (
    <section data-scene="Introduction" id="home" aria-labelledby="hero-heading">
      <div className="page-wrap hero-layout">
        <figure className="hero-portrait">
          <div className="portrait-window">
            <img src={portrait} alt={profile.name} width={864} height={1080} fetchPriority="high" />
          </div>
          <figcaption><MapPin aria-hidden="true" /> {profile.location}</figcaption>
        </figure>
        <div className="hero-copy">
          <h1 id="hero-heading">{firstName} <span>{surname.join(" ")}</span></h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-description">
            I build web products from the ground up, taking ideas from a rough sketch to a working release.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg"><a href="#projects">Explore my work</a></Button>
            <Button asChild variant="outline" size="lg"><a href="#contact">Get in touch</a></Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section data-scene="Experience" className="experience-section page-section" id="experience" aria-labelledby="experience-heading">
      <div className="page-wrap split-section">
        <div className="experience-intro">
          <h2 className="display-heading title-mask" id="experience-heading"><span>Experience</span></h2>
          <p className="section-copy">My work across software engineering, quality assurance, and network support.</p>
        </div>
        <ol className="experience-list" aria-label="Professional roles">
          {experience.map(job => (
            <li className="experience-row" key={`${job.company} ${job.role}`}>
              <p className="experience-date">{job.period}</p>
              <div>
                <h3>{job.role}</h3>
                <p className="experience-company">{job.company} <span>· {job.location}</span></p>
                <ul className="experience-highlights">
                  {job.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function About() {
  return (
    <section data-scene="About me" className="about-section page-section" id="about" aria-labelledby="about-heading">
      <div className="page-wrap">
        <h2 className="display-heading title-mask" id="about-heading"><span>About me</span></h2>
        <div className="about-layout">
          <div className="about-copy">
            {profile.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <TechnologyStack />
          <div className="education">
            <h3>Education & training</h3>
            <ul>
              {education.map(item => (
                <li key={item.program}>
                  <span>{item.program}</span>
                  <span className="education-meta">{item.provider} · {item.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section data-scene="Testimonials" className="testimonials-section page-section" id="testimonials" aria-labelledby="testimonials-heading">
      <div className="page-wrap">
        <h2 className="display-heading title-mask" id="testimonials-heading"><span>Testimonials</span></h2>
        <figure className="testimonial">
          <div className="testimonial-portrait">
            <img src={weddingPortrait} alt={weddingTestimonial.author} width={640} height={1120} loading="lazy" decoding="async" />
          </div>
          <div className="testimonial-body">
            <Quote className="testimonial-mark" aria-hidden="true" />
            <blockquote className="testimonial-quote">
              {weddingTestimonial.quote.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </blockquote>
          </div>
          <figcaption>
            <strong>{weddingTestimonial.author}</strong>
            <span>{weddingTestimonial.project}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer data-scene="Contact" className="site-footer" id="contact" aria-labelledby="contact-heading">
      <div className="page-wrap">
        <div className="footer-main">
          <div>
            <h2 className="display-heading title-mask" id="contact-heading"><span>Let’s talk</span></h2>
            <p>Have a project in mind or want to talk about a role?</p>
          </div>
          <div className="footer-actions">
            <Button asChild size="lg"><a href={`mailto:${profile.email}`}><Mail aria-hidden="true" /> Gmail</a></Button>
            <div className="social-links">
              <a href={profile.github}>GitHub</a>
              <a href={profile.linkedin}>LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    document.dispatchEvent(new Event("portfolio:ready"))
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <div className="scene-stage">
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <ProjectWork />
          <Experience />
          <About />
          <Testimonials />
        </main>
        <Contact />
      </div>
      <SceneNavigation />
    </>
  )
}
