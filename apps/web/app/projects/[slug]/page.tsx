import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { repositories, type Tool } from "../../catalog";
import { githubMetadata } from "../../github-metadata";
import { RepositoryRelease, Stars } from "../../repository-info";
import { projectImagePath, projectPath, siteName } from "../../site";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return repositories.map(({ name }) => ({ slug: name }));
}

async function getProject({ params }: ProjectPageProps) {
  const { slug } = await params;
  return repositories.find(({ name }) => name === slug) ?? notFound();
}

export async function generateMetadata(props: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(props);
  const name = project.displayName ?? project.name;
  const title = `${name} | ${siteName}`;
  const description = project.details;
  const path = projectPath(project.name);
  const image = {
    url: projectImagePath(project.name),
    width: 1200,
    height: 630,
    alt: `${name} from ${siteName}. ${project.screenshots[0].alt}.`,
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName, title, description, url: path, images: [image] },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

function ProjectScreenshot({
  shot,
  cover = false,
}: {
  shot: Tool["screenshots"][number];
  cover?: boolean;
}) {
  return (
    <figure className="project-screenshot">
      <a href={shot.src}>
        <img src={shot.src} alt={shot.alt} loading={cover ? "eager" : "lazy"} />
      </a>
      {shot.caption && <figcaption>{shot.caption}</figcaption>}
    </figure>
  );
}

export default async function ProjectPage(props: ProjectPageProps) {
  const project = await getProject(props);
  const metadata = githubMetadata[project.name];
  const [cover, ...gallery] = project.screenshots;

  return (
    <main>
      <section className="project-page">
        <header>
          <a className="brand" href="/">
            <i aria-hidden="true" />{siteName}
          </a>
          <nav aria-label="Main">
            <a href="/#repos">All repositories</a>
          </nav>
        </header>
        <div className="project-hero">
          <div>
            <h1>{project.displayName ?? project.name}</h1>
            <div className="tool-meta">
              <span className="tag">{project.category}</span>
              <Stars metadata={metadata} />
            </div>
            <p>{project.details}</p>
            <div className="actions">
              {project.href && <a className="cta" href={project.href}>Open tool ↗</a>}
              <a className={project.href ? undefined : "cta"} href={project.repo}>
                GitHub repository ↗
              </a>
            </div>
            <RepositoryRelease repo={project.repo} release={metadata?.release} />
          </div>
          <ProjectScreenshot shot={cover} cover />
        </div>
        {gallery.length > 0 && (
          <section className="project-gallery" aria-labelledby="project-gallery-title">
            <h2 id="project-gallery-title">More screenshots</h2>
            <div className="project-gallery-grid">
              {gallery.map((shot) => <ProjectScreenshot key={shot.src} shot={shot} />)}
            </div>
          </section>
        )}
        <footer>
          {siteName}<a href="https://github.com/L92-Labs">View organization ↗</a>
        </footer>
      </section>
    </main>
  );
}
