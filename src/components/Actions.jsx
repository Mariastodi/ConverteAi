import PropTypes from 'prop-types';

const campaignUrl = 'https://socialconverto.vercel.app/';

function Actions({ ways, onPartnerClick }) {
  const handleActionClick = (event, way, href) => {
    if (way.type === 'partner') {
      onPartnerClick();
      return;
    }

    if (way.type !== 'share') return;

    event.preventDefault();
    window.open(href, '_blank', 'noopener,noreferrer');

    if (!navigator.clipboard?.writeText) {
      console.error('A cópia do link não está disponível neste navegador.');
      return;
    }

    navigator.clipboard.writeText(campaignUrl)
      .catch((error) => {
        console.error('Não foi possível copiar o link da campanha.', error);
      });
  };

  return (
    <section className="acoes" id="acoes">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Como participar</span>
          <h2>Escolha como apoiar esta corrente de cuidado.</h2>
          <p>Doações e parcerias ajudam a levar os itens prioritários a quem precisa.</p>
        </div>
        <div className="acoes-grid reveal-stagger">
          {ways.map((way) => {
            const href = way.type === 'share'
              ? `https://wa.me/?text=${encodeURIComponent(`${way.shareText} ${campaignUrl}`)}`
              : way.href;

            return (
              <article key={way.number} className="acao-card">
                <div className="acao-card-top">
                  <span className="acao-number">{way.number}</span>
                </div>
                <h3>{way.title}</h3>
                <p>{way.description}</p>
                <a
                  className="acao-link"
                  href={href}
                  onClick={(event) => handleActionClick(event, way, href)}
                  target={way.type === 'share' ? '_blank' : undefined}
                  rel={way.type === 'share' ? 'noreferrer' : undefined}
                >
                  {way.action}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

Actions.propTypes = {
  ways: PropTypes.arrayOf(PropTypes.shape({
    number: PropTypes.string.isRequired,
    type: PropTypes.oneOf(['donation', 'partner', 'share']).isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    action: PropTypes.string.isRequired,
    href: PropTypes.string,
    shareText: PropTypes.string,
  })).isRequired,
  onPartnerClick: PropTypes.func.isRequired,
};

export default Actions;
