import Icon from "./Icon.jsx";

// A compact header for standalone service pages: same brand mark as the
// homepage Header, but no scroll-spy or single-page nav, since these pages are
// their own routes rather than sections of "/".
export default function ServiceHeader() {
  return (
    <header className="header header--service">
      <div className="header__bar">
        <a href="/" className="brand" aria-label="Vexlor home">
          <img src="/vexlor-mark.svg" width="30" height="30" alt="" className="brand__mark" />
          <span className="brand__text">Vexlor</span>
        </a>
        <nav className="service-header__nav" aria-label="Main">
          <a href="/#projects" className="service-header__back">
            <Icon name="arrowRight" className="service-header__back-icon" />
            All Vexlor services
          </a>
        </nav>
      </div>
    </header>
  );
}
