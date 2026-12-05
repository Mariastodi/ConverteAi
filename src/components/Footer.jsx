import PropTypes from 'prop-types';

function Footer({ navLinks }) {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#topo" className="footer-logo" aria-label="ConverteAí — voltar ao início">
              <img src="/logo.webp" alt="ConverteAí" className="footer-logo-image" />
              ConverteAí
            </a>
            <p>
              Doações e parcerias que aproximam cuidado de quem precisa.
            </p>
            <a className="footer-cta" href="#participe">
              Quero participar
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
          <nav className="footer-nav" aria-label="Navegação do rodapé">
            <h4>Navegação</h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-contact">
            <h4>Contato</h4>
            <div className="social-row">
              <a href="https://www.instagram.com/convertohub/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </a>
              <a href="https://wa.me/5585981370578?text=Oi%2C%20vim%20do%20site%20da%20Converte%20A%C3%AD%2C%20quero%20ajudar" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
                  <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5z" />
                </svg>
              </a>
              <a href="mailto:convertosocial@gmail.com" aria-label="Enviar e-mail para convertosocial@gmail.com">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </a>
            </div>
            <a className="footer-email" href="mailto:convertosocial@gmail.com">
              convertosocial@gmail.com
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-credit">
            <img src="/logo.webp" alt="ConverteAí" className="footer-logo-small" />
            ConverteAí. Todos os direitos reservados.
          </span>
        </div>
      </div>
    </footer>
  );
}

Footer.propTypes = {
  navLinks: PropTypes.array.isRequired,
};

export default Footer;
