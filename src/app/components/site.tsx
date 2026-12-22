import Link from "next/link";
import MyLinks from "@/app/data/Links";
import { Email } from "@/app/data/ContactMe";
import { Icon } from "./solar-icon";

export function SiteHeader() {
  return (
    <header className="site-header frame">
      <Link href="/" className="wordmark" aria-label="Febin Nelson, home">
        FN<span>.</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#projects" prefetch={false}>Work</Link>
        <Link href="/#about" prefetch={false}>About</Link>
      </nav>
      <Link href="/#contact" prefetch={false} className="header-contact">Get in touch <Icon name="external" /></Link>
    </header>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer className="site-footer frame">
      <Link href="/" className="wordmark" aria-label="Febin Nelson, home">FN<span>.</span></Link>
      <p>© {new Date().getFullYear()} Febin Nelson P</p>
      <div className="footer-links">
        <a href={MyLinks.github}>GitHub <Icon name="external" /></a>
        <a href={MyLinks.linkedin}>LinkedIn <Icon name="external" /></a>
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
