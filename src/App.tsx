import { useEffect, useState } from "react";
import { CaseStudyPage } from "./components/CaseStudyPage";
import { Section } from "./components/Section";
import {
  caseStudies,
  experience,
  profile,
  projects,
  stackIcons,
  skillGroups,
} from "./data/portfolio";

function hasStackIcon(name: string): name is keyof typeof stackIcons {
  return Object.prototype.hasOwnProperty.call(stackIcons, name);
}

function DocumentIcon() {
  return (
    <svg aria-hidden="true" className="cv-icon" fill="none" viewBox="0 0 24 24">
      <path
        d="M7 3h7l5 5v13H7V3Zm7 0v5h5m-9 5h6m-6 4h6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function SkillProgress({
  name,
  percentage,
}: {
  name: string;
  percentage: number;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 1000;

    const animate = (now: number) => {
      const progressRatio = Math.min((now - start) / duration, 1);
      setProgress(Math.round(percentage * progressRatio));

      if (progressRatio < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [percentage]);

  return (
    <li className="skill-item">
      <div className="skill-item-heading">
        <span className="skill-name">
          {hasStackIcon(name) ? (
            <img
              alt=""
              aria-hidden="true"
              className="skill-icon"
              src={stackIcons[name]}
            />
          ) : null}
          {name}
        </span>
        <span className="skill-percentage">{progress}%</span>
      </div>
      <div
        aria-label={`${name}: ${progress}%`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={progress}
        className="skill-progress-track"
        role="progressbar"
      >
        <div
          className="skill-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </li>
  );
}

function SocialLink({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <a
      className="social-link"
      href={href}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      target={href.startsWith("http") ? "_blank" : undefined}
    >
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <a aria-label="Ella — home" className="wordmark" href="#home">
          E<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#featured-projects">Work</a>
          <a href="#quality-case-studies">Quality</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main className="page-shell" id="main-content" tabIndex={-1}>
        <section aria-labelledby="hero-title" className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Portfolio / 2026</p>
            <h1 className="display-title" id="hero-title">
              {profile.title}
            </h1>
            <p className="hero-name">I’m {profile.name}.</p>
            <p className="hero-statement">{profile.statement}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#featured-projects">
                Explore selected work <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href={profile.email}>
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div aria-label="Profile links" className="social-links">
              <SocialLink href={profile.github} label="GitHub" />
              {profile.linkedIn ? (
                <SocialLink href={profile.linkedIn} label="LinkedIn" />
              ) : (
                <span className="missing-link">LinkedIn · TODO: add URL</span>
              )}
              {profile.cv ? (
                <a
                  aria-label="Download CV"
                  className="cv-icon-control"
                  data-tooltip="Download CV"
                  download={
                    profile.cv.startsWith("/") ||
                    profile.cv.toLowerCase().endsWith(".pdf")
                  }
                  href={profile.cv}
                  title="Download CV"
                >
                  <DocumentIcon />
                </a>
              ) : (
                <span
                  aria-label="CV download is not configured"
                  className="cv-icon-control cv-icon-placeholder"
                  data-tooltip="CV not added yet"
                  title="Add a CV file or URL to enable download"
                >
                  <DocumentIcon />
                </span>
              )}
              <SocialLink href={profile.email} label="Contact" />
            </div>
          </div>
          <div aria-hidden="true" className="hero-art">
            <span className="art-index">01 — 06</span>
            <div className="art-shape art-shape-large" />
            <div className="art-shape art-shape-small" />
            <span className="art-caption">PRODUCT / PEOPLE / DETAIL</span>
          </div>
          <a className="scroll-cue" href="#featured-projects">
            Scroll to explore <span aria-hidden="true">↓</span>
          </a>
        </section>

        <Section
          className="projects-section"
          eyebrow="01 / Selected work"
          id="featured-projects"
          title="Interfaces with a reason behind them."
        >
          <p className="section-copy">
            Frontend builds and quality engineering work, with the details,
            integrations, and user flows that make products dependable.
          </p>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.id}>
                <div
                  className={`project-visual project-visual-${index + 1}${project.image ? " has-preview" : ""}`}
                >
                  {project.image ? (
                    <img
                      alt={project.image.alt}
                      className="project-preview-image"
                      decoding="async"
                      loading="lazy"
                      src={project.image.src}
                    />
                  ) : (
                    <span aria-hidden="true" className="visual-mark">
                      {index === 0 ? "S" : "↗"}
                    </span>
                  )}
                  <span className="visual-number">
                    0{index + 1} / PROJECT
                  </span>
                </div>
                <div className="project-content">
                  <p className="eyebrow">{project.kind}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="tag-row" aria-label="Project technologies">
                    {project.stack.map((item) => {
                      const icon = hasStackIcon(item) ? stackIcons[item] : null;

                      return (
                        <span className="tag" key={item}>
                          {icon && (
                            <img
                              alt=""
                              aria-hidden="true"
                              className="tag-icon"
                              decoding="async"
                              src={icon}
                            />
                          )}
                          {item}
                        </span>
                      );
                    })}
                  </div>
                  <details className="project-case-details">
                    <summary>Case study details</summary>
                    <dl className="project-details">
                      <div>
                        <dt>Context</dt>
                        <dd>{project.problem}</dd>
                      </div>
                      <div>
                        <dt>My contribution</dt>
                        <dd>{project.role}</dd>
                      </div>
                      <div>
                        <dt>Stack &amp; decisions</dt>
                        <dd>{project.stack.join(" · ")}. {project.decisions}</dd>
                      </div>
                      <div>
                        <dt>Challenge</dt>
                        <dd>{project.challenge}</dd>
                      </div>
                      <div>
                        <dt>Result / next</dt>
                        <dd>{project.next}</dd>
                      </div>
                    </dl>
                  </details>
                  <div className="project-links">
                    {project.caseStudyUrl && (
                      <a
                        className="text-link"
                        href={project.caseStudyUrl}
                      >
                        Read case study <span aria-hidden="true">→</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        className="text-link"
                        href={project.liveUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Live demo <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        className="text-link"
                        href={project.repoUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {"linksTodo" in project && project.linksTodo && (
                      <span className="missing-link">
                        Project links · TODO
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          className="quality-section"
          eyebrow="02 / Quality in practice"
          id="quality-case-studies"
          title="Quality is part of the product."
        >
          <p className="section-copy">
            My QA work helps me think beyond the happy path: understand what a
            user is trying to do, make behavior reproducible, and give the
            product team useful evidence.
          </p>
          <p className="sanitised-note">
            Case study templates are sanitised. Any findings, environments, and
            evidence must be verified and anonymised before publication.
          </p>
          <div className="case-link-grid">
            {caseStudies.map((study, index) => (
              <a
                className="case-link-card"
                href={`/case-studies/${study.id}`}
                key={study.id}
              >
                <span className="case-number">0{index + 1}</span>
                <span>
                  <strong>{study.title}</strong>
                  <small>Bug report gallery &amp; test approach</small>
                </span>
                <span aria-hidden="true" className="case-arrow">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="03 / Experience"
          id="experience"
          title="Experience shaped by shipping and quality."
        >
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-item" key={item.role}>
                <div className="experience-meta">
                  <p className="experience-period">{item.period}</p>
                  <h3>{item.role}</h3>
                  <p className="experience-organization">
                    {item.organization}
                    {item.context && <span> · {item.context}</span>}
                  </p>
                </div>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li
                      className={
                        highlight.startsWith("TODO:")
                          ? "experience-todo"
                          : undefined
                      }
                      key={highlight}
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="04 / About"
          id="about"
          title="Frontend first. Product-minded by default."
        >
          <div className="about-layout">
            <p className="about-lead">
              I’m Ella, a frontend-focused developer who enjoys turning
              product intent into interfaces that feel clear, considered, and
              reliable.
            </p>
            <div className="about-copy">
              <p>
                My work brings together React and TypeScript frontend
                development, backend exposure, and a quality mindset shaped by
                testing real product flows. I like understanding how a feature
                should behave before polishing how it looks.
              </p>
              <p>
                An interest in branding and marketing gives me a secondary
                commercial lens: the experience should make sense to the
                person using it and to the product behind it.
              </p>
            </div>
          </div>
        </Section>

        <Section
          eyebrow="05 / Skills"
          id="skills"
          title="A clear view of what I bring."
        >
          <p className="section-copy">
            Percentages show my current self-assessed confidence in each skill.
          </p>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-group" key={group.title}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => (
                    <SkillProgress key={skill.name} {...skill} />
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <section aria-labelledby="contact-title" className="contact" id="contact">
          <p className="eyebrow">06 / Contact</p>
          <h2 className="display-title" id="contact-title">
            Let’s make the next
            <br />
            product feel right.
          </h2>
          <p className="contact-copy">
            If you’re building something useful and need a frontend engineer
            who cares about the whole experience, I’d be glad to talk.
          </p>
          <a className="button button-light" href={profile.email}>
            Email Ella <span aria-hidden="true">↗</span>
          </a>
          {profile.cv ? (
            <a
              aria-label="Download CV"
              className="contact-cv cv-icon-control"
              data-tooltip="Download CV"
              download={
                profile.cv.startsWith("/") ||
                profile.cv.toLowerCase().endsWith(".pdf")
              }
              href={profile.cv}
              title="Download CV"
            >
              <DocumentIcon />
            </a>
          ) : (
            <span
              aria-label="CV download is not configured"
              className="contact-cv cv-icon-control cv-icon-placeholder"
              data-tooltip="CV not added yet"
              title="Add a CV file or URL to enable download"
            >
              <DocumentIcon />
            </span>
          )}
        </section>
      </main>
      <footer className="site-footer">
        <a className="wordmark" href="#home">
          E<span>.</span>
        </a>
        <p>Made with care by Ella.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

function NotFound() {
  return (
    <main className="page-shell not-found">
      <p className="eyebrow">404 / Not found</p>
      <h1 className="display-title">This page took a wrong turn.</h1>
      <a className="text-link" href="/">
        Back to the portfolio
      </a>
    </main>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/") return <HomePage />;
  if (path === "/case-studies/crm") return <CaseStudyPage id="crm" />;
  if (path === "/case-studies/hrm") return <CaseStudyPage id="hrm" />;
  return <NotFound />;
}
