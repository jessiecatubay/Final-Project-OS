import Image from "next/image";
import Link from "next/link";

const featuredProjects = [
  {
    name: "My Portfolio",
    description: "My Operating System (OS) Final Project.",
    image: "/portfolio.png",
    href: "https://jessiecatubay.vercel.app",
    number: "01",
  },
  {
    name: "E-Commerce",
    description: "A React e-commerce website built for a midterm project.",
    image: "/ecommerce.png",
    href: "https://final-apps-dev-midterm.vercel.app/",
    number: "02",
  },
];

export default function Home() {
  return (
    <div className="page-enter">
      <section className="home-hero">
        <div className="hero-copy">
          <span className="eyebrow">BSIT student · Web developer</span>
          <h1 className="hero-title">
            Jessie Francis
            <span>Catubay.</span>
          </h1>
          <p className="hero-description">
            I&apos;m a web developer focused on building useful, well-crafted
            websites. My work leans toward backend development with Node.js,
            Express.js, JavaScript, and TypeScript.
          </p>
          <p className="hero-description">
            I&apos;m continuously improving my skills and exploring modern
            technologies to make efficient, high-quality applications.
          </p>
          <div className="button-row">
            <Link className="button" href="/projects">
              Explore my work <span className="button-arrow" aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-secondary" href="/contact">
              Get in touch
            </Link>
          </div>
        </div>

        <figure className="hero-image-wrap">
          <Image
            className="hero-image"
            src="/my-profile.jpg"
            alt="Jessie Francis Catubay"
            width={700}
            height={850}
            priority
            sizes="(max-width: 680px) 78vw, (max-width: 900px) 34vw, 390px"
          />
          <figcaption className="image-caption">
            <span>Jessie Francis Catubay</span>
            <span>Portfolio / Profile</span>
          </figcaption>
        </figure>
      </section>

      <section className="home-meta" aria-label="Profile details">
        <div className="meta-item">
          <span className="section-index">01 / Focus</span>
          <span className="meta-value">Backend development</span>
        </div>
        <div className="meta-item">
          <span className="section-index">02 / Interest</span>
          <span className="meta-value">Backend APIs</span>
        </div>
        <div className="meta-item">
          <span className="section-index">03 / Currently</span>
          <span className="meta-value">Studying BSIT</span>
        </div>
      </section>

      <section className="home-work">
        <div className="section-heading">
          <div>
            <span className="section-index">A selection of recent work</span>
            <h2>Selected projects</h2>
          </div>
          <Link className="text-link" href="/projects">
            All projects <span className="button-arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <a
              className="featured-project"
              href={project.href}
              key={project.name}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className="featured-project-image"
                src={project.image}
                alt=""
                fill
                sizes="(max-width: 680px) 100vw, 50vw"
              />
              <div className="featured-project-copy">
                <span className="project-number">{project.number} / Selected work</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
