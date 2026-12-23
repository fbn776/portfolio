import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/app/components/solar-icon";
import { ProjectCard } from "@/app/components/project-card";
import { SiteFooter, SiteHeader } from "@/app/components/site";
import FeaturedProjectsData from "@/app/data/projects/FeaturedProjectsData";
import ProjectsData from "@/app/data/projects/ProjectsData";

export const metadata: Metadata = {
  title: "Projects",
  description: "Open-source projects and web experiments by Febin Nelson P.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="archive frame">
        <div className="archive-intro">
          <Link href="/#projects" className="text-link"><Icon name="left" /> Selected work</Link>
          <h1>Project archive<span className="hero-period">.</span></h1>
          <p>Languages, tools, and experiments for the browser.</p>
        </div>
        <div className="archive-grid">
          {[...FeaturedProjectsData, ...ProjectsData].map((project) => (
            <ProjectCard key={project.title} project={project} heading="h2" />
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
