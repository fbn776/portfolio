import Image from "next/image";
import Link from "next/link";
import heroArt from "../../public/art/workstation.webp";
import disk from "../../public/art/disk.webp";
import camera from "../../public/art/camera.webp";
import { KeralaClock } from "./components/clock";
import { Workstation } from "./components/workstation";
import { Inventory } from "./components/inventory";
import portrait from "../../public/images/avatar.webp";
import { ContactForm } from "./components/contact-form";
import { Icon } from "./components/solar-icon";
import { PortfolioMotion } from "./components/motion";
import { ProjectCard } from "./components/project-card";
import { MotionHeading, SiteFooter, SiteHeader, SocialLinks } from "./components/site";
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
    description: "A Lisp-inspired language with a TypeScript interpreter. Write and run a script right in your browser.",
    cover: disk,
  },
  {
    project: ProjectsData[0],
    description: "A live camera that redraws each frame in text, picking characters to match the brightness of each pixel.",
    cover: camera,
  },
];

function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="hero frame">
      <div className="desk">
        <div className="hero-content">
          <h1 id="hero-title" aria-label="Febin Nelson P">
            <span data-hero-line aria-hidden="true">Febin</span>
            <span data-hero-line aria-hidden="true">Nelson<span className="pixel-stop" /></span>
          </h1>
          <p className="hero-summary">
            <strong>Software engineer</strong> with a soft spot for backend systems, developer tools, and playful products.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-accent">View work <Icon name="down" /></a>
            <a href={Resume.driveLink} className="button button-outline">Résumé <Icon name="external" /></a>
          </div>
        </div>
        <Workstation>
          <div className="computer">
            <Image
              src={heroArt}
              alt="A smiling retro computer with a coiled blue keyboard cable"
              preload
              sizes="(max-width: 740px) 70vw, (max-width: 1500px) 40vw, 580px"
            />
          </div>
          <span aria-hidden="true" className="spark spark-one" />
          <span aria-hidden="true" className="spark spark-two" />
          <span aria-hidden="true" className="spark spark-three" />
        </Workstation>
      </div>
      <div className="desk-bar">
        <div className="location"><Icon name="globe" /> Kerala, India <KeralaClock /></div>
        <a href="#projects" className="scroll-link" aria-label="Scroll to work"><Icon name="down" /></a>
        <div className="social-links"><SocialLinks /></div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="projects" tabIndex={-1} aria-labelledby="work-heading" className="work frame">
      <div className="section-heading">
        <MotionHeading id="work-heading" text="Selected work" />
        <Link href="/projects" prefetch={false} className="text-link archive-link">All projects <Icon name="right" /></Link>
      </div>
      <article className="feature" data-reveal>
        <div className="feature-copy">
          <h3>Hotel search at Strollby</h3>
          <p>A hotel might call a bed a “king” in one listing and bury that detail in a paragraph in another. How do you filter for it?</p>
          <p>I built an LLM-assisted pipeline to turn over 16,000 room descriptions into structured inventory. Try these sample records to see the fields a search can use.</p>
          <p className="project-tech">Python / FastAPI / MongoDB / GraphQL</p>
        </div>
        <Inventory />
      </article>
      <div className="work-grid">
        {selected.map(({ project, description, cover }) => (
          <ProjectCard key={project.title} project={project} description={description} cover={cover}
            sizes="(max-width: 740px) 57vw, (max-width: 1460px) 23vw, 320px" />
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-heading" className="about">
      <div className="frame about-inner">
        <div className="about-photo" data-reveal>
          <Image src={portrait} alt="Febin Nelson" fill sizes="(max-width: 700px) 91vw, 37vw" />
        </div>
        <div className="about-copy">
          <MotionHeading id="about-heading" text="About me" />
          <p className="about-lede">I like knowing what happens after you click.</p>
          <p>I’m Febin Nelson P, a software engineer based in Kerala, India. I studied computer science at RIT Kottayam. I’ve worked on real-time transcription, booking assistants, and hotel search. I also like building small experiments to see what a browser can do.</p>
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
    <section id="experience" tabIndex={-1} aria-labelledby="experience-heading" className="experience frame">
      <MotionHeading id="experience-heading" text="Experience" />
      <div className="experience-list" data-reveal>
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
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="contact">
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
