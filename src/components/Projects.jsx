import { useState } from "react";
import { SERVICES } from "../data/site.js";
import Icon from "./Icon.jsx";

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
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const toggleLabel = !live ? "Live preview" : loaded ? "Close preview" : "Cancel loading\u2026";
  const interactive = project.icon !== "calculator";
  const path = project.preview.replace(/\.png$/, "");
  const srcSet = interactive && import.meta.env.PROD
    ? `${path}-480.webp 480w, ${path}-960.webp 960w`
    : undefined;

  return (
    <div className="project-card__preview">
      <img
        src={srcSet ? `${path}-480.webp` : project.preview}
        srcSet={srcSet}
        sizes="(max-width: 51.25rem) 88vw, (max-width: 85rem) 29vw, 390px"
        alt={project.previewAlt}
        width="1440"
        height="1000"
        loading="lazy"
        decoding="async"
      />
      {live && (
        <iframe hidden={!loaded} className="project-card__live" title={`Live preview of ${project.service}`}
          src={project.url} tabIndex={-1} inert="" onLoad={() => setLoaded(true)} />
      )}
      {interactive && (
        <button className="preview-toggle" type="button" aria-expanded={live}
          aria-label={`${toggleLabel} of ${project.service}`}
          onClick={() => { setLoaded(false); setLive(!live); }}>
          {toggleLabel}
        </button>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container projects__inner">
        <div className="projects__heading">
          <h2 id="projects-title" className="section__title">Selected work</h2>
          <a href="#tools">Try the risk calculator <Icon name="arrowDown" /></a>
        </div>

        <ol className="projects__grid">
          {PROJECTS.map((project) => (
            <li key={project.service}>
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
                      Open live website <Icon name="upRight" />
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
