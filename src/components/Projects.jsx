import { SERVICES } from "../data/site.js";
import Icon from "./Icon.jsx";
import Reveal from "./Reveal.jsx";

const PROJECTS = [
  {
    service: "Kadadev Sadaluva",
    image: "/project-kadadev.png",
    number: "01",
    type: "Hospitality platform",
  },
  {
    service: "Premium Lot Calculator",
    image: "/project-calculator.png",
    number: "02",
    type: "Trading workspace",
  },
  {
    service: "LY Sweet & Fancy House",
    image: "/project-sweet-house.png",
    number: "03",
    type: "Local commerce",
  },
].map((project) => ({
  ...project,
  ...SERVICES.find((service) => service.title === project.service),
}));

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
                <div className="project-card__preview">
                  <img
                    src={project.image}
                    alt={`${project.service} website interface preview`}
                    width="1440"
                    height="1000"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span>{project.number}</span>
                    <span>{project.type}</span>
                  </div>
                  <h3>{project.service}</h3>
                  <p>{project.text}</p>
                  <a className="project-card__link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.service} live project (opens in a new tab)`}>
                    View project <Icon name="external" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
