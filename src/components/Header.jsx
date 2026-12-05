import PropTypes from 'prop-types';

function Header({ navOpen, onToggleNav, scrolled, menuItems }) {
  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="nav-wrap">
        <a href="#topo" className="logo">
          <img src="/logo.webp" alt="ConverteAí" className="logo-img" />
          ConverteAí
        </a>

        <nav id="siteNav" className={navOpen ? 'open' : ''} aria-label="Navegação principal">
          <ul>
            {menuItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => navOpen && onToggleNav()}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="mobile-nav-cta" href="#participe" onClick={() => navOpen && onToggleNav()}>
            Fazer parte
          </a>
        </nav>

        <div className="nav-cta">
          <a href="#participe" className="btn btn-outline">
            Fazer parte
          </a>
          <button
            className="hamb"
            id="hambBtn"
            type="button"
            aria-label={navOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-controls="siteNav"
            aria-expanded={navOpen}
            onClick={onToggleNav}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

Header.propTypes = {
  navOpen: PropTypes.bool.isRequired,
  onToggleNav: PropTypes.func.isRequired,
  scrolled: PropTypes.bool.isRequired,
  menuItems: PropTypes.array.isRequired,
};

export default Header;
