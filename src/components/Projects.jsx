import { useEffect, useRef, useState } from "react";
import { SERVICES } from "../data/site.js";
import Icon from "./Icon.jsx";
import Reveal from "./Reveal.jsx";

const PROJECTS = [
  {
    service: "Kadadev Sadaluva",
    number: "01",
    type: "Hospitality platform",
    preview: "/project-kadadev.png",
    previewAlt: "Kadadev Sadaluva guesthouse website hero",
  },
  {
    service: "Premium Lot Calculator",
    number: "02",
    type: "Trading workspace",
    preview: "/project-calculator-live.webp",
    previewAlt: "Premium Lot Calculator trading workspace",
  },
  {
    service: "LY Sweet & Fancy House",
    number: "03",
    type: "Local commerce",
    preview: "/project-sweet-house.png",
    previewAlt: "LY Sweet & Fancy House online shop hero",
  },
].map((project) => ({
  ...project,
  ...SERVICES.find((service) => service.title === project.service),
}));

function ProjectPreview({ project }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (project.service === "Premium Lot Calculator") return;

    const container = containerRef.current;
    if (!container) return;
    const resize = () => setScale(container.clientWidth / 1280);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    return () => observer.disconnect();
  }, [project.service]);

  if (project.service === "Premium Lot Calculator") {
    return (
      <div className="project-card__preview">
        <img
          className="project-card__approved-image"
          src={project.preview}
          alt={project.previewAlt}
          width="1440"
          height="1000"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div className="project-card__preview" ref={containerRef}>
      <span className="project-card__loading" aria-hidden="true">
        {loaded ? "" : "Loading live website…"}
      </span>
      <iframe
        className="project-card__live"
        title={`Live hero section of ${project.service}`}
        src={project.url}
        loading="lazy"
        tabIndex={-1}
        style={{ transform: `scale(${scale})`, opacity: scale && loaded ? 1 : 0 }}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <div className="container projects__inner">
        <Reveal className="projects__heading">
          <div>
            <p className="projects__eyebrow">Selected work</p>
            <h2 id="projects-title">Built for real moments.</h2>
          </div>
          <p>Three focused digital products, shaped around the people who use them.</p>
        </Reveal>

        <ol className="projects__grid">
          {PROJECTS.map((project, index) => (
            <Reveal as="li" variant="zoom" delay={index * 90} key={project.service}>
              <article className="project-card">
                <ProjectPreview project={project} />
                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span>{project.number}</span>
                    <span>{project.type}</span>
                  </div>
                  <h3>{project.service}</h3>
                  <p>{project.text}</p>
                  <div className="project-card__actions">
                    <a className="project-card__link" href={project.path} aria-label={`View details for ${project.service}`}>
                      View details <Icon name="arrowRight" />
                    </a>
                    <a
                      className="project-card__link"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live ${project.service} website in a new tab`}
                    >
                      Open live website <Icon name="arrowRight" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
