import Image, { type StaticImageData } from "next/image";
import type { IProjects } from "@/app/data/projects/IProjects";
import { Icon } from "./solar-icon";

export function ProjectCard({ project, description, cover, heading: Heading = "h3", sizes = "(max-width: 640px) 92vw, (max-width: 1000px) 45vw, 400px" }: {
  project: IProjects;
  description?: string;
  cover?: StaticImageData;
  heading?: "h2" | "h3";
  sizes?: string;
}) {
  const primary = project.website ?? project.github;
  return (
    <article className="project-card" data-reveal>
      <div className="project-media">
        <Image src={cover ?? project.screenShotSrc} alt="" fill sizes={sizes} />
      </div>
      <div className="project-meta">
        <div>
          <p className="project-tech">{project.technologies.join(" / ")}</p>
          <Heading className="project-title">{primary ? (
            <a href={primary} className="project-primary">
              {project.title}
              <span className="sr-only">{project.website ? " live demo" : " on GitHub"}</span>
              <span className="project-arrow"><Icon name="external" /></span>
            </a>
          ) : project.title}</Heading>
        </div>
      </div>
      <p className="project-description">{description ?? project.description}</p>
      {project.github && project.website && (
        <a className="text-link source-link" href={project.github}>Source code <span className="sr-only">for {project.title}</span><Icon name="external" /></a>
      )}
    </article>
  );
}
