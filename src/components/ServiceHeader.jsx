import ThemeToggle from "./ThemeToggle.jsx";
import Icon from "./Icon.jsx";

export default function ServiceHeader() {
  return (
    <header className="header header--service">
      <div className="header__bar">
        <a href="/" className="brand" aria-label="Vexlor home">
          <img src="/vexlor-mascot.svg" width="30" height="30" alt="" className="brand__mark" />
          <span className="brand__text">Vexlor</span>
        </a>
        <nav className="service-header__nav" aria-label="Main">
          <a href="/#projects" className="service-header__back">
            <Icon name="arrowRight" className="service-header__back-icon" />
            All services
          </a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
