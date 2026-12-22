import Link from "next/link";
import { Icon } from "./components/solar-icon";
import { SiteFooter, SiteHeader } from "./components/site";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="not-found frame">
        <h1>Page not found<span className="hero-period">.</span></h1>
        <p>The page you’re looking for may have moved.</p>
        <Link href="/" className="button button-accent">Back to home <Icon name="right" /></Link>
      </main>
      <SiteFooter />
    </>
  );
}
