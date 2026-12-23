import Link from "next/link";
import MyLinks from "@/app/data/Links";
import { Email } from "@/app/data/ContactMe";
import { Icon } from "./solar-icon";
import { MobileMenu } from "./mobile-menu";

function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="Febin Nelson, home">
      <span aria-hidden="true" />fbn776
    </Link>
  );
}

export function SiteHeader() {
  const links = (
    <>
      <Link href="/#projects" prefetch={false}>Work</Link>
      <Link href="/#about" prefetch={false}>About</Link>
      <Link href="/#experience" prefetch={false}>Experience</Link>
    </>
  );
  return (
    <header className="site-header frame">
      <Wordmark />
      <nav className="site-navigation" aria-label="Main navigation">{links}</nav>
      <Link href="/#contact" prefetch={false} className="button button-dark header-contact">
        Get in touch <Icon name="external" />
      </Link>
      <MobileMenu>{links}</MobileMenu>
    </header>
  );
}

export function SocialLinks() {
  return (
    <>
      <a href={MyLinks.github}>GitHub <Icon name="external" /></a>
      <a href={MyLinks.linkedin}>LinkedIn <Icon name="external" /></a>
    </>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer className="site-footer frame">
      <Wordmark />
      <p>© {new Date().getFullYear()} Febin Nelson P</p>
      <div className="footer-links">
        <SocialLinks />
        <a href={home ? "#top" : `mailto:${Email}`}>{home ? "Back to top" : "Email"} <Icon name={home ? "up" : "external"} /></a>
      </div>
    </footer>
  );
}

export function MotionHeading({ id, text }: { id: string; text: string }) {
  return (
    <h2 id={id} data-motion-heading>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((word, index) => (
        <span className="heading-mask" aria-hidden="true" key={index}>
          <span className="heading-word">{word}</span>
        </span>
      ))}
    </h2>
  );
}
