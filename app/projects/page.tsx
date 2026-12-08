import Image from "next/image";

interface Project {
  name: string;
  description: string;
  image: string;
  link?: string;
  destination?: string;
  technologies?: string[];
}

const projects: Project[] = [
  {
    name: "Skolarly",
    description:
      "An AI-powered study platform with lesson explanations, quiz generation, AI tutoring, study planning, document uploads, and RAG support.",
    image: "/skolarly.png",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Google Gemini",
    ],
  },
  {
    name: "My Portfolio",
    description: "My Operating System (OS) Final Project.",
    image: "/portfolio.png",
    link: "https://jessiecatubay.vercel.app",
    destination: "Visit portfolio",
  },
  {
    name: "E-Commerce",
    description: "A simple e-commerce website built with React for a midterm project.",
    image: "/ecommerce.png",
    link: "https://final-apps-dev-midterm.vercel.app/",
    destination: "View live project",
  },
  {
    name: "CareSync",
    description:
      "A remote care-button system for elderly communication, built together with Jameboy Escartin.",
    image: "/caresync.jpg",
    link: "https://www.youtube.com/watch?v=i0rPkd9anr8&feature=youtu.be",
    destination: "Watch project video",
  },
];

export default function Projects() {
  return (
    <section className="projects-page page-enter">
      <div className="projects-intro">
        <div>
          <span className="eyebrow">Selected work</span>
          <h1 className="page-title">Projects.</h1>
          <p className="page-intro">
            A collection of my recent work and development practice.
          </p>
        </div>
        <span className="section-index">04 projects / Portfolio</span>
      </div>

      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-row" key={project.name}>
            <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
            <div className="project-copy">
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              {project.technologies && (
                <ul className="skill-list project-tech-list" aria-label={`${project.name} technologies`}>
                  {project.technologies.map((technology) => (
                    <li className="skill-tag" key={technology}>{technology}</li>
                  ))}
                </ul>
              )}
              {project.link && project.destination && (
                <a
                  className="project-link"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{project.destination}</span>
                  <span className="button-arrow" aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            <div className="project-row-image">
              <Image
                src={project.image}
                alt={`${project.name} project preview`}
                width={960}
                height={600}
                sizes="(max-width: 680px) 70vw, (max-width: 900px) 30vw, 25vw"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
