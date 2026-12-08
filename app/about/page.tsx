import Link from "next/link";

const skillGroups = [
  { title: "Frontend", skills: ["React", "Next.js", "Tailwind CSS"] },
  { title: "Backend", skills: ["Node.js", "Express"] },
  { title: "Languages & data", skills: ["JavaScript", "TypeScript", "Prisma"] },
];

export default function About() {
  return (
    <section className="about-page page-enter">
      <div className="about-intro">
        <div>
          <span className="eyebrow">A little about me</span>
          <h1 className="page-title">Curious by nature.<br />Thoughtful by design.</h1>
        </div>
        <div className="about-copy">
          <p>
            I&apos;m <strong>Jessie Francis Catubay</strong>, a web developer and
            BSIT student who enjoys building clean, responsive, user-friendly
            applications.
          </p>
          <p>
            I work with <strong>Next.js, TypeScript, and Tailwind CSS</strong>,
            and I&apos;m especially interested in backend development with
            Node.js and Express.
          </p>
          <p>
            I care about making software that works reliably and feels clear to
            use. I&apos;m always learning and looking for ways to make my work
            more useful and considered.
          </p>
        </div>
      </div>

      <div className="about-details">
        <article className="detail-panel">
          <span className="section-index">01 / Interests</span>
          <h2>What I enjoy exploring</h2>
          <p>
            Building clean UI and UX, developing web applications and APIs,
            learning modern frameworks, and improving the experience for the
            people using them.
          </p>
        </article>
        <article className="detail-panel">
          <span className="section-index">02 / Approach</span>
          <h2>Useful before flashy</h2>
          <p>
            I aim for interfaces that are easy to understand and applications
            that work smoothly, with attention to the details that support both.
          </p>
        </article>
      </div>

      <section className="skills-section" aria-labelledby="skills-title">
        <span className="section-index">Tools I work with</span>
        <h2 id="skills-title">Skills &amp; technologies</h2>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-panel">
        <div>
          <h2>Want the full overview?</h2>
          <p>Download my resume for more detail.</p>
        </div>
        <a className="button button-secondary" href="/Resume - Catubay, Jessie Francis.pdf" download>
          Download resume <span className="button-arrow" aria-hidden="true">↓</span>
        </a>
      </section>

      <div className="button-row">
        <Link className="text-link" href="/contact">
          Connect with me <span className="button-arrow" aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
