import Image from "next/image";
import Link from "next/link";
import heroArt from "../../public/art/structure.webp";
import portrait from "../../public/images/avatar.webp";
import { ContactForm } from "./components/contact-form";
import { Icon } from "./components/solar-icon";
import { PortfolioMotion } from "./components/motion";
import { ProjectCard } from "./components/project-card";
import { MotionHeading, SiteFooter, SiteHeader } from "./components/site";
import { Email, Phone } from "./data/ContactMe";
import MyLinks from "./data/Links";
import Resume from "./data/Resume";
import EducationData from "./data/about/EducationData";
import ExperienceData from "./data/about/ExperienceData";
import FeaturedProjectsData from "./data/projects/FeaturedProjectsData";
import ProjectsData from "./data/projects/ProjectsData";

const selected = [
  {
    project: FeaturedProjectsData[1],
    description: "A Lisp-inspired scripting language I built in TypeScript, with an interpreter you can try in the browser.",
    sizes: "(max-width: 700px) 92vw, (max-width: 1460px) 53vw, 750px",
  },
  {
    project: ProjectsData[0],
    description: "A browser experiment that turns a live camera feed into ASCII art in real time.",
    sizes: "(max-width: 700px) 92vw, (max-width: 1460px) 37vw, 510px",
  },
];

function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="hero frame">
      <div className="hero-art" aria-hidden="true" data-hero-art>
        <Image
          src={heroArt}
          alt=""
          fill
          preload
          sizes="(max-width: 700px) 100vw, (max-width: 1460px) 74vw, 1050px"
        />
      </div>
      <div className="hero-content">
        <h1 id="hero-title" aria-label="Febin Nelson P">
          <span className="hero-line" aria-hidden="true"><span data-hero-line>FEBIN</span></span>
          <span className="hero-line" aria-hidden="true"><span data-hero-line>NELSON<span className="hero-period">.</span></span></span>
        </h1>
        <div className="hero-summary">
          <p className="hero-role">Software engineer in Kerala, India</p>
          <p>I build backend systems, web apps, and small experiments for the browser.</p>
        </div>
        <div className="hero-actions">
          <a href="#projects" className="button button-accent">View my work <Icon name="down" /></a>
          <a href={Resume.driveLink} className="text-link">Résumé <Icon name="external" /></a>
        </div>
      </div>
      <div className="hero-caption" aria-hidden="true"><span></span> Structure in motion</div>
    </section>
  );
}

function Work() {
  return (
    <section id="projects" aria-labelledby="work-heading" className="work frame">
      <div className="section-heading">
        <MotionHeading id="work-heading" text="Selected work" />
        <Link href="/projects" prefetch={false} className="text-link archive-link">All projects <Icon name="external" /></Link>
      </div>
      <div className="work-grid">
        {selected.map(({ project, description, sizes }) => (
          <ProjectCard key={project.title} project={project} description={description} sizes={sizes} />
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="about">
      <div className="frame about-inner">
        <div className="about-photo">
          <Image src={portrait} alt="Febin Nelson" fill sizes="(max-width: 700px) 91vw, 37vw" />
        </div>
        <div className="about-copy">
          <MotionHeading id="about-heading" text="About me" />
          <p className="about-lede">I like building the parts that make a product work.</p>
          <p>I’m a software engineer and computer science graduate from RIT Kottayam. My work spans backend engineering, full-stack development, and system design. I’ve built data pipelines, accessible web interfaces, and tools to explore how the browser works.</p>
          <ul id="skills" className="tech-stack" aria-label="Selected technologies">
            {["Go", "Python", "TypeScript", "React", "Next.js", "PostgreSQL", "Docker", "AWS"].map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
          <a className="text-link" href={Resume.fileLink}>Download résumé <Icon name="download" /></a>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="experience frame">
      <MotionHeading id="experience-heading" text="Experience" />
      <div className="experience-list">
        {ExperienceData.map((role) => (
          <details className="experience-row" key={role.institute}>
            <summary>
              <span className="experience-date">{role.key}</span>
              <span className="experience-position">{role.position}<span className="experience-company">{role.institute}</span></span>
              <span className="expand-icon"><Icon name="plus" /></span>
            </summary>
            <p>{role.description}</p>
          </details>
        ))}
        <details className="experience-row" id="education">
          <summary>
            <span className="experience-date">Education</span>
            <span className="experience-position">Computer Science &amp; Engineering<span className="experience-company">RIT Kottayam</span></span>
            <span className="expand-icon"><Icon name="plus" /></span>
          </summary>
          <ul className="education-list">
            {EducationData.map((item) => (
              <li key={item.institution}>{item.institution} · {item.course} · {item.key}</li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="contact">
      <div className="contact-inner frame">
        <div className="contact-copy">
          <MotionHeading id="contact-heading" text="Let’s talk." />
          <p>Have a project in mind or want to talk about working together? I’d like to hear from you.</p>
          <a className="contact-email" href={`mailto:${Email}`}>{Email} <Icon name="external" /></a>
          <div className="contact-links">
            <a href={`tel:${Phone}`}>Phone <Icon name="external" /></a>
            <a href={MyLinks.instagram}>Instagram <Icon name="external" /></a>
            <a href={MyLinks.twitter}>X <Icon name="external" /></a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Experience />
        <Contact />
      </main>
      <SiteFooter home />
      <PortfolioMotion />
    </>
  );
}
